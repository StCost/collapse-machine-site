// Fails unless each version in changelog/versions.js is the one before it plus one (1.9, 2.0, 2.1).
// Rules: D:\handoffs\rules\CHANGELOG_STYLE.md. Reads the file text from stdin.
const src = require("fs").readFileSync(0, "utf8");
const all = new Function(src + "; return VERSIONS;")().map((e) => e.v);
const list = all[all.length - 1].endsWith("and earlier") ? all.slice(0, -1) : all;
const bad = [];
list.forEach((v, i) => {
  if (!/^\d+\.\d$/.test(v)) return bad.push(`${v}: not of the form N.N (no third number)`);
  const prev = list[i + 1];
  if (prev && Math.round(v * 10) !== Math.round(prev * 10) + 1) bad.push(`${v} after ${prev}: must go up by exactly one`);
});
if (bad.length) { console.error("changelog versions:\n  " + bad.join("\n  ")); process.exit(1); }
