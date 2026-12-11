# Pas de devs, mais un harnais IA en production : retour d'expérience d'un MSP cyber

**Speaker :** Hugues Mertens  
**Parcours :** AI Builders · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Hugues Mertens présente le harnais IA construit par about IT, un MSP cybersécurité pour des PME manipulant des données sensibles (finance, think tanks, juridique). L'équipe technique ne compte aucun développeur et jongle avec une dizaine de consoles : supervision, documentation, CRM, distributeurs, tenants Microsoft 365. Le coût réel : le temps perdu entre ces outils.

La réponse est un pont MCP home-made, avec une identité dédiée et journalisée, qui expose chaque outil métier en langage naturel. Méthode sans dev : décrire le besoin, laisser l'IA écrire le code, relire et tester ; une brique MCP = une action limitée ; lecture d'abord, écriture sous validation humaine. Quatre usages tournent en production : une base de connaissances qui cite ses sources, des devis envoyés en 10 minutes depuis Teams (l'IA y a signalé d'elle-même un point de TVA et une marge à vérifier), la réaction aux applications OAuth suspectes et la veille sur les fuites de données.

Cinq garde-fous encadrent l'ensemble : identité Entra dédiée, contrôles CIS, tests d'intrusion incluant le harnais, GDAP à droits minimaux et limités dans le temps, journalisation de chaque appel d'outil. Ce que l'IA lit reste une donnée, jamais une instruction.

**À retenir**

- Commencer en lecture seule sur ses propres outils, avec une identité dédiée et des droits minimaux
- Tout journaliser avant d'automatiser, et garder un humain sur chaque action irréversible
- L'IA fait gagner des heures sur l'inventaire, pas sur les décisions

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://www.cisecurity.org/about-us/media/press-release/cis-releases-cis-mcp-server-benchmark-v1-0-0> — p.32

## Retrouver le speaker

- **Hugues Mertens** — [LinkedIn](https://www.linkedin.com/in/hme-aboutit)
