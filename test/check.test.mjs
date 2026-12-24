import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const dir = mkdtempSync(join(tmpdir(), "genga-"));
const run = (text, ...args) => {
  const f = join(dir, "p.txt");
  writeFileSync(f, text);
  const r = spawnSync("node", ["skills/genga/scripts/check.mjs", f, ...args], { encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
};
const good = `@image1 is Ada. @image2 is the harbour.
SHOTS
1 (0-1.5s) Close: Ada ties the rope.
2 (1.5-4s) Wide: the boat pulls away. Silence.
3 (4-6s) Low: she jumps.`;
const six = ["--seconds", "6", "--images", "2"];

test("a good prompt passes", () => assert.equal(run(good, ...six).code, 0));
test("other ways of writing times", () => {
  assert.equal(run("0-2s. Low angle, she waits in silence.\n2-6 s. She runs.", "--seconds", "6").code, 0);
  assert.equal(run("Shot 1, 0-2s: silence.\nShot 2, 2-6s: she runs.", "--seconds", "6").code, 0);
  assert.equal(run("- 0s – 2s: silence.\n- 2s – 6s: she runs.", "--seconds", "6").code, 0);
});
test("hole and overlap", () => {
  assert.match(run(good.replace("1.5-4s", "2-4s"), ...six).out, /Hole between shot 1/);
  assert.match(run(good.replace("1.5-4s", "1-4s"), ...six).out, /Overlap between shot 1/);
});
test("wrong length", () => assert.match(run(good, "--seconds", "10", "--images", "2").out, /end at 6, the clip lasts 10/));
test("pictures", () => {
  assert.match(run(good, "--seconds", "6", "--images", "3").out, /Picture 3 is attached but never named/);
  assert.match(run(good, "--seconds", "6", "--images", "1").out, /names picture 2, but 1/);
  assert.match(run(good + "\n<<<image_1>>>", ...six).out, /Two ways/);
});
test("empty brackets", () => assert.match(run(good + "\n[MARK]", ...six).out, /Still to fill in: \[MARK\]/));
test("too long", () => assert.match(run(good + "x".repeat(5000), ...six).out, /over 5000/));
test("no shots", () => assert.match(run("A fight.", ...six).out, /No timed shots/));
test("borrowed style", () => assert.equal(run(good + "\nIn the style of someone.", ...six).code, 1));
test("bad call explains itself", () => assert.equal(run(good).code, 2));
test("price at given rates", () => assert.match(run(good, ...six, "--draft", "1", "--final", "2.5").out, /draft 6 credits, final 15/));
test("links inside the skill exist", () => {
  const s = readFileSync("skills/genga/SKILL.md", "utf8");
  for (const [, p] of s.matchAll(/\]\(((?:references|templates)\/[^)]+)\)/g)) readFileSync("skills/genga/" + p);
});
test("the single file is up to date", () => assert.equal(spawnSync("node", ["scripts/build.mjs", "--check"]).status, 0));
