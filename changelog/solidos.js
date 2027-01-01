const viewer = document.getElementById("viewer");
const label = (v) => v.v ? "Version " + v.v : v.name;
function picture(card, v) {
  if (!v.image) return;
  const b = make("button", "shot"), img = make("img");
  b.type = "button";
  img.src = v.image; img.alt = v.caption || label(v); img.loading = v.v === current ? "eager" : "lazy"; img.draggable = false;
  b.append(img);
  b.addEventListener("click", () => {
    viewer.querySelector("img").src = v.image;
    viewer.querySelector("p").textContent = `${label(v)}: ${img.alt}`;
    viewer.showModal();
  });
  card.append(b);
}
viewer.addEventListener("click", () => viewer.close());

const log = document.getElementById("log");
const current = VERSIONS[0].v;
let year;

// EARLIER: the Unity builds before the numbered versions, named by year instead
for (const v of VERSIONS.concat(EARLIER)) {          // newest on top
  if (v.year !== year) { year = v.year; log.append(make("p", "year", year)); }   // a divider where the year changes
  const card = make("article", v.v === current ? "current" : "");
  const head = make("div", "head"), body = make("div", v.image ? "body" : "body plain"), text = make("div");
  head.append(ink(make("h2"), label(v), 2.6), make("span", "name", v.title || ""), make("span", "tag", v.v === current ? "CURRENT" : ""));
  picture(body, v);
  list(text, "New", v.new, "major");
  list(text, "Changes", v.changes);
  list(text, "Fixes", v.fixes);
  if (v.note) text.append(make("p", "note", v.note));
  if (v.link) { const a = make("a", "source", v.link.text); a.href = v.link.href; text.append(a); }
  if (v.note) text.append(make("p", "note", v.note));
  if (v.link) { const a = make("a", "source", v.link.text); a.href = v.link.href; text.append(a); }
  body.append(text);
  card.append(head, body);
  log.append(card);
}

ink(document.querySelector("h1"), "COLLAPSE MACHINE", innerWidth < 600 ? 3 : 7);
document.getElementById("system").textContent = `SolidOS ${current}`;
