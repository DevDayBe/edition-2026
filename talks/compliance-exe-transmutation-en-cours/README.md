# COMPLIANCE.EXE : Transmutation en cours…

**Speaker :** Sandra Bousquet  
**Parcours :** Développeurs · **Langue :** FR

## Synopsis
La conformité ? Des textes, des acronymes, des cases à cocher dans Excel... pas franchement de quoi rêver.
Et si on changeait de regard ? Technique, cybersécurité, conformité : des expériences croisées, une dose de créativité et l'envie de faire dialoguer ces mondes autrement.

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Sandra Bousquet part du poids réglementaire qui pèse sur le cycle de développement logiciel : CRA et PLD pour le produit, NIS 2, DORA et LPM pour l'organisation, AI Act pour l'usage. Ces textes se traduisent en exigences concrètes sur le SDLC (sécurité by design et by default, intégrité des pipelines CI/CD, SBOM, protection des secrets) et en une hiérarchie de la preuve, du simple « déclaré » à l'efficacité « démontrée ».

Le talk montre ensuite comment le développement agentique compresse les cycles et fait passer le développeur d'exécutant à orchestrateur, ce qui impose d'appliquer aux agents le moindre privilège et la moindre autonomie. L'identité devient la priorité : un rapport Microsoft Threat Intelligence du 5 novembre 2026 décrit une campagne (ARTEX) combinant scan de secrets sur GitHub, orchestration agentique et abus d'identités applicatives sur plusieurs tenants Entra ID.

Enfin, en s'appuyant sur OWASP SAMM, elle décline les exigences en garde-fous techniques sur trois niveaux de maturité (guider, standardiser, contrôler) : template d'API sécurisé (Golden Path), catalogue de technologies approuvées, blocage automatique des non-conformités dans la CI/CD.

**À retenir**

- Les réglementations (CRA, NIS 2, DORA, AI Act) se traduisent en exigences concrètes sur tout le SDLC
- Aux agents IA s'appliquent le moindre privilège et la moindre autonomie, avec validation humaine
- Les exigences deviennent des garde-fous techniques : Golden Path, catalogue approuvé, blocage en CI/CD

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf> — p.12
- <https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets> — p.17

## Retrouver le speaker

- **Sandra Bousquet** — [LinkedIn](https://www.linkedin.com/in/sandra-bousquet)
