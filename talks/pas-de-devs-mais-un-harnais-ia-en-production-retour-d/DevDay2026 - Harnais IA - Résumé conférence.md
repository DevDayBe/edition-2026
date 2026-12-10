# Résumé de la conférence DevDay 2026

**Événement :** DevDay 2026, Mons, jeudi 3 décembre 2026 (après-midi)
**Orateur :** Hugues Mertens, About IT
**Sujet :** Pas de devs, mais un harnais IA en production : retour d'expérience d'un MSP cyber
**Durée :** environ 46 minutes de présentation, suivies de 10 minutes de questions
**Source :** enregistrement Plaud du 3 décembre (prise de parole de 0:10 à 0:56 environ)

---

## En une phrase

About IT a construit son propre « harnais » MCP pour piloter toutes ses consoles en langage naturel, avec traçabilité complète et un humain en boucle sur chaque action irréversible. Le message de fond : ce n'est ni génial ni hors de portée, tout le monde peut le faire, et vos concurrents le feront.

## 1. Le contexte : qui est About IT

- Un MSP, c'est-à-dire le département informatique de ses clients. Huit personnes.
- Mission : construire les défenses autour des clients, de leurs données et de leurs identités, pour qu'ils se concentrent sur leur métier.
- Positionnement cyber, sur les petites structures souvent délaissées par les gros acteurs IT belges francophones. Point commun des clients : ils manipulent des données sensibles.
- Angle annoncé au public (un tiers à la moitié de développeurs dans la salle) : « on est des geeks, pas des développeurs ». Hugues parle avec sa casquette d'entrepreneur.

## 2. Le problème de départ

- Le quotidien d'avant : jongler entre une quinzaine de consoles (outils de sécurité, Microsoft 365, commande de matériel, facturation, réconciliation des licences).
- Échelle : des milliers d'identités (en pratique des comptes Microsoft 365) et des milliers de PC à maintenir.
- La prise de conscience s'est faite en 2025, quand l'idée a « percolé » dans l'équipe.

## 3. L'architecture : le harnais

- Un point d'entrée unique vers toutes les consoles et tous les outils : **About IT Tools**.
- Choix du **MCP** pour l'interopérabilité : About IT est d'abord partenaire Microsoft, donc le même harnais fonctionne dans Claude, Copilot, ChatGPT ou Grok.
- Le code tourne dans **Azure**, avec **Cloudflare** en porte d'entrée « devant le pont-levis ».
- Chaque service ou console historique a sa propre brique MCP, liée à une action claire et limitée. On connecte About IT Tools une fois et tous les outils remontent.
- Claude reste au cœur des usages, en particulier pour le développement.

## 4. Le second cerveau (« le brain »)

- Inspiré de l'idée de second cerveau de Karpathy : rendre l'information persistante et partagée dans l'équipe.
- Hébergé dans GitHub, alimenté par le quotidien : procédures, résumés de réunion, toute la donnée utile à la mission.
- Le brain est lui-même exposé comme un MCP, et le prompt instruit l'assistant d'y chercher en priorité.
- Avant / après :
  - Avant : face à une question, on jonglait entre les consoles. Aujourd'hui, « on parle à nos ordinateurs ».
  - Avant : les procédures étaient dans la tête des seniors. Aujourd'hui, tout le monde y accède de façon structurée.

## 5. Les cas d'usage montrés

**Retrouver une procédure (dans Copilot).** « Sors-moi du brain la procédure de mise en route d'Autopilot. » L'assistant cherche, demande validation de l'action, croise avec les tickets liés et propose d'enrichir le brain. Variante : en sortant d'un rendez-vous, depuis la voiture, Hugues fait écouter l'enregistrement Plaud et le ticket existe avant son retour au bureau.

**Un devis en dix minutes.** Une capture d'écran de la demande du client sur Teams, une consigne (« prépare un devis, regarde les specs, vérifie le stock chez Ingram »), et le devis est prêt dans Teamleader en une minute, avec les remarques utiles (client français, TVA à zéro). Hugues était au restaurant avec l'équipe quand le devis est parti. Avant : 10 à 15 minutes de connexions aux consoles et de vérifications. « Ces exemples, mis bout à bout, ont un impact de fou sur notre efficacité. »

**Réaction à une vulnérabilité éditeur (octobre).** Un éditeur signale une application compromise. En un quart d'heure, Claude vérifie dans les dizaines de tenants clients qui a l'application. Décision prise de bloquer toutes les applications de cet éditeur. Dix minutes un vendredi soir, au lieu de plusieurs heures.

**Brandon, l'analyste SOC (montré dans Grok).** Un assistant de veille qui a repéré l'enregistrement du domaine **aboutit.app**, proche de aboutit.be. La veille couvre aussi les fuites d'identifiants liées aux infostealers. Désormais 100 % automatisée, « plus de trous dans la raquette ». Aparté au public : les fraudes aux fausses factures marchent encore, toujours valider un changement de compte bancaire par plusieurs canaux.

