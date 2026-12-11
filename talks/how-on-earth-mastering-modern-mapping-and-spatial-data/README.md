# How on Earth? Mastering modern mapping and Spatial Data with Microsoft Azure

**Speaker :** Sam Vanhoutte  
**Parcours :** Développeurs · **Langue :** EN

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Sam Vanhoutte, cofondateur technique de Libelo, plateforme de découverte de la nature, considère la carte affichée comme les derniers 10 % du travail et parcourt les 90 % restants en cinq étapes. Source : OpenStreetMap est une base de données, pas une carte ; trois formes (node, way, relation) et des tags libres, interrogés via Overpass pour des recherches ciblées et via les extraits Geofabrik pour une région entière, importés par un job Container Apps.

Store : Azure Cosmos DB suffit pour des lookups spatiaux, mais Libelo choisit PostgreSQL + PostGIS pour retravailler la géométrie et produire des tuiles. On stocke en EPSG:4326 et on dessine en EPSG:3857. Une war story illustre le piège geometry/geography : un filtre à 200 km interprété en degrés a renvoyé la planète entière. 52,8 millions de points tiennent sur un serveur à 146 € par mois, requête à 20 km en 493 ms.

Grid : H3 découpe l'espace en hexagones (résolution 9, 359 176 cellules pour la Belgique) pour calculer un nature score partout. Serve : MapLibre et tuiles vectorielles MapTiler, le style comme contrat. Route : Valhalla via Stadia Maps, où la fonction de coût fait le produit.

**À retenir**

- Stocker en EPSG:4326, dessiner en EPSG:3857 ; le type de colonne geometry ou geography fixe l'unité des distances
- Quand la question porte sur « partout », indexer l'espace avec des hexagones H3 plutôt que des objets
- Les tuiles vectorielles portent formes et données, le style porte l'apparence, la fonction de coût fait le routage

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://libelo.app/en/map> — p.5
- <https://www.openstreetmap.org> — p.10
- <https://opendatacommons.org/licenses/odbl> — p.11
- [Requête Overpass Turbo](https://overpass-turbo.eu/?Q=%5Bout%3Ajson%5D%5Btimeout%3A60%5D%5Bbbox%3A63.2%2C-24.6%2C66.6%2C-13.4%5D%3B%0A%28%0A%20%20nwr%5B%22natural%22%3D%22hot_spring%22%5D%3B%0A%20%20nwr%5B%22natural%22%3D%22spring%22%5D%5B%22spring%3Atype%22%3D%22hot%22%5D%3B%0A%20%20nwr%5B%22amenity%22%3D%22public_bath%22%5D%5B%22bath%3Atype%22~%22hot_spring%7Cthermal%7Consen%22%5D%3B%0A%29%3B%0Aout%20center%20tags%3B) — p.15
- <https://portal.libelo.app/admin/demos/postgis> — p.31
- <https://libelo.app/nature-score> — p.33

## Retrouver le speaker

- **Sam Vanhoutte** — [LinkedIn](https://www.linkedin.com/in/samvanhoutte) · [X](https://twitter.com/samvanhoutte) · [Blog](https://dev.to/samvanhoutte) · [Entreprise](https://www.sfinxinside.com)
