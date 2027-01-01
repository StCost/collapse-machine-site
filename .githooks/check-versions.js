// Fails unless each version in changelog/versions.js is the one before it plus one (1.9, 2.0, 2.1).
// Also fails on an entry without a picture.
// Rules: D:\handoffs\rules\CHANGELOG_STYLE.md. Reads the file text from stdin.
const src = require("fs").readFileSync(0, "utf8");
const [versions, earlier] = new Function(src + "; return [VERSIONS, typeof EARLIER === 'undefined' ? [] : EARLIER];")();
const all = versions.map((e) => e.v);
const list = all[all.length - 1].endsWith("and earlier") ? all.slice(0, -1) : all;
const bad = [];
list.forEach((v, i) => {
  if (!/^\d+\.\d$/.test(v)) return bad.push(`${v}: not of the form N.N (no third number)`);
  const prev = list[i + 1];
  if (prev && Math.round(v * 10) !== Math.round(prev * 10) + 1) bad.push(`${v} after ${prev}: must go up by exactly one`);
});
// every entry has a picture, and the file is there. noPicture: no real screenshot exists, and a made-up one is worse
for (const e of versions.concat(earlier)) {
  if (!e.year) bad.push(`${e.v || e.name}: no year`);
  if (e.noPicture) continue;
  if (!e.image || !require("fs").existsSync(require("path").join(__dirname, "..", "changelog", e.image))) bad.push(`${e.v || e.name}: no picture`);
}
if (bad.length) { console.error("changelog versions:\n  " + bad.join("\n  ")); process.exit(1); }
