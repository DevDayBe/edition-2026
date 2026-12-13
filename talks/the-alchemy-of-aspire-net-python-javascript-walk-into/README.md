# The Alchemy of Aspire: .NET, Python & JavaScript Walk into the Cloud

**Speakers :** Salah Fouraq, Christophe Gigax  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Salah Fouraq (Cloud Solution Architect chez Hager) et Christophe Gigax (Solution Engineer chez Microsoft) partent d'un constat : une application moderne est un assemblage de frontends, d'API, de bases, de caches, de secrets et de modèles d'IA que chaque équipe recolle à la main. Côté boucle de dev, impossible de « cloner et lancer », le poste local ne reflète pas ce qui tourne en production et les agents de code ne voient qu'un projet à la fois. Côté déploiement, des scripts fragiles, des passages de relais compliqués et une observabilité qui n'existe qu'en prod.

Aspire est présenté comme un outil code-first, prêt pour les agents, pour composer, déboguer et déployer n'importe quelle application distribuée : l'architecture est décrite dans un AppHost en C# ou TypeScript, pas dans un wiki ni du YAML, et couvre .NET, Python, JavaScript et conteneurs. Retour terrain sur la plateforme IoT de Hager : avant, des scripts maison de build, lancement et déploiement à réécrire pour chaque projet ; avec Aspire, « cloner, aspire run » démarre tout le projet quelle que soit son architecture, et plus aucun script maison à maintenir. La démo compose, sans réécrire leur code, un parc IoT réparti sur Mons, Bruxelles et Liège : un front React + Vite, une API ASP.NET Core qui parle à Postgres et à un modèle dans Microsoft Foundry (le LLM n'utilise que des fonctions de consultation contrôlées), et un moteur Python FastAPI de détection d'anomalies, le tout déclaré dans apphost.cs.

La suite détaille la CLI (aspire run puis aspire deploy, ou passage de relais au pipeline), la cible Azure Container Apps (serverless avec scale to zero, scaling sur HTTP, événements ou charge, chiffrement automatique, bâti sur AKS, KEDA, Dapr et Envoy), les intégrations prêtes à l'emploi, le tableau de bord avec OpenTelemetry inclus sans configuration, et le volet agents : la CLI fournit du contexte structuré à jetons minimaux aux agents de code, et aspire init livre des skills d'agent et un serveur MCP prêts à l'emploi.

**À retenir**

- L'AppHost remplace compose.yml et launch.json par du code typé et compilable qu'un agent peut lire et modifier
- Cloner, aspire run : build, lancement, debug et déploiement inclus, plus de scripts maison
- Observabilité dès le poste de dev (logs, traces, health checks via OpenTelemetry) et déploiement vers Azure Container Apps depuis la même CLI

## Retrouver les speakers

- **Salah Fouraq** — [LinkedIn](https://www.linkedin.com/in/salaheddinefouraq)
- **Christophe Gigax** — [LinkedIn](https://www.linkedin.com/in/christophegigax)

## Code de la démo

Le parc IoT polyglotte montré pendant la session (API ASP.NET Core + Postgres, détecteur d'anomalies Python/FastAPI, dashboard React + Vite, orchestrés par un AppHost Aspire et déployés sur Azure Container Apps) est dans le dossier [`code/`](./code/). Son [README](./code/README.md) détaille les étapes de la démo et le lancement avec et sans Aspire.
