// the big features planned, on a card down the same line as the changelog
const log = document.getElementById("log");
for (const r of ROADMAP) {
  const card = make("article", "planned"), head = make("div", "head"), body = make("div", "body plain"), ul = make("ul");
  head.append(ink(make("h2"), r.title, 2.6), make("span", "name", r.lead), make("span", "tag", "PLANNED"));
  ul.append(...r.plans.map((t) => make("li", "", t)));
  body.append(ul);
  card.append(head, body);
  log.append(card);
}
ink(document.querySelector("h1"), "COLLAPSE MACHINE", innerWidth < 600 ? 3 : 7);
document.getElementById("system").textContent = `SolidOS ${VERSIONS[0].v}`;
