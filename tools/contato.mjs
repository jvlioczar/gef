// Folha de contato dos prints, para conferir capturas de uma vez.
// Uso: node tools/contato.mjs src/prints saida.jpg
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import path from 'node:path';
const pasta = process.argv[2]; const saida = process.argv[3];
const arquivos = readdirSync(pasta).filter(f => f.endsWith('.jpg')).sort();
const w = 400, h = 250, cols = 4, rows = Math.ceil(arquivos.length / cols);
const tiles = await Promise.all(arquivos.map(async (f, i) => ({
  input: await sharp(path.join(pasta, f)).resize(w, h).toBuffer(),
  left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8) })));
await sharp({ create: { width: cols * (w + 8), height: rows * (h + 8), channels: 3, background: '#222' } })
  .composite(tiles).jpeg({ quality: 80 }).toFile(saida);
console.log(arquivos.join(' | '));
