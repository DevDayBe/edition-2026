# From Hex to Exe: creating an executable from scratch

**Speaker :** Pierre Poliakoff  
**Parcours :** Développeurs · **Langue :** EN

Déposez ici votre présentation (PDF + fichier source `.pptx`/`.key`) et tout contenu partageable (liens, code, ressources).

## Résumé

> ✨ Résumé généré automatiquement par une IA à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.

Pierre Poliakoff construit un exécutable Windows sans compilateur ni linker, à partir d'un programme Python qui assemble du code machine et des en-têtes définis à la main. L'objectif est pédagogique : aller au-delà des tutoriels de compilateurs qui s'arrêtent à la génération d'assembleur, et comprendre comment un programme dialogue avec l'OS et le CPU. Le programme d'exemple se limite à un appel à MessageBoxA, traduit en assembleur x64 puis en octets (sub rsp, 28h devient 48 83 ec 28), avec un rappel sur l'ordre little endian.

Il décortique ensuite la structure d'un fichier PE : DOS header et stub hérités, COFF header, optional header (magic PE32+, base d'image 0x140000000, alignements 0x1000 en RAM et 0x200 sur disque, tailles de pile et de tas, 16 data directories) et table des sections, puis les sections .text et .rdata. Il explique la différence entre adresse brute sur disque et adresse virtuelle relative, le mécanisme d'import via IDT, ILT, IAT et table hint/name pour USER32.dll, et le calcul des déplacements relatifs à RIP pour LEA et CALL. La session se termine par une démo de génération du .exe en Python.

**À retenir**

- Un .exe est un fichier PE : en-têtes DOS, COFF et optional, table des sections, puis .text et .rdata
- Les imports passent par IDT, ILT et IAT, que le loader Windows remplit au chargement
- Les adresses relatives à RIP se calculent à la main entre adresses virtuelles, en little endian

## Retrouver le speaker

- **Pierre Poliakoff** — [LinkedIn](https://www.linkedin.com/in/pierrepoliakoff) · [GitHub](https://github.com/Ppoliakoff) · [X](https://twitter.com/ON4LPF) · [Blog](http://thinkingin16bits.blogspot.com)
