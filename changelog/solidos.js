const viewer = document.getElementById("viewer");
function picture(card, v) {
  if (!v.image) return;
  const b = make("button", "shot"), img = make("img");
  b.type = "button";
  img.src = v.image; img.alt = v.caption || "Version " + v.v; img.loading = v.v === current ? "eager" : "lazy"; img.draggable = false;
  b.append(img);
  b.addEventListener("click", () => {
    viewer.querySelector("img").src = v.image;
    viewer.querySelector("p").textContent = `Version ${v.v}: ${img.alt}`;
    viewer.showModal();
  });
  card.append(b);
}
viewer.addEventListener("click", () => viewer.close());

const log = document.getElementById("log");
const current = VERSIONS[0].v;

for (const v of VERSIONS) {          // newest on top
  const card = make("article", v.v === current ? "current" : "");
  const head = make("div", "head"), body = make("div", v.image ? "body" : "body plain"), text = make("div");
  head.append(ink(make("h2"), "Version " + v.v, 2.6), make("span", "name", v.title || ""), make("span", "tag", v.v === current ? "CURRENT" : ""));
  picture(body, v);
  list(text, "New", v.new, "major");
  list(text, "Changes", v.changes);
  list(text, "Fixes", v.fixes);
  body.append(text);
  card.append(head, body);
  log.append(card);
}

ink(document.querySelector("h1"), "COLLAPSE MACHINE", innerWidth < 600 ? 3 : 7);
document.getElementById("system").textContent = `SolidOS ${current}`;
