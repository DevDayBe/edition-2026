#:package Aspire.Hosting.AppHost@17.0.0
#:package Aspire.Hosting.Azure.AppContainers@17.0.0
#:package Aspire.Hosting.Azure.PostgreSQL@17.0.0
#:package Aspire.Hosting.Dotnet@17.0.0
#:package Aspire.Hosting.Foundry@17.0.0-preview.1.26567.5
#:package Aspire.Hosting.JavaScript@17.0.0
#:package Aspire.Hosting.PostgreSQL@17.0.0
#:package Aspire.Hosting.Python@17.0.0

using Aspire.Hosting.Foundry;
using Aspire.Hosting.ApplicationModel;
using Azure.Provisioning.PostgreSql;
using Microsoft.Extensions.Configuration;

var builder = DistributedApplication.CreateBuilder(args);
builder.Configuration.AddJsonFile(Path.Combine(builder.AppHostDirectory, "apphost.local.json"), optional: false);
if (string.IsNullOrWhiteSpace(builder.Configuration["Parameters:foundry-api-key"]))
{
    throw new InvalidOperationException("Renseigner Parameters:foundry-api-key dans apphost.local.json.");
}
var foundryApiKey = builder.AddParameter("foundry-api-key", secret: true);
var acaEnvironment = builder.AddAzureContainerAppEnvironment("aca-env");

// Données
var postgres = builder.AddAzurePostgresFlexibleServer("postgres")
                      .WithParameter("location", "francecentral")
                      .ConfigureInfrastructure(infrastructure =>
                      {
                          var server = infrastructure.GetProvisionableResources()
                              .OfType<PostgreSqlFlexibleServer>().Single();
                          server.Sku = new PostgreSqlFlexibleServerSku
                          {
                              Name = "Standard_D2ds_v5",
                              Tier = PostgreSqlFlexibleServerSkuTier.GeneralPurpose
                          };
                      })
                      .RunAsContainer(container => container
                          .WithDataVolume()
                          .WithPgAdmin());
var iotDb = postgres.AddDatabase("iotdb");

// LLM — Microsoft Foundry, provisionné par Aspire dans l'abonnement Azure
var foundry = builder.AddFoundry("foundry")
                     .WithParameter("location", "francecentral");
var chat = foundry
              .AddDeployment("chat", FoundryModel.OpenAI.Gpt5Mini)
              .WithProperties(d => d.SkuCapacity = 100);;

// C# — API du parc IoT
var api = builder.AddDotnetProject("api", "src/IotApi/IotApi.csproj")
                 .WithReference(iotDb).WaitFor(iotDb)
                 .WithReference(chat)
                 .WithEnvironment("Llm__ApiKey", foundryApiKey)
                 .WithExternalHttpEndpoints();

// Python — détection d'anomalies
var anomaly = builder.AddUvicornApp("anomaly", "src/anomaly-detector", "main:app")
                     .WithUv()
                     .WithEnvironment("IOT_API_URL", api.GetEndpoint("http"))
                     .WaitFor(api)
                     .WithExternalHttpEndpoints();

// React
builder.AddViteApp("frontend", "src/frontend")
       .WithEnvironment("VITE_API_URL", api.GetEndpoint("http"))
       .WithEnvironment("VITE_ANOMALY_URL", anomaly.GetEndpoint("http"))
       .WaitFor(api).WaitFor(anomaly)
       .WithExternalHttpEndpoints()
       .PublishAsStaticWebsite()
       .PublishAsDockerFile(container => container
            .WithBuildArg("VITE_API_URL", acaEnvironment.Resource.GetEndpointPropertyExpression(api.GetEndpoint("http").Property(EndpointProperty.Url)))
            .WithBuildArg("VITE_ANOMALY_URL", acaEnvironment.Resource.GetEndpointPropertyExpression(anomaly.GetEndpoint("http").Property(EndpointProperty.Url))))
       ;


builder.Build().Run();