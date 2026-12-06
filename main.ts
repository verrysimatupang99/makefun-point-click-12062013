import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function refreshCopy(name: 'game' | 'screenshots'): void {
  const target = join(outputDir, name);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(root, name), target, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
refreshCopy('game');
refreshCopy('screenshots');
writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
console.log(`Kost No. 13 handed in to ${outputDir}`);
