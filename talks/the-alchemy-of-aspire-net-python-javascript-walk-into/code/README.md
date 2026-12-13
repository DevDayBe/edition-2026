# Démo DevDay 2026 — Parc IoT polyglotte

Démo du talk **« The Alchemy of Aspire: .NET, Python & JavaScript Walk into the Cloud »** — DevDay Belgique 2026.

Un parc IoT composé de trois projets dans trois langages, orchestré pas à pas avec [Aspire](https://aspire.dev), puis déployé sur Azure Container Apps.

## Étapes de la démo

Chaque étape est un commit taggé : `git checkout step-N` pour s'y placer.

| Tag | Étape |
|---|---|
| `step-0` | Les 3 projets sans Aspire : 3 terminaux, URLs en dur |
| `step-1` | `aspire init` : AppHost vide |
| `step-2` | Postgres + API C# |
| `step-3` | Service Python + frontend React |
| `step-4` | Chat avec Microsoft Foundry |
| `step-5` | Observabilité : une trace de bout en bout, tous langages confondus |

## Les projets

| Projet | Techno | Rôle | Port local |
|---|---|---|---|
| `src/IotApi` | C# / ASP.NET Core 10, EF Core + Postgres | API du parc IoT, accès DB, chat via Microsoft Foundry (fonctions de consultation contrôlées) | 5080 |
| `src/anomaly-detector` | Python / FastAPI | Détection d'anomalies (pics, dérive, capteur figé, absence de données) | 8000 |
| `src/frontend` | React 19 + Vite + TypeScript | Dashboard équipements, anomalies, chat | 5173 |

Flux :
- Consultation et chat : React → C# → DB / LLM
- Détection : React → Python → C# → DB, puis résultats vers React

L'AppHost déclare PostgreSQL avec `AddAzurePostgresFlexibleServer(...).RunAsContainer(...)` : conteneur Docker avec volume et pgAdmin en local, Azure Database for PostgreSQL Flexible Server au déploiement. L'API utilise `AddAzureNpgsqlDbContext<IotDbContext>("iotdb")` pour gérer la connexion locale avec mot de passe et l'authentification Entra ID sur Azure. Le déploiement du serveur managé nécessite des droits de provisionnement, un accès réseau depuis ACA et les permissions SQL du seeder. Il ne migre pas les données de l'ancien conteneur.

Le serveur PostgreSQL Azure est fixé à `francecentral`, avec le SKU General Purpose `Standard_D2ds_v5` (2 vCPU, 8 Gio de RAM), présent dans le catalogue régional. Il remplace les SKU Burstable `Standard_B1ms` et `Standard_B2s`, refusés lors du déploiement. Le coût est supérieur au tier Burstable ; le catalogue régional ne garantit pas la capacité disponible au moment du provisionnement. Attendre la fin d'une éventuelle suppression du serveur (`Dropping`) avant de redéployer. Ce choix ne change pas le conteneur utilisé en local.

## Lancer sans Aspire (« la douleur »)

Prérequis : .NET 10 SDK, Python 3.12+ avec `uv`, Node 22, Docker.

Le fichier `NuGet.Config` utilise NuGet.org via son endpoint v2 pour éviter le blocage TLS rencontré sur l'endpoint v3 et les versions absentes du feed `azure-default`. Cette configuration reste limitée au repo, sans modifier les sources globales ni les versions des packages.

Python et npm utilisent par défaut PyPI et npmjs.org ; leurs lockfiles ne dépendent d'aucun miroir privé. Les versions compatibles retenues restent verrouillées, sans changement de majeure. Utiliser `npm ci` pour respecter le lockfile.

Les overrides npm du frontend verrouillent certaines dépendances transitives sur des versions disponibles dans le miroir Microsoft, sans changer de majeure. Les URLs du lockfile restent publiques.

Si votre réseau impose un miroir, configurez-le uniquement pour votre utilisateur : `npm config set registry <url> --location=user`. Cette configuration s'applique aux commandes npm locales, y compris celles lancées par Aspire. Les builds Docker n'héritent pas de votre `.npmrc` utilisateur.

Les Dockerfiles Python et frontend utilisent explicitement les miroirs `https://packagefeedproxy.microsoft.io/pypi/simple/` et `https://packagefeedproxy.microsoft.io/npm`. Aspire les utilise lors du déploiement ; le lancement local avec `aspire run` reste natif. Le frontend conserve le serveur statique YARP utilisé par `.PublishAsStaticWebsite()`.

Le Dockerfile Python exporte les dépendances de `uv.lock` avec `uv export --frozen`, puis les installe avec `uv pip sync --require-hashes`, sans modifier le lockfile. Pour préparer un environnement Python local derrière un miroir, utiliser le même export et `uv pip sync` dans `.venv` ; changer uniquement l'index de `uv sync` modifierait les sources verrouillées.

Les trois lignes `.PublishAsDockerFile(...)` transmettent les URLs Azure des backends aux arguments de build `VITE_API_URL` et `VITE_ANOMALY_URL`. Elles sont actives dans la version de déploiement et peuvent être commentées pour préparer la démonstration. Les variables de démarrage seules ne modifient pas les fichiers compilés par Vite ; sans arguments de build, les URLs locales restent dans le bundle.

Le lockfile Python conserve les sources publiques et verrouille `certifi==2026.10.23` et `pyyaml==6.0.3`, disponibles dans le miroir Microsoft. Les autres versions restent inchangées. Les contraintes du projet limitent les futures mises à jour aux majeures actuelles ; pour les dépendances en version `0.x`, elles excluent aussi les mineures suivantes. `uv` ne lit pas la configuration utilisateur de pip : passer le miroir explicitement à `uv pip sync --default-index <url>` lors de la préparation locale.

1. Base de données :
   ```bash
   docker run -d --name iot-postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:17
   ```
2. API C# (crée le schéma et le jeu de données au premier démarrage) :
   ```bash
   dotnet run --project src/IotApi
   ```
3. Détection Python :
   ```bash
   cd src/anomaly-detector
   uv run uvicorn main:app --port 8000
   ```
4. Frontend :
   ```bash
   cd src/frontend
   npm ci
   npm run dev
   ```
5. Ouvrir http://localhost:5173

## Checklist de déploiement pour la démo

- [ ] Démarrer Docker et se connecter à Azure avec `az login`, dans le tenant attendu. Vérifier l'abonnement actif avec `az account show` et les droits sur l'abonnement cible. Le lancement local Aspire provisionne aussi Foundry et peut être bloqué par un refus d'accès Azure.
- [ ] Renseigner la clé Foundry dans `apphost.local.json` et activer l'authentification par clé sur Foundry avant de tester le chat. Un reprovisionnement Foundry peut désactiver cette authentification ; vérifier le réglage après le provisionnement.
- [ ] Vérifier l'intégration Azure Container Apps, déjà référencée dans l'AppHost. Sur une version sans ce package : `aspire add azure-appcontainers`.
- [ ] Présenter les Dockerfiles Python et frontend : les miroirs Microsoft sont configurés pour les builds, sans changer le lancement local.
- [ ] Vérifier `.PublishAsStaticWebsite()`, déjà présent dans la chaîne du frontend.
- [ ] Ajouter `var acaEnvironment = builder.AddAzureContainerAppEnvironment("aca-env");` juste après la création du builder (déjà présent dans la version de déploiement).
- [ ] Décommenter les trois lignes des arguments de build Vite, après `.PublishAsStaticWebsite()` (le point-virgule final reste sur sa propre ligne) :

  ```csharp
  .PublishAsDockerFile(container => container
      .WithBuildArg("VITE_API_URL", acaEnvironment.Resource.GetEndpointPropertyExpression(api.GetEndpoint("http").Property(EndpointProperty.Url)))
      .WithBuildArg("VITE_ANOMALY_URL", acaEnvironment.Resource.GetEndpointPropertyExpression(anomaly.GetEndpoint("http").Property(EndpointProperty.Url))))
  ```

  Ajouter `using Aspire.Hosting.ApplicationModel;` si nécessaire. Pour les arguments Docker, les expressions ACA utilisent le domaine de l'environnement provisionné. Un `GetEndpoint("http")` seul attend une allocation d'endpoint local et peut bloquer le build pendant `aspire deploy`. Les variables `.WithEnvironment(...)` restent inchangées pour le lancement local.

- [ ] Afficher le plan : `aspire deploy --list-steps`.
- [ ] Déployer : `aspire deploy`, avec le même environnement Azure.
- [ ] Ouvrir le frontend déployé et vérifier les équipements, les anomalies et le chat.

## Chat (Microsoft Foundry)

Optionnel : sans configuration, le chat renvoie une erreur 503 et le reste fonctionne.

- **Avec Aspire** : `AddFoundry` + `AddDeployment("chat", gpt-5-mini)` provisionnent la ressource dans Azure au 1er `aspire run`.
  Prérequis : Azure CLI + `az login`. Le dashboard demande l'abonnement et la région si elles ne sont pas configurées.
  La région Foundry est explicitement fixée à `francecentral` dans l'AppHost pour correspondre à la ressource existante, même si le groupe de ressources est situé en `westeurope`.
  Copier `apphost.local.example.json` en `apphost.local.json` à la racine du dépôt et renseigner `Parameters:foundry-api-key` une seule fois. L'AppHost charge ce fichier automatiquement et transmet la clé à l'API via `Llm__ApiKey`, en local comme sur Azure. Le paramètre est déclaré secret : sur ACA, il est référencé par un secret de la Container App.
  `apphost.local.json` est ignoré par Git et reste hors des répertoires de publication/build Docker des applications. Ne pas le copier dans `src` ni dans une image. Chaque intervenant renseigne sa propre copie ; aucune injection temporaire par commande n'est nécessaire.
  L'authentification par clé doit être activée sur Foundry. Un reprovisionnement Aspire peut rétablir sa désactivation : pour la démo, vérifier/activer le réglage après le provisionnement. `az login` reste nécessaire pour provisionner Azure, mais l'API n'utilise plus cette identité pour les appels au modèle.
- **Sans Aspire** : pointer vers une ressource Foundry existante :
  ```bash
  cd src/IotApi
  dotnet user-secrets init
  dotnet user-secrets set "Llm:Endpoint" "https://<ressource>.services.ai.azure.com/"
  dotnet user-secrets set "Llm:Deployment" "chat"
  ```
  Authentification par `DefaultAzureCredential` (`az login`, rôle *Cognitive Services OpenAI User*), ou par clé via `Llm:ApiKey`.

## Jeu de données

12 équipements sur Mons, Bruxelles et Liège, 7 jours de mesures horaires. Anomalies injectées :

| Équipement | Anomalie attendue |
|---|---|
| TEMP-MONS-02, BRK-LGE-01 | pics |
| ENER-BXL-01 | dérive sur 48 h |
| TEMP-LGE-01 | capteur figé |
| EVSE-LGE-01 | hors ligne, absence de données |

Pour réinitialiser : `docker rm -f iot-postgres` puis relancer l'étape 1.

## Points de branchement pour Aspire

Tout est déjà lu depuis la configuration, donc Aspire n'a qu'à injecter :

| Variable | Lue par | Valeur sans Aspire |
|---|---|---|
| `ConnectionStrings__iotdb` | IotApi | `appsettings.Development.json` |
| `ConnectionStrings__chat` (Endpoint, Deployment) | IotApi | section `Llm` + user-secrets |
| `IOT_API_URL` | anomaly-detector | `http://localhost:5080` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | anomaly-detector | absent → télémétrie désactivée |
| `VITE_API_URL`, `VITE_ANOMALY_URL` | frontend | `http://localhost:5080`, `http://localhost:8000` |
