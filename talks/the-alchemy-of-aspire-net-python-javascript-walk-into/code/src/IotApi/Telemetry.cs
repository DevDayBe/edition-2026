using Npgsql;
using OpenTelemetry;
using OpenTelemetry.Metrics;
using OpenTelemetry.Trace;

namespace IotApi;

/// <summary>
/// OpenTelemetry : traces HTTP entrantes/sortantes, requêtes Postgres et appels LLM,
/// métriques ASP.NET Core et runtime, logs structurés.
/// Export OTLP uniquement si OTEL_EXPORTER_OTLP_ENDPOINT est défini (Aspire le fournit,
/// ainsi que OTEL_SERVICE_NAME).
/// </summary>
public static class Telemetry
{
    public static WebApplicationBuilder AddTelemetry(this WebApplicationBuilder builder)
    {
        builder.Logging.AddOpenTelemetry(logging =>
        {
            logging.IncludeFormattedMessage = true;
            logging.IncludeScopes = true;
        });

        var otel = builder.Services.AddOpenTelemetry()
            .WithMetrics(metrics => metrics
                .AddAspNetCoreInstrumentation()
                .AddHttpClientInstrumentation()
                .AddRuntimeInstrumentation())
            .WithTracing(tracing => tracing
                .AddSource(builder.Environment.ApplicationName)
                .AddAspNetCoreInstrumentation(options =>
                    options.Filter = context => !context.Request.Path.StartsWithSegments("/health"))
                .AddHttpClientInstrumentation()
                .AddNpgsql()                                        // requêtes SQL vers Postgres
                .AddSource("Experimental.Microsoft.Extensions.AI")  // appels LLM (IChatClient)
                .AddSource("Microsoft.Extensions.AI"));

        if (!string.IsNullOrWhiteSpace(builder.Configuration["OTEL_EXPORTER_OTLP_ENDPOINT"]))
        {
            otel.UseOtlpExporter();
        }

        return builder;
    }
}
