using System.ClientModel;
using Azure.AI.OpenAI;
using Azure.Identity;
using IotApi;
using IotApi.Chat;
using IotApi.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.AI;

var builder = WebApplication.CreateBuilder(args);

// --- Observabilité (OpenTelemetry) -----------------------------------------
builder.AddTelemetry();

// --- Base de données -------------------------------------------------------
// Chaîne de connexion "iotdb" : appsettings en local, injectée par Aspire ensuite
// (ConnectionStrings__iotdb).
builder.AddAzureNpgsqlDbContext<IotDbContext>("iotdb");

// --- LLM (Microsoft Foundry) ----------------------------------------------
// Optionnel : sans configuration, le chat répond 503 et le reste de l'API fonctionne.
// Deux sources possibles :
//  - avec Aspire : ConnectionStrings__chat = "Endpoint=...;Deployment=...[;Key=...]" ;
//  - sans Aspire : section "Llm" (user-secrets : Endpoint, Deployment, ApiKey).
// Sans clé, authentification Entra ID (DefaultAzureCredential : az login en local,
// identité managée sur Azure Container Apps).
var llm = builder.Configuration.GetSection("Llm");
var llmEndpoint = llm["Endpoint"];
var llmDeployment = llm["Deployment"] ?? "chat";
var llmKey = llm["ApiKey"];
if (builder.Configuration.GetConnectionString("chat") is { Length: > 0 } chatConnection)
{
    var parts = new System.Data.Common.DbConnectionStringBuilder { ConnectionString = chatConnection };
    if (parts.TryGetValue("Endpoint", out var e)) llmEndpoint = e.ToString();
    if (parts.TryGetValue("Deployment", out var d)) llmDeployment = d.ToString()!;
    else if (parts.TryGetValue("Model", out var m)) llmDeployment = m.ToString()!;
    if (parts.TryGetValue("Key", out var k)) llmKey = k.ToString();
}
if (!string.IsNullOrWhiteSpace(llmEndpoint))
{
    AzureOpenAIClient client = string.IsNullOrWhiteSpace(llmKey)
        ? new AzureOpenAIClient(new Uri(llmEndpoint), new DefaultAzureCredential())
        : new AzureOpenAIClient(new Uri(llmEndpoint), new ApiKeyCredential(llmKey));

    builder.Services.AddChatClient(client.GetChatClient(llmDeployment).AsIChatClient())
        .UseFunctionInvocation()
        .UseOpenTelemetry()
        .UseLogging();
}

// --- CORS : le navigateur appelle directement l'API ------------------------
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

app.UseCors();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<IotDbContext>();
    await Seeder.SeedAsync(db, app.Logger);
}

app.MapGet("/health", () => Results.Ok(new { status = "ok" }));

var api = app.MapGroup("/api");

api.MapGet("/devices", async (IotDbContext db) =>
{
    var devices = await db.Devices.AsNoTracking().OrderBy(d => d.Site).ThenBy(d => d.Name).ToListAsync();
    var errorCounts = await db.Errors.AsNoTracking()
        .GroupBy(e => e.DeviceId)
        .Select(g => new { DeviceId = g.Key, Count = g.Count() })
        .ToDictionaryAsync(x => x.DeviceId, x => x.Count);

    return devices.Select(d => new
    {
        d.Id,
        d.Name,
        d.Type,
        d.Site,
        Status = d.Status.ToString(),
        d.LastValue,
        d.Unit,
        d.LastSeen,
        d.NominalMin,
        d.NominalMax,
        ErrorCount = errorCounts.GetValueOrDefault(d.Id),
    });
});

api.MapGet("/devices/{id:int}/measurements", async (int id, int? hours, IotDbContext db) =>
{
    if (!await db.Devices.AnyAsync(d => d.Id == id))
    {
        return Results.NotFound();
    }

    var measurements = await MeasurementQueries.LastHours(db, id, Math.Clamp(hours ?? 168, 1, 24 * 30))
        .Select(m => new { m.Timestamp, m.Value })
        .ToListAsync();
    return Results.Ok(measurements);
});

api.MapGet("/devices/{id:int}/errors", async (int id, IotDbContext db) =>
    await db.Errors.AsNoTracking()
        .Where(e => e.DeviceId == id)
        .OrderByDescending(e => e.Timestamp)
        .Take(20)
        .Select(e => new { e.Code, e.Message, e.Timestamp })
        .ToListAsync());

api.MapPost("/chat", async (ChatRequest request, IotDbContext db, IServiceProvider services, CancellationToken ct) =>
{
    var chatClient = services.GetService<IChatClient>();
    if (chatClient is null)
    {
        return Results.Problem("Le LLM n'est pas configuré (connexion Foundry 'chat' absente).", statusCode: 503);
    }

    List<ChatMessage> messages =
    [
        new(ChatRole.System, """
            Tu es l'assistant d'exploitation d'un parc IoT (capteurs, compteurs, disjoncteurs, bornes de recharge)
            réparti sur les sites de Mons, Bruxelles et Liège.
            Réponds en français, de façon concise, uniquement à partir des données renvoyées par les outils.
            Si une information n'est pas disponible via les outils, dis-le.
            """),
        .. request.Messages.Select(m => new ChatMessage(m.Role == "assistant" ? ChatRole.Assistant : ChatRole.User, m.Content)),
    ];

    var options = new ChatOptions { Tools = new FleetTools(db).AsTools() };
    var response = await chatClient.GetResponseAsync(messages, options, ct);
    return Results.Ok(new { reply = response.Text });
});

app.Run();

public record ChatMessageDto(string Role, string Content);
public record ChatRequest(List<ChatMessageDto> Messages);
