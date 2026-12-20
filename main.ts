// Kitchen Perfumery: an original inspired-by-Black-Opium recipe (not
// the proprietary formula) for one 30g bottle, at most 1000 characters,
// written to /output/entry.txt. Amounts are data, not prose, so the
// program can prove the bottle adds up before it writes anything.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type Note = { name: string; grams: number };
const layers: { label: string; notes: Note[] }[] = [
  { label: 'Top', notes: [
    { name: 'pink pepper oil', grams: 0.20 },
    { name: 'pear accord', grams: 0.50 },
  ] },
  { label: 'Heart', notes: [
    { name: 'coffee absolute', grams: 0.80 },
    { name: 'jasmine absolute', grams: 0.40 },
    { name: 'orange blossom absolute', grams: 0.40 },
  ] },
  { label: 'Base', notes: [
    { name: 'vanilla absolute', grams: 0.90 },
    { name: 'patchouli oil', grams: 0.35 },
    { name: 'cedarwood oil', grams: 0.45 },
  ] },
];
const carrier: Note = { name: "perfumer's alcohol", grams: 26.00 };

// Coffee and vanilla carry the blend (1.70g of the 4.00g of oils,
// about a 13% eau de parfum in the alcohol); the white flowers sit
// under them, pear and pink pepper only lift the opening, and the
// patchouli/cedar base is kept light so a beginner's bottle stays
// sweet rather than turning earthy.
const fmt = (n: Note): string => `${n.name} ${n.grams.toFixed(2)}g`;
for (const note of [...layers.flatMap((l) => l.notes), carrier]) {
  if (!(note.grams > 0)) throw new Error(`${note.name} must have a positive gram amount.`);
}
const total = layers.flatMap((l) => l.notes).reduce((s, n) => s + n.grams, carrier.grams);
if (Math.abs(total - 30) > 0.001) throw new Error(`Bottle totals ${total}g, not 30g.`);

const entry: string = [
  'Black Opium-inspired kitchen perfume — one 30g bottle (original blend, not the proprietary formula)',
  ...layers.map((l) => `${l.label}: ${l.notes.map(fmt).join(', ')}`),
  `Carrier: ${fmt(carrier)}`,
  'Method: weigh the oils into a clean glass bottle on a kitchen scale, add the alcohol, cap and shake 30 seconds. Rest in a dark, cool cupboard 14 days, shaking daily (maceration); test on paper, then cure 7 more days if the coffee smells harsh.',
  'Safety: patch-test one drop on your inner elbow and wait 24 hours; do not use it if skin itches or reddens. Keep away from eyes and flames.',
].join('\n');

const cap = 1000;
for (const cue of ['coffee', 'vanilla', 'jasmine', 'orange blossom', 'pear', 'pink pepper', 'patchouli', 'cedar', 'patch-test', '26.00g']) {
  if (!entry.includes(cue)) throw new Error(`Recipe is missing the ${cue} note.`);
}
if (entry.length > cap) throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
