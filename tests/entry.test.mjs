import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = "Black Opium-inspired kitchen perfume — one 30g bottle (original blend, not the proprietary formula)\nTop: pink pepper oil 0.20g, pear accord 0.50g\nHeart: coffee absolute 0.80g, jasmine absolute 0.40g, orange blossom absolute 0.40g\nBase: vanilla absolute 0.90g, patchouli oil 0.35g, cedarwood oil 0.45g\nCarrier: perfumer's alcohol 26.00g\nMethod: weigh the oils into a clean glass bottle on a kitchen scale, add the alcohol, cap and shake 30 seconds. Rest in a dark, cool cupboard 14 days, shaking daily (maceration); test on paper, then cure 7 more days if the coffee smells harsh.\nSafety: patch-test one drop on your inner elbow and wait 24 hours; do not use it if skin itches or reddens. Keep away from eyes and flames.";
test('writes the exact entry within 1000 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 1000, `${expected.length} chars`);
  for (const cue of ['coffee', 'vanilla', 'jasmine', 'orange blossom', 'pear', 'pink pepper', 'patchouli', 'cedar', 'patch-test', 'maceration', '26.00g']) assert.ok(expected.includes(cue), cue);
  const grams = [...expected.matchAll(/(\d+\.\d\d)g/g)].map((m) => Number(m[1]));
  assert.ok(Math.abs(grams.reduce((a, b) => a + b, 0) - 30) < 0.001);
});
