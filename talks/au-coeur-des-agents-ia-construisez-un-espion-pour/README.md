# Au cœur des agents IA: construisez un espion pour GitHub Copilot, Cursor et Claude

**Speaker :** Christophe Nasarre  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Christophe Nasarre distingue le modèle, qui prédit, du harness, qui agit : assemble le contexte, dispatche les outils, charge skills et serveurs MCP. Pour observer un agent de code, il s'appuie sur quatre sources dans GitHub Copilot, Cursor et Claude Code : les hooks officiels, les transcripts, les fichiers de session et les plans. Ses outils « spy » en .NET reçoivent le JSON des hooks sur stdin, le relaient via un named pipe réservé à l'utilisateur et répondent par un no-op, puisque stdout sert de canal de contrôle (code retour 0 pour accepter, 2 pour bloquer).

Les démos montrent les différences entre harness : identifiants de session et de tour chez Cursor et Claude, absence de nom d'événement et d'identifiant de tour chez Copilot, fichiers de configuration distincts (.github/hooks, .cursor/hooks.json, .claude/settings.json), chemins de transcript fournis à des moments variables. Les mêmes hooks peuvent contrôler : injecter des règles au sessionStart, refuser un outil en preToolUse, ajouter des quality gates au stop.

Les transcripts JSONL, non documentés, complètent les angles morts des hooks (system prompts, tokens, identité des sous-agents). Un SessionViewer exploite les fichiers SQLite et JSONL des harness pour transformer l'historique en preuve d'ingénierie réutilisable.

**À retenir**

- Les hooks officiels de Copilot, Cursor et Claude Code suffisent à bâtir un enregistreur de vol passif, sans trafic intercepté
- Un hook observe mais peut aussi contrôler : bloquer un outil, injecter des règles, poser des quality gates
- Transcripts et fichiers de session, non documentés, comblent les angles morts : system prompts, tokens, sous-agents

## Ressources citées dans les slides

Liens cités dans la présentation (page du PDF ou numéro de slide) :

- <https://code.claude.com/docs/en/tools-reference>
- <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference>
- <https://code.visualstudio.com/docs/agents/reference/tools-reference>
- <https://learn.microsoft.com/dotnet>
- <https://docs.github.com/copilot>
- <https://code.visualstudio.com/docs/agents>
- <https://cursor.com/docs/hooks>
- <https://code.claude.com/docs/en/hooks>
- <https://docs.github.com/en/copilot/reference/hooks-reference>
- <https://chrisnas.github.io/posts/2026-08-23_spying-on-cursor-hooks> — slide 27
- <https://chrisnas.github.io> — slide 27
- <https://docs.github.com/copilot/reference/hooks-reference> — slide 27
- <https://github.com/chrisnas/DevDay2026> — slide 27

## Retrouver le speaker

- **Christophe Nasarre** — [LinkedIn](https://www.linkedin.com/in/christophe-nasarre-11517a) · [GitHub](https://github.com/chrisnas) · [X](https://twitter.com/chnasarre) · [Blog](https://chnasarre.medium.com) · [Entreprise](https://www.datadoghq.com)
