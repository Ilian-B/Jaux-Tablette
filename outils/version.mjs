// Écrit dans sw.js la liste des fichiers du jeu et une version calculée sur leur contenu.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const racine = fileURLToPath(new URL('..', import.meta.url));

export function calculer() {
  const fichiers = ['css', 'icones', 'js', 'sons'].flatMap((dossier) =>
    readdirSync(`${racine}${dossier}`, { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && !f.name.startsWith('.') && !f.name.endsWith('.md'))
      .map((f) => `${f.parentPath}/${f.name}`.slice(racine.length)));
  fichiers.push('index.html', 'manifest.webmanifest');
  fichiers.sort();
  const empreinte = createHash('sha256');
  for (const f of fichiers) empreinte.update(f).update(readFileSync(racine + f));
  return `// Bloc écrit par \`npm run version-sw\`.
const VERSION = '${empreinte.digest('hex').slice(0, 12)}';
const FICHIERS = [
  './',
${fichiers.map((f) => `  '${f}',`).join('\n')}
];
// Fin du bloc.`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sw = readFileSync(`${racine}sw.js`, 'utf8');
  writeFileSync(`${racine}sw.js`, sw.replace(/\/\/ Bloc écrit[\s\S]*?\/\/ Fin du bloc\./, () => calculer()));
  console.log('sw.js est à jour');
}
