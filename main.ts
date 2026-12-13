// Lantern Labyrinth entry program (Node 22, standard library only).
// Copies the offline game and its screenshots to the output directory and
// writes a dossier describing the entry. No network access.
import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

function copyDir(from: string, to: string): string[] {
  if (!existsSync(from)) return [];
  mkdirSync(to, { recursive: true });
  const copied: string[] = [];
  for (const name of readdirSync(from).sort()) {
    if (name.startsWith('.')) continue;
    copyFileSync(join(from, name), join(to, name));
    copied.push(name);
  }
  return copied;
}

const game = copyDir(join(here, 'game'), join(out, 'game'));
const screenshots = copyDir(join(here, 'screenshots'), join(out, 'screenshots'));
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'dossier.json'), JSON.stringify({
  name: 'Lantern Labyrinth',
  summary: 'An offline browser maze game: light three lanterns hidden in a fogged labyrinth, watch the map fill in gold as you explore, then escape through the portal. Timed, step-counted, three maze sizes, keyboard and click-to-walk controls, hint thread, best times saved locally.',
  how_to_play: 'Open game/index.html in a desktop browser. Move with WASD or arrow keys, or click a lit corridor to walk there. Light all three lanterns to open the EXIT portal.',
  features: [
    'Procedurally generated mazes (15x15, 21x21, 27x27) with loop passages',
    'Fog of war: unexplored halls are dark; the side map fills in as you go',
    'Three lanterns gate the exit portal; breadcrumb trail marks your route',
    'Run timer, step counter, explored percentage, per-size best time',
    'Click-to-walk pathfinding, optional hint thread, optional WebAudio chimes',
    'Fully offline static files, no network requests, no external assets',
  ],
  files: { game, screenshots },
}, null, 2) + '\n');
console.log(`lantern-labyrinth: wrote ${game.length} game file(s), ${screenshots.length} screenshot(s) to ${out}`);
