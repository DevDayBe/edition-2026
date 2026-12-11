# Server-Driven UI : un contrat, une infinité de clients.

**Speakers :** Jérôme Derboven, Jonathan Barette, Boubacar Barry  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Jérôme Derboven, Jonathan Barette et Boubacar Barry racontent un retour d'expérience chez Rossel, groupe média de 4 000 collaborateurs, 100 marques et plus de 40 produits web et app. Point de départ : une même page recodée trois fois (web, Android, iOS), alors que le métier veut changer un visuel sans développement ni publication d'application.

La réponse est le Server-Driven UI : le serveur décrit la page sous forme d'un contrat, un arbre JSON de blocs typés (Hero, ArticleList, Banner), et chaque client l'exécute via un renderer (Astro, Jetpack Compose, SwiftUI) qui décode, résout le type dans un registre, rend le composant natif et relaie les actions ; un type inconnu tombe sur un fallback. Un CMS visuel compose les pages, servies en GraphQL. Un design system à base de tokens (tokens.json, recipes Panda) génère les styles des trois plateformes et de toutes les marques. Le contrat finit par piloter aussi la navigation, la visibilité et le tracking.

Au bilan : tokens cassés quatre fois, Next.js abandonné pour Astro, cache en arbre par bloc, schéma GraphQL vérifié par GraphQL Inspector. Ça marche, « dans la douleur », à condition de specs claires dès le départ.

**À retenir**

- Le serveur décide, le client exécute : un arbre JSON de blocs typés sert de langue commune aux trois clients
- Un registre de composants par plateforme, avec un fallback pour les types inconnus
- Parti du visuel, le contrat pilote aussi la navigation, la visibilité et la mesure

## Retrouver les speakers

- **Jérôme Derboven** — [LinkedIn](https://www.linkedin.com/in/jeromederboven)
- **Jonathan Barette** — [LinkedIn](https://www.linkedin.com/in/jonathanbarette)
- **Boubacar Barry** — [LinkedIn](https://www.linkedin.com/in/%F0%9F%8D%80-boubacar-siddighi-514b7890) · [X](https://x.com/b_b4rry)
