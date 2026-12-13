# Lantern Labyrinth

An original, offline maze game for a desktop browser. Light the three
lanterns hidden in a fogged labyrinth — the map fills in gold as you
explore — then escape through the portal. Every run is timed and
step-counted.

## Play

Open `game/index.html` in Chrome (or any desktop browser). No network,
no build step, no external assets.

- Move: `W A S D` / arrow keys, or click a lit corridor to walk there
- Three maze sizes: Courtyard 15×15, Garden 21×21, Deep Maze 27×27
- Fog of war with a side map that fills as you go; breadcrumb trail
- The EXIT portal opens only when all three lanterns burn
- Hint thread, optional sound, per-size best time in localStorage

## Entry program

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory (`MAKEFUN_OUTPUT_DIR` or `./out`)
and writes `dossier.json`:

```bash
node main.ts
```

## License

MIT — see `LICENSE`.
