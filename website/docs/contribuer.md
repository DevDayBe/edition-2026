---
title: Déposer vos slides
sidebar_position: 7
description: Comment ajouter vos slides, votre code et vos ressources au dépôt de l’édition 2026.
---

Vous avez donné un talk au DevDay 2026 ? Merci ! Voici comment partager vos slides et ressources avec les participants. Tout ce qui est déposé dans le dépôt apparaît automatiquement sur ce site, sur la page de votre talk.

## Ce que vous pouvez déposer

- votre présentation en **PDF** (le format que tout le monde peut ouvrir) ;
- le **fichier source** (`.pptx`, `.key`, `.odp`…) si vous le souhaitez ;
- du **code d’exemple**, un lien vers votre dépôt, des ressources complémentaires (articles, outils, lectures) ;
- un `README.md` personnalisé dans votre dossier si vous voulez ajouter du contexte, des liens ou un résumé.

### Résumé, ressources et liens dans le `README.md`

Trois sections du `README.md` de votre dossier sont reprises sur la page de votre talk :

```markdown
## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Deux ou trois paragraphes… (nous en générons un automatiquement à partir de vos slides ;
corrigez-le ou remplacez-le librement — si vous retirez l'encart ci-dessus, pensez à le
garder tant que le texte reste celui de l'IA.)
```

```markdown
## Ressources citées dans les slides

- [Titre du lien](https://exemple.org/article) — slide 12
- <https://exemple.org/outil> — p.8

## Retrouver le speaker

- **Votre nom** — [LinkedIn](https://www.linkedin.com/in/…) · [GitHub](https://github.com/…) · [Blog](https://…)
```

La mention après le tiret (« slide 12 », « p.8 ») est facultative. Pour un talk à plusieurs, une ligne par speaker sous `## Retrouver les speakers`. Les liens LinkedIn, X, blog… de votre profil Sessionize sont déjà affichés ; cette section sert à les compléter (GitHub, Bluesky, site perso…).

Évitez les fichiers très volumineux (vidéos de plusieurs centaines de Mo) : préférez un lien vers YouTube, Vimeo ou votre hébergement.

## Option 1 — Pull request (recommandé)

1. Ouvrez le dépôt [DevDayBe/edition-2026](https://github.com/DevDayBe/edition-2026) et **forkez-le**.
2. Dans `talks/`, trouvez le dossier de votre talk (le nom reprend le titre de votre session).
3. Ajoutez-y vos fichiers — directement depuis l’interface GitHub (*Add file → Upload files*) ou en local avec git.
4. Ouvrez une **pull request** vers `main`. Nous la fusionnons rapidement et votre page est mise à jour à la publication suivante.

Vous ne trouvez pas votre dossier ? Ouvrez la PR en créant le dossier vous-même, ou écrivez-nous.

## Option 2 — Par e-mail

Envoyez simplement vos fichiers (ou un lien de téléchargement) à **[speaker@devday.be](mailto:speaker@devday.be)** : nous les déposons pour vous dans le dossier de votre talk, en votre nom.

## Et ensuite ?

- Le site est reconstruit automatiquement à chaque modification du dépôt (GitHub Actions → GitHub Pages).
- Votre talk passe de « en attente des slides » à la liste de vos fichiers, avec un lien de consultation et de téléchargement pour chacun.
- Les participants retrouvent tout depuis la page [Talks](/docs/talks) ou l’[Agenda](/docs/agenda).

Merci de faire vivre le DevDay après le 3 décembre — et rendez-vous le **jeudi 25 novembre 2027** à Mons.

## Mesure d'audience

Le site utilise le conteneur Google Tag Manager de devday.be (`GTM-54B8FDBD`, déclaré dans `website/docusaurus.config.js`). GitHub Pages ne fournit aucun journal serveur : tout se mesure côté navigateur. Le site pousse dans le `dataLayer` les événements suivants, à relier dans GTM à des balises « GA4 – Événement » (déclencheur « Événement personnalisé » du même nom, paramètres repris tels quels) :

| Événement | Quand | Paramètres |
|---|---|---|
| `page_view` | navigation interne entre deux pages (le premier chargement est vu par GTM lui-même) | `page_location`, `page_path`, `page_title` |
| `pdf_view` | ouverture de la visionneuse PDF sur une page de talk | `talk`, `file` |
| `file_view` | clic « Voir » sur un fichier non PDF | `talk`, `file`, `kind` |
| `file_download` | clic « Télécharger » | `talk`, `file`, `kind` |
| `resource_click` | clic sur une ressource citée dans les slides | `talk`, `url`, `label` |
| `speaker_link` | clic sur un réseau d'un speaker (LinkedIn, GitHub…) | `talk`, `speaker`, `label`, `url` |
| `press_click` | clic sur un article de presse | `media`, `url` |

Les recherches se lisent dans GA4 via les pages `/search?q=…`. Pour isoler ce site dans GA4, filtrer sur le nom d'hôte `2026.devday.be` ou lui dédier un flux de données. Le script GTM n'est injecté qu'en build de production (`npm run build`), pas en `npm start`.
