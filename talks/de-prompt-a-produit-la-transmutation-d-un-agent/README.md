# De prompt à produit : la transmutation d’un agent Microsoft Copilot en système métier réel

**Speakers :** Benjamin Talmard, Alexis Conia  
**Parcours :** Alliage · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Benjamin Talmard et Alexis Conia partent de l'écart entre un agent Microsoft 365 Copilot en démo et le même agent en production : réponses inventées, capacités limitées, règles métier ignorées, problèmes d'authentification. Leur cadre : Copilot est un harness qui pilote, outille et sécurise le modèle ; un agent déclaratif ne le reconstruit pas, il le spécialise avec le métier. On ne passe au custom engine agent (Agents SDK, Microsoft Foundry) que lorsque ce harness ne suffit plus.

Le fil rouge est le plugin Thunders, construit en cinq briques : un agent déclaratif contre un Copilot trop généraliste, un skill (SKILL.md) versionné pour les règles d'un bon test E2E, un serveur MCP en OAuth DCR qui porte l'identité de chaque utilisateur, des évaluations mesurées avant chaque mise en production contre les hallucinations, puis la publication dans le registre de plugins gouverné par l'IT. Le format plugin (Agent Plugins 1.0) rend skills et serveurs MCP portables entre Claude Code, GitHub Copilot, VS Code ou Cursor.

En mode agentique, le plugin WIQD dans GitHub Copilot CLI génère le même projet à partir d'une phrase. Un agent se construit comme un produit : specs, évaluations, publication, gouvernance.

**À retenir**

- Copilot est un harness : on le spécialise avec le métier au lieu de le reconstruire
- Chaque problème de production a sa brique : skill, serveur MCP, agent déclaratif, évaluations
- Un agent se construit comme un produit, avec specs, evals, publication dans le registre et gouvernance IT

## Retrouver les speakers

- **Benjamin Talmard** — [LinkedIn](https://www.linkedin.com/in/benjamintalmard) · [X](https://twitter.com/benjiiim)
- **Alexis Conia** — [LinkedIn](https://www.linkedin.com/in/alexisconia) · [X](https://twitter.com/alexis_conia) · [Blog](https://www.alexisconia.com) · [Entreprise](https://www.conexiiv.com)
