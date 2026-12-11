# Vibe, commit, comply

**Speakers :** Sandra Bousquet, Adrien Clerbois  
**Parcours :** Alliage · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Sandra Bousquet (cyber GRC) et Adrien Clerbois (software craftsman) suivent Léa, maker et non développeuse, qui crée en un week-end, avec Lovable et Supabase, une appli de gestion des congés. Quelques jours plus tard, un collègue voit les congés des autres équipes, une clé d'API traîne en dur dans le code et l'appli n'existe dans aucun inventaire. L'étude de Deng, Fan et Meng (2026) sur 200 applis vibe-codées éclaire le cas : 91 % ont au moins une vulnérabilité, 65,8 % des failles sont critiques ou hautes, et la CVE-2025-48757 (CVSS 9,3) vise la stack Lovable + Supabase.

L'étape Commit synchronise Lovable vers GitHub : l'appli obtient un repo, un propriétaire (CODEOWNERS) et une ligne dans l'inventaire (ISO 27001 A.5.9). Trois garde-fous suivent : Copilot code review sur chaque pull request, secret scanning avec push protection, Dependabot et dependency review avec fail-on-severity: high. La règle vit dans le workflow plutôt que dans le chat, où la compaction du contexte l'efface.

L'étape Comply distingue déclaratif et preuve : un log de workflow vaut information documentée (clause 7.5). Trois tâches restent humaines : classer les données, relire ce qui touche aux accès, former le maker à demander de l'aide.

**À retenir**

- 91 % des 200 applis vibe-codées auditées présentent au moins une vulnérabilité
- Synchroniser vers GitHub rend l'appli visible : repo, CODEOWNERS, secret scanning, Dependabot, Copilot code review
- Un log de workflow est une preuve ; un questionnaire coché n'est qu'une déclaration

## Ressources citées dans les slides

Références de la slide « Références » :

- [Deng, Fan, Meng (2026). Understanding the (In)Security of Vibe-Coded Applications — arXiv 2606.23130](https://arxiv.org/abs/2606.23130)
- [NVD (2025). CVE-2025-48757 — Lovable, Row-Level Security misconfiguration, CVSS 9.3](https://nvd.nist.gov/vuln/detail/CVE-2025-48757)
- [Agoria (2026). The AI Skill Shift in ICT Roles](https://www.agoria.be/fr/services/expertise/marche-du-travail/develop/ai-skill-shift/tic)
- [Liu et al. (2024). Lost in the Middle: How Language Models Use Long Contexts — TACL, arXiv 2307.03172](https://arxiv.org/abs/2307.03172)
- [Chen (2026). Governance Decay: How Context Compaction Silently Erases Safety Constraints — arXiv 2606.22528](https://arxiv.org/abs/2606.22528)
- [OWASP (2025). Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [OWASP — LLM01 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [OWASP — LLM02 Sensitive Information Disclosure](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/)
- [ISO/IEC 27001:2022 — clause 7.5 et annexe A](https://www.iso.org/standard/27001)
- [ANSSI (2024). Recommandations de sécurité pour un système d'IA générative](https://cyber.gouv.fr/publications/recommandations-de-securite-pour-un-systeme-dia-generative)

## Retrouver les speakers

- **Sandra Bousquet** — [LinkedIn](https://www.linkedin.com/in/sandra-bousquet)
- **Adrien Clerbois** — [LinkedIn](https://www.linkedin.com/in/aclerbois) · [X](https://www.twitter.com/aclerbois) · [Blog](https://blog.senseof.tech) · [Entreprise](https://www.senseof.tech)
