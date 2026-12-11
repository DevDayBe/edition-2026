# Stop using JavaScript for that: moving features from JS to CSS and HTML

**Speaker :** Kilian Valkhof  
**Parcours :** Développeurs · **Langue :** EN

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Kilian Valkhof, créateur du navigateur Polypane et membre de l'équipe de gouvernance d'Electron, applique la règle du moindre pouvoir : choisir le langage le moins puissant qui convient. Les navigateurs implémentent désormais nativement ce que les développeurs construisaient à la main en JavaScript, et une fonctionnalité native, une fois apprise, n'a pas à être réapprise.

Le talk enchaîne les exemples. Un interrupteur personnalisé passe de dizaines de lignes CSS sur une checkbox à l'attribut switch avec accent-color, ::thumb et ::track. Le défilement animé en jQuery devient scroll-behavior: smooth, encadré par prefers-reduced-motion, complété par scroll-margin-top, :target et position: sticky. Les accordéons reposent sur details/summary, stylés via ::marker et ::details-content, animés avec interpolate-size et regroupés par l'attribut name. Les modales utilisent dialog, les attributs command et commandfor, form method="dialog" pour récupérer une valeur, ::backdrop et @starting-style pour les transitions. Le sélecteur parent :has() affiche un champ conditionnel sans script, et field-sizing: content redimensionne un textarea selon son contenu.

Pour la suite, appearance: base-select, ::picker(select) et selectedcontent permettent de styler entièrement un select. Conclusion : « No more JS needed ».

**À retenir**

- Choisir le langage le moins puissant qui convient : HTML, puis CSS, puis JavaScript
- details, dialog, :has(), scroll-behavior et field-sizing remplacent des scripts courants
- Les select entièrement stylables (appearance: base-select) arrivent dans les navigateurs

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://polypane.app/where-is-has> — p.47

## Retrouver le speaker

- **Kilian Valkhof** — [LinkedIn](https://linkedin.com/in/kilianvalkhof) · [X](https://twitter.com/kilianvalkhof) · [Bluesky](https://bsky.app/profile/kilianvalkhof.com) · [Blog](https://kilianvalkhof.com) · [Entreprise](https://polypane.app)
