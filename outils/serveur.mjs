// Serveur de développement, accessible depuis l'iPad sur le même Wi-Fi.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT ?? 8080);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json',
};

createServer(async (req, res) => {
  try {
    let chemin = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    if (chemin.endsWith('/')) chemin += 'index.html';
    const fichier = join(racine, chemin);
    const type = types[extname(fichier)];
    if (!type || !fichier.startsWith(racine) || fichier.includes(`${sep}.`)) throw new Error('refusé');
    const contenu = await readFile(fichier);
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(contenu);
  } catch {
    res.writeHead(404).end('Introuvable');
  }
}).listen(port, () => {
  console.log(`Sur ce Mac  : http://localhost:${port}`);
  for (const i of Object.values(networkInterfaces()).flat()) {
    if (i.family === 'IPv4' && !i.internal) console.log(`Sur l'iPad  : http://${i.address}:${port}`);
  }
});
