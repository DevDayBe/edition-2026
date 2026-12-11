# Create Your First Linter in Rust

**Speaker :** Manuel Doncel Martos  
**Parcours :** Développeurs · **Langue :** EN

## Slides

The slides can be found in [DevDay 2026 - Create Your First Linter In Rust](DevDay2026%20-%20Developers%20-%20Create%20Your%20First%20Linter%20in%20Rust%20(EN).pptx).

## AST Example

There is a project in which you can run the AST and HIR in [astexample](./astexample):

```bash
just ast
just hir
```

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Manuel Doncel Martos, tech lead chez ING venu de Java, Go et Python, raconte comment il a écrit son premier linter en Rust sans expérience professionnelle du langage. Un linter analyse automatiquement le code source pour détecter erreurs, problèmes de style et violations des conventions.

La première partie compare les arbres syntaxiques abstraits (AST) de Go et de Rust sur de petits exemples, puis introduit les représentations intermédiaires du compilateur Rust : HIR (High-Level) et MIR (Mid-Level). Une démo montre comment inspecter l'AST d'un programme.

La seconde partie construit un lint qui vérifie l'ordre des méthodes dans un bloc impl (constructeur, puis méthodes publiques, puis privées), baptisé funcorder-rs. La démarche suit cinq étapes : choisir AST ou HIR, écrire les cas de test, nommer le lint (le nom doit désigner la mauvaise pratique pour que #[allow(...)] se lise correctement), l'implémenter, puis l'intégrer avec dylint. Il conclut sur la cohérence, la prévention précoce et l'amélioration continue qu'apportent les linters, avec une question ouverte sur leur place à l'ère de l'IA.

**À retenir**

- Un lint se construit en cinq étapes : AST ou HIR, cas de test, nom, implémentation, intégration dylint
- Nommer un lint d'après la mauvaise pratique détectée pour que #[allow(...)] reste lisible
- L'expérience Go se transpose à Rust, en composant avec HIR et MIR en plus de l'AST

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://rust-lang.github.io/rfcs/0344-conventions-galore.html> — slide 15
- [dylint](https://github.com/trailofbits/dylint) — slide 15

## Retrouver le speaker

- **Manuel Doncel Martos** — [LinkedIn](https://www.linkedin.com/in/manueldoncelmartos) · [GitHub](https://github.com/manuelarte) · [X](https://x.com/manueldoncel) · [Blog](https://manuelarte.github.io) · [dev.to](https://dev.to/manuelarte) · [Entreprise](https://www.ing.nl)
