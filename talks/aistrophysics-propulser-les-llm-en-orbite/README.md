# AIstrophysics : propulser les LLM en orbite

**Speakers :** David Rousset, Melanie Guittet  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

David Rousset et Melanie Guittet partent d'un défi : demander à un LLM de générer le système solaire en 3D avec Babylon.js. Le premier prompt donne un résultat convaincant mais faux dans le détail : Pluton est présente, les anneaux de Saturne et d'Uranus sont approximatifs, les proportions (le Soleil fait 109 fois le diamètre terrestre) et les distances ne sont pas respectées. Des prompts plus précis améliorent le rendu, mais hors de son domaine, on ne repère pas les erreurs de l'IA.

La deuxième partie place l'astrophysicienne aux commandes. À partir du zodiaque tropical, les démos passent d'un visuel 2D à une vue 3D centrée sur la Terre, puis aux constellations réelles calculées avec Astropy, Skyfield et les éphémérides JPL. Le 3 décembre 2026, le Soleil est en Sagittaire (tropical), en Scorpion (sidéral) mais devant Ophiuchus (constellation UAI) : tout dépend du référentiel.

La troisième partie présente AIstro, un agent hébergé dans Microsoft Foundry qui produit une vue du ciel pour une date donnée. Un gpt-5.4-mini couplé à un Code Interpreter custom répond en 23 s et 11 408 tokens, contre 143 s et 82 371 tokens sans outil.

**À retenir**

- Un prompt simple produit un rendu bluffant mais scientifiquement faux : il faut des experts du domaine pour le repérer
- Le LLM comprend la demande, la science reste dans du code vérifiable (Astropy, Skyfield, données NASA/JPL)
- Un agent avec Code Interpreter custom est six fois plus rapide et sept fois moins gourmand en tokens que le modèle seul

## Retrouver les speakers

- **David Rousset** — [LinkedIn](https://www.linkedin.com/in/davrous) · [X](https://twitter.com/davrous) · [Blog](https://www.davrous.com) · [Entreprise](https://www.microsoft.com)
- **Melanie Guittet** — [LinkedIn](https://www.linkedin.com/in/melanie-guittet)
