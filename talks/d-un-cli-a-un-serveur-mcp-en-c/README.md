# D'un CLI à un serveur MCP en C#

**Speaker :** Christophe Nasarre  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Christophe Nasarre montre comment transformer un outil CLI .NET en serveur MCP, avec un focus sur la production. Il rappelle d'abord ce qu'est un .NET CLI tool : une application console distribuée via un package NuGet et installée avec dotnet tool install, dont le packaging tient dans quelques propriétés du .csproj (PackAsTool, ToolCommandName, GeneratePackageOnBuild).

Les agents savent déjà utiliser des outils en ligne de commande, le texte via stdin/stdout étant devenu une « nouvelle » langue de programmation ; une option --? bien conçue les aide à les appeler. Un serveur MCP est toutefois plus explicite : il expose tools, prompts et ressources via un transport (stdio, websockets) et devient découvrable depuis Cursor, Copilot ou Claude. La démo avec dotnet-dstrings détaille la recette : référencer ModelContextProtocol et Microsoft.Extensions.Hosting, ajouter une option --mcp, décorer des classes statiques avec [McpServerToolType] et [McpServerTool, Description(…)], documenter chaque paramètre, puis fournir un server.json pour la découverte via nuget.org.

Il présente aussi le template Microsoft.McpServer.ProjectTemplates, le piège du PackageType McpServer, et l'intégration dans Visual Studio, VS Code (code --add-mcp) et Copilot CLI (/mcp add). Le code et les slides sont publiés sur GitHub.

**À retenir**

- Un CLI tool .NET devient serveur MCP avec une option --mcp et quelques attributs sur des classes statiques
- Les attributs [Description] sur méthodes et paramètres sont ce que l'agent lit pour savoir appeler l'outil
- server.json et PackageType McpServer rendent le serveur découvrable, avec un piège de packaging à connaître

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli-agents/overview> — slide 13
- <https://andrewlock.net/using-and-authoring-dotnet-tools> — slide 15
- <https://andrewlock.net/exploring-dotnet-10-preview-features-5-running-one-off-dotnet-tools-with-dnx> — slide 15
- <https://andrewlock.net/exploring-dotnet-10-preview-features-8-supporting-platform-specific-dotnet-tools-on-old-sdks> — slide 15
- <https://chrisnas.github.io> — slide 15
- <https://learn.microsoft.com/en-us/dotnet/core/tools/global-tools> — slide 15
- <https://learn.microsoft.com/en-us/dotnet/core/tools/global-tools-how-to-create> — slide 15
- <https://github.com/chrisnas/DevDay2026> — slide 15

## Retrouver le speaker

- **Christophe Nasarre** — [LinkedIn](https://www.linkedin.com/in/christophe-nasarre-11517a) · [GitHub](https://github.com/chrisnas) · [X](https://twitter.com/chnasarre) · [Blog](https://chnasarre.medium.com) · [Entreprise](https://www.datadoghq.com)
