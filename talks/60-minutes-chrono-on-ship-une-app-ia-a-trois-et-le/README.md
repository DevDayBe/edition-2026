# 60 minutes chrono : on ship une app IA à trois - et le public sabote

**Speakers :** Adrien Clerbois, Christophe Troessaert, Mario Acebes  
**Parcours :** Développeurs · **Langue :** FR

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Adrien Clerbois (le dev), Christophe Troessaert (l'architecte Azure) et Mario Acebes (la cyber) shippent en direct un assistant IA en .NET qui répond aux questions de la salle sur le DevDay : app Blazor sur App Service, modèle dans AI Foundry, app et infra (Bicep) dans un repo GitHub déployé par GitHub Actions. La plateforme a été déployée la veille par le pipeline ; le chrono donne 6 minutes pour mettre le build en ligne. Ensuite, toutes les 8 minutes, un spectateur tire une carte chaos : 1 minute de tirage, 1 min 30 de négociation à trois tranchée par la salle à main levée, 5 minutes de parade en direct, 30 secondes de preuve et de leçon.

Le débrief compare l'architecture d'arrivée à celle du départ. Au build : clé d'API dans la config, rôles Owner permanents, Foundry joignable depuis Internet avec un prompt naïf, une seule région, un seul modèle, aucun budget, dépendances jamais inventoriées. Après les cartes : identités managées et droits juste à temps, accès privé et défense en couches, déploiement redéployable ailleurs avec modèle de secours et budget sous alerte, inventaire des dépendances avec build bloqué si vulnérable. Le joker « l'IA a pris la main » montre une chaîne Agentic SDLC : exception détectée par Sentry ou App Insights, issue GitHub créée automatiquement, correctif par un agent de code en pull request, revue par IA, build, tests et NuGet Audit, livraison par deploy.yaml, avec un humain qui valide au bout.

Trois choses à emporter, chacune avec une action « dès lundi » : la sécurité prévue ne coûte rien, celle qu'on ajoute après coûte une carte chaos (activer le secret scanning et la protection de branche) ; l'infra en code et les identités sans secret (passer sous Bicep une ressource créée à la main, remplacer une clé d'API par une identité managée) ; l'IA ne tient que ce qui est en code (brancher une alerte de production sur une issue, avec un humain au bout). « DevSecOps, c'est trois rôles qui négocient en 2 minutes au lieu de 3 semaines. »

**À retenir**

- Dev, architecte et sécurité décident ensemble : 2 minutes de négociation devant la salle plutôt que 3 semaines de tickets
- Tout en code (app, infra, pipeline) : ce qui est en code se relit, se redéploie ailleurs et se corrige en une ligne
- Un agent n'est jamais plus fiable que la chaîne qui le contrôle : tests, revue, traces, et un humain au bout

## Retrouver les speakers

- **Adrien Clerbois** — [LinkedIn](https://www.linkedin.com/in/aclerbois)
- **Christophe Troessaert** — [LinkedIn](https://www.linkedin.com/in/ctroessaert)
- **Mario Acebes** — [LinkedIn](https://www.linkedin.com/in/macebes)
