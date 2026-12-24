#!/usr/bin/env node
// Checks a video prompt before you pay for it.
//   node check.mjs prompt.txt --seconds 30 --images 4 [--max 5000] [--draft 1 --final 2.5]
// --draft and --final are credits per second: pass today's, or leave them out.
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? fallback : Number(args[i + 1]);
};
const file = args[0];
const seconds = opt("seconds"), images = opt("images", 0), max = opt("max", 5000);
if (!file || file.startsWith("--") || !(seconds > 0) || !(images >= 0) || !(max > 0)) {
  console.error("Use: node check.mjs prompt.txt --seconds 30 --images 4");
  process.exit(2);
}

const text = readFileSync(file, "utf8").trim();
const errors = [], notes = [];
const near = (a, b) => Math.abs(a - b) < 0.051;

if (text.length > max) errors.push(`${text.length} characters, over ${max}. Shorten the descriptions before the shots.`);

// A shot is a line that starts "3 (4.8-7s)", "4.8-7s." or "Shot 3, 4.8-7s:"
const shots = [];
for (const line of text.split("\n")) {
  const m = line.match(/^\s*(?:[-*]\s*)?(?:shot\s*)?(?:\d+\s*[.,:)]?\s+)?[([]?\s*(\d+(?:\.\d+)?)\s*(?:s|sec)?\s*[-–—]\s*(\d+(?:\.\d+)?)\s*(?:s|sec|seconds)\b/i);
  if (m) shots.push({ from: +m[1], to: +m[2], line: line.trim() });
}
if (!shots.length) errors.push('No timed shots found. Start each one like "1 (0-1.5s)".');
else {
  if (!near(shots[0].from, 0)) errors.push(`The first shot starts at ${shots[0].from}, not 0.`);
  shots.forEach((s, i) => {
    if (s.to <= s.from) errors.push(`Shot ${i + 1} ends (${s.to}) before it starts (${s.from}).`);
    else if (s.to - s.from < 0.95) notes.push(`Shot ${i + 1} lasts ${(s.to - s.from).toFixed(1)}s: probably too short to read.`);
    const next = shots[i + 1];
    if (next && !near(s.to, next.from)) errors.push(`${next.from > s.to ? "Hole" : "Overlap"} between shot ${i + 1} (ends ${s.to}) and shot ${i + 2} (starts ${next.from}).`);
  });
  const end = shots.at(-1).to;
  if (!near(end, seconds)) errors.push(`The shots end at ${end}, the clip lasts ${seconds}.`);
}

const site = [...text.matchAll(/@image\s?(\d+)/gi)].map((m) => +m[1]);
const connector = [...text.matchAll(/<<<image_(\d+)>>>/g)].map((m) => +m[1]);
if (site.length && connector.length) errors.push("Two ways of naming pictures: use @image1 on the site or <<<image_1>>> in the connector.");
const named = new Set([...site, ...connector]);
for (let i = 1; i <= images; i++) if (!named.has(i)) errors.push(`Picture ${i} is attached but never named.`);
for (const n of [...named].sort((a, b) => a - b)) if (n > images || n < 1) errors.push(`The prompt names picture ${n}, but ${images} are attached.`);

const empty = text.match(/\[[A-Z][^\]\n]*\]/g);
if (empty) errors.push(`Still to fill in: ${[...new Set(empty)].join(", ")}`);
if (/in the style of|inspired by/i.test(text)) errors.push('"In the style of" or "inspired by": describe the line, the colours and the movement instead.');
if (/\bred blood\b|\bgore\b|\bdismember|\bsevered\b(?! parts)/i.test(text)) notes.push("Red blood or gore can stop the job. Flat black ink splashes went into our prompt instead.");
if (!/silence|silent/i.test(text)) notes.push("No silence anywhere. One second before the biggest hit helps a lot.");

const average = shots.length ? (seconds / shots.length).toFixed(1) : "?";
console.log(`${text.length} characters, ${shots.length} shots, one every ${average}s, ${images} pictures`);
const draft = opt("draft"), final = opt("final");
if (draft > 0 && final > 0) console.log(`At the rates you gave: draft ${draft * seconds} credits, final ${final * seconds}. Ask Higgsfield for the real quote.`);
for (const n of notes) console.log(`note: ${n}`);
for (const e of errors) console.log(`fix:  ${e}`);
console.log(errors.length ? `${errors.length} to fix before you pay` : "ok");
process.exit(errors.length ? 1 : 0);