**Remédiation après incident.** About IT intervient pour des sociétés de réponse à incident qui ne font pas la remédiation. Dans l'urgence, on ne sait rien : quelles machines, quel réseau, si Microsoft 365 est touché. Grâce au **GDAP** (accès partenaire nominatif et tracé, au lieu d'un mot de passe partagé), un tenant sans MFA généralisé est passé d'un Secure Score de 23 % à un environnement sécurisé en quelques heures. Le plus long n'est pas la technique mais l'accès aux bons endroits et aux bons interlocuteurs. Les agents font gagner des heures « les mains dans le cambouis », pas sur la prise de décision.

## 6. La démo en direct

- Dans Claude : évolution du Secure Score sur trois mois, liste des utilisateurs, vérification du MFA. Un utilisateur sans MFA détecté, création d'un **TAP** (mot de passe temporaire) pour lui faire enregistrer son MFA. Chemin expliqué : Claude, puis Cloudflare qui valide l'identité du demandeur, puis les ressources dans le tenant Azure.
- Facture des licences Microsoft 365 de novembre : interrogation du distributeur pour les prix et du tenant client pour savoir qui utilise quoi (au lieu d'un PDF de 300 pages). La facture brouillon indique à qui chaque licence est attribuée, et les licences utilisées par l'équipe IT ne sont pas facturées (geste commercial). En production, c'est une tâche planifiée dans Claude chaque fin de mois.
- Effet de bord : des profils moins techniques peuvent préparer offres et devis en restant dans le cadre défini. L'IA augmente l'équipe.
- Un petit « effet démo » en cours de route, sans conséquence.

## 7. L'IA se trompe : garde-fous

Question du public : « Mais l'IA se trompe ? Comment vérifiez-vous les prix ? » Réponse franche : oui.

- Exemple vécu : commande livrée à Bruxelles au lieu de Nivelles parce que l'adresse de livraison n'était pas précisée dans le brain. Autres erreurs typiques : mauvais clavier, mauvaise taille d'écran.
- D'où la règle : **toute action irréversible demande une validation humaine** (acceptation du devis, validation de la commande).
- Garder son esprit critique : Hugues reçoit de plus en plus de briefs de prospects visiblement générés par IA, techniquement incohérents (« un mouton à cinq pattes »).

## 8. Sécurité du harnais

- Référentiel : le guide du **CIS** sur le développement sécurisé autour des LLM (lien promis dans la présentation).
- Code testé par des sociétés de sécurité partenaires (pentest).
- Ce que l'IA lit est toujours une donnée, jamais une instruction (protection contre l'injection de prompt).
- Bouton d'arrêt : les LLM peuvent être coupés en un clic.
- Tout est journalisé. Au début, les agents n'avaient pas d'identité propre et tout était mélangé ; aujourd'hui on sait quel agent a fait quoi, pour qui, quand et pourquoi.
- Adhésion au **Cyber Verification Program** d'Anthropic : au début, Claude refusait certaines opérations de sécurité jugées dangereuses ; le programme a débloqué les modèles nécessaires.

## 9. Ce qu'on referait autrement, et le message final

- Tout journaliser dès le départ, sinon « c'est une soupe ».
- Embarquer l'équipe : l'adoption ne se décrète pas, tout le monde doit ramer dans le même sens.
- Conclusion : « Ce qu'on a fait n'a rien de génial ou d'extraordinaire. Vous pourriez tous le faire, et vos compétiteurs aussi. » Invitation à sauter dans le train de manière raisonnée, sans le laisser partir.

## 10. Questions du public

- **Où sont traitées les données ?** Pour Claude, aux États-Unis aujourd'hui. Microsoft annonce Claude dans ses datacenters européens (EU Data Boundary) en décembre ; c'est déjà le cas pour OpenAI et Mistral. Un participant du secteur de l'assurance précise qu'il devrait passer par Bedrock pour des raisons réglementaires.
- **Tout passe-t-il par Claude ?** Non. Le quotidien administratif passe par Copilot (le MCP tourne dans Azure derrière Cloudflare, Claude n'intervient pas). Les modèles spécialisés via Claude sont réservés à la réponse à incident et aux opérations sensibles. Copilot est vu comme une coquille autour des modèles qu'on choisit d'activer (Claude, ChatGPT, Mistral).
- **Pronostic de Hugues :** Microsoft va « faire le coup de Netscape » et prendre une bonne partie du marché grâce à sa force de frappe, notamment avec une licence Copilot à environ 5 € pour les clients Business Premium.
- **Pourquoi un MCP maison, sans développeurs ?** Parce qu'en essayant, l'équipe s'est rendu compte qu'elle en était capable, et a continué à construire tant que ça marchait. Exemple parallèle : le site web refait en un week-end au lieu d'un budget agence de 10 à 20 000 €.
- **Comment garantir que l'assistant consulte le brain ?** Le brain est un MCP comme les autres, et le prompt instruit l'assistant de passer par lui.
- **Où sont stockés les accès ?** Ce sont les comptes Microsoft 365 (via GDAP) : la source de vérité, verrouillée, qui assure aussi la traçabilité.
- **Injection de prompt, risque résiduel ?** Théoriquement possible, d'où le pentest. Ce n'est pas la robustesse du modèle seule, mais l'ensemble des contrôles en place qui rend le risque acceptable.

---

