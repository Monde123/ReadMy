# Contrôle d'unicité visuelle

`node cli/readmy.js visual-audit` compare chaque paire de templates et affiche les dix paires les plus proches. Il échoue si une paire atteint 50 % de similarité. `node tools/validate.js` exécute le même contrôle, donc la CI bloque aussi les paires critiques.

Le score est déterministe et sans dépendance : palette (`theme`), style de bannière, disposition des projets, composants présents et leur ordre, puis fréquence des balises HTML dans le Markdown généré. Les profils exemples sont utilisés comme données de référence afin que l'empreinte corresponde au rendu effectivement versionné.

Ce contrôle est un détecteur de similarité structurelle et de direction visuelle, pas une comparaison pixel à pixel du rendu assaini par GitHub. Les paires les plus proches du rapport sont un signal à examiner lors de la revue; les différences de contenu ne suffisent pas, à elles seules, à rendre deux gabarits visuellement uniques.
