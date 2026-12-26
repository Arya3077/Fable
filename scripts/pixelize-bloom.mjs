// Usage: node scripts/pixelize-bloom.mjs <name>   (reads public/assets/<name>.svg)
// Splits each color path into unit pixel cells and picks a few to twinkle.
import fs from "node:fs";

const name = process.argv[2];
const mode = process.argv[3]; // "fast" = small blooms, "hero" = dense + dimming pixels
const fast = mode === "fast";
const hero = mode === "hero";
const svg = fs.readFileSync(`public/assets/${name}.svg`, "utf8");
const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);

const layers = [];
let cw = Infinity, ch = Infinity;
const rects = [];
for (const m of svg.matchAll(/<path[^>]* d="([^"]+)"[^>]* fill="(#[0-9A-Fa-f]+)"/g)) {
  const subs = m[1].split("Z").map((s) => s.trim()).filter(Boolean);
  const list = [];
  for (const s of subs) {
    // proper command parse: M/L take x y, H takes x, V takes y
    const xs = [], ys = [];
    let cx = 0, cy = 0;
    for (const [, cmd, args] of s.matchAll(/([MLHV])([^MLHV]*)/g)) {
      const a = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
      if (cmd === "M" || cmd === "L") { cx = a[0]; cy = a[1]; }
      else if (cmd === "H") cx = a[0];
      else if (cmd === "V") cy = a[0];
      xs.push(cx); ys.push(cy);
    }
    const x = Math.min(...xs), y = Math.min(...ys);
    const rw = Math.max(...xs) - x, rh = Math.max(...ys) - y;
    if (rw > 0.01 && rh > 0.01) {
      cw = Math.min(cw, rw);
      ch = Math.min(ch, rh);
      list.push([x, y, rw, rh]);
    }
  }
  rects.push({ fill: m[2], list });
}

// seeded PRNG so output (and SSR) is deterministic
let seed = 1234567;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);

const round = (v) => Math.round(v * 1000) / 1000;
// when the source paints the same cell twice, the later (top) paint wins
const owner = new Map();
for (const { fill, list } of rects) {
  for (const [x, y, rw, rh] of list) {
    const cols = Math.max(1, Math.round(rw / cw));
    const rows = Math.max(1, Math.round(rh / ch));
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) owner.set(`${round(x + c * cw)},${round(y + r * ch)}`, fill);
  }
}
// merge paths that share a fill into one layer
const merged = new Map();
for (const r of rects) merged.set(r.fill, [...(merged.get(r.fill) ?? []), ...r.list]);
rects.length = 0;
for (const [fill, list] of merged) rects.push({ fill, list });
// hero flower: the whole center (core + dark shading ring) stays perfectly still
const HERO_STILL = { center: [360, 204], rx: 109, ry: 91 };
const out = { w, h, cw: round(cw), ch: round(ch), layers: [], twinkles: [] };
for (const { fill, list } of rects) {
  const cells = [];
  const seen = new Set();
  for (const [x, y, rw, rh] of list) {
    const cols = Math.max(1, Math.round(rw / cw));
    const rows = Math.max(1, Math.round(rh / ch));
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const cx = round(x + c * cw), cy = round(y + r * ch);
        const k = `${cx},${cy}`;
        if (owner.get(k) === fill && !seen.has(k)) {
          seen.add(k);
          cells.push([cx, cy]);
        }
      }
  }
  const inside = cells.filter(([x, y]) => x < w && y < h && x + cw > 0 && y + ch > 0);
  cells.length = 0;
  cells.push(...inside);
  out.layers.push({ fill, cells });
  for (const [x, y] of cells) {
    if (rnd() < (hero ? 0.16 : 0.12)) {
      const t =
        hero
          ? [x, y, round(rnd() * 3.75), round(1.625 + rnd() * 1.875), rnd() < 0.35 ? 1 : 0]
          : fast
          ? [x, y, round(rnd() * 2), round(1.6 + rnd() * 1.2)]
          : [x, y, round(rnd() * 5), round(3 + rnd() * 2)];
      const dx = (x + cw / 2 - HERO_STILL.center[0]) / HERO_STILL.rx;
      const dy = (y + ch / 2 - HERO_STILL.center[1]) / HERO_STILL.ry;
      const inRing = hero && dx * dx + dy * dy <= 1;
      if (!inRing) out.twinkles.push(t); // x,y,delay,duration[,tone]
    }
  }
}
fs.writeFileSync(`src/data/pixel-blooms/${name}.json`, JSON.stringify(out));
console.log(name, "cell", out.cw, out.ch, "pixels", out.layers.reduce((a, l) => a + l.cells.length, 0), "twinkles", out.twinkles.length);
