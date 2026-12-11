# Mapper moins, référencer plus : l'alchimie des données partagées

**Speaker :** Jonathan Barette  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Jonathan Barette, Solution Architect chez Rossel, part d'un constat : statuts, genres, éditions, localités ou thématiques existent en copie dans chaque système, reliés par du mapping. Mappé au hasard, cela fausse les données remontées ; pour cinq systèmes, un mapping par sens donne jusqu'à vingt mappings, et chaque nouvelle valeur impose cinq mises à jour.

L'alternative est le référentiel : une liste partagée, une seule représentation, un identifiant stable (SS_01 = ACTIVE) et un propriétaire. Cinq références remplacent vingt mappings ; ajouter un statut devient un seul événement. Le déclic vient de la refonte Newsroom, construite avec un référentiel dès le départ après avoir voulu mapper lors de la migration B2C. Un référentiel Auteur porte code stable, libellés par langue, hiérarchie, état et métadonnées. L'architecture : un propriétaire par type, un référentiel en CMS + API, un event bus qui notifie les mises à jour, des systèmes qui stockent l'identifiant. Les tests ont imposé un cache sur l'API et un worker de synchronisation.

Baptisé ATLAS, ce référentiel relie B2C et Newsroom et donne à l'IA des données au sens explicite. Règle : référencer une liste riche, changeante et partagée ; sinon, mapper.

**À retenir**

- Cinq systèmes mappés deux à deux : jusqu'à vingt mappings ; un référentiel : cinq références
- Un référentiel repose sur un identifiant stable, un propriétaire, une API et une propagation par event bus
- Référencer si la liste change souvent, est partagée et porte des informations ; sinon continuer à mapper

## Retrouver le speaker

- **Jonathan Barette** — [LinkedIn](https://www.linkedin.com/in/jonathanbarette)
