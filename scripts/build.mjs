// Builds dist/genga-one-file.md, for assistants that take a single file, and dist/genga.zip.
//   node scripts/build.mjs          node scripts/build.mjs --check   (is the single file up to date?)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const base = "skills/genga/";
const read = (f) => readFileSync(base + f, "utf8").trim();
const parts = ["characters", "story", "prompt", "higgsfield", "review", "sound"];
const inside = (s) => s
  .replace(/\[([\w-]+)\.md\]\((?:references\/)?[\w-]+\.md\)/g, (_, n) => `the part "${n}" below`)
  .replace(/\[templates\/film\.md\]\(templates\/film\.md\)/g, 'the part "film" below');

const main = read("SKILL.md").replace(/^---\n[\s\S]*?\n---\n+/, "");
const out = [
  "<!-- Genga by Federico Vietti (effe.exe), CC BY 4.0, https://github.com/effe-exe/genga",
  "     The whole skill in one file. Give it to your assistant and write: use this to make my anime. -->",
  "",
  inside(main),
  ...parts.map((p) => `\n---\n\n<!-- part: ${p} -->\n\n${inside(read(`references/${p}.md`))}`),
  `\n---\n\n<!-- part: film -->\n\nThe project sheet, to keep and fill in:\n\n${read("templates/film.md")}`,
  "\n---\n\nThe script `check.mjs` is only in the full version. Without it, go through the same list by eye.\n",
].join("\n");

const file = "dist/genga-one-file.md";
if (process.argv.includes("--check")) {
  const same = existsSync(file) && readFileSync(file, "utf8") === out;
  console.log(same ? "single file up to date" : "single file is old: run node scripts/build.mjs");
  process.exit(same ? 0 : 1);
}
mkdirSync("dist", { recursive: true });
writeFileSync(file, out);
rmSync("dist/genga.zip", { force: true });
execFileSync("zip", ["-qrX", "../dist/genga.zip", "genga"], { cwd: "skills" });
console.log(`${file}: ${out.length} characters`);
