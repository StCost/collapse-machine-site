// The game's own lettering (Hud.cs): a grid 4 wide and 6 high, each run of digit pairs is one stroke.
const table = (all) => Object.fromEntries(all.split("|").map((one) => [one[0], one.slice(2).split(" ")]));
const LETTERS = table("A 0602204246 0444|B 003041423303 334445360600|C 4130100105163645|D 00304145360600|E 40000646 0333|F 400006 0333|G 41301001051636454323|H 0006 4046 0343|I 2026|J 4045361605|" +
  "K 0006 400346|L 000646|M 0600234046|N 06004640|O 103041453616050110|P 06003041423303|Q 103041453616050110 2446|R 06003041423303 2346|S 413010010213334445361605|T 0040 2026|" +
  "U 000516364540|V 002640|W 0016233640|X 0046 4006|Y 002340 2326|Z 00400646|0 103041453616050110 1432|1 112026|2 01103041420646|3 0110304142334445361605 1333|" +
  "4 300444 3036|5 400003334445361605|6 4130100105163645443303|7 004016|8 103041423313020110 1304051636454433|9 0516364541301001021343|. 2526|, 2517|: 2122 2425|- 1333|/ 0640|% 0640 0111 3545|! 2023 2526|+ 1333 2224|> 113315|_ 0646|[ 20101626|] 20303626|= 1232 1434|? 01103041422324 2626");
// not on the visor, needed here
Object.assign(LETTERS, table("' 2022|( 30212536|) 10212516|; 2122 2417|& 4613112022143516355443|< 311335"));
const SMALL = table("o 123243453616050312|l 202536|i 2226 2020|d 4046 4332120305163645");   // only for the name of the system

function word(w) {
  const small = w.startsWith("SolidOS");
  let d = "";
  [...w].forEach((c, i) => {
    for (const run of (small && i < 7 && SMALL[c]) || LETTERS[c.toUpperCase()] || []) {
      for (let p = 0; p < run.length; p += 2) d += `${p ? "L" : "M"}${+run[p] + i * 6} ${run[p + 1]}`;
    }
  });
  const wide = w.length * 6 - 2;
  return `<svg viewBox="0 0 ${wide} 6" style="--w:${wide}"><path d="${d}"/></svg>`;
}

// a heading drawn with lamp threads; the plain text stays for readers and search
function ink(el, text, px) {
  el.innerHTML = `<span class="ink" aria-hidden="true" style="--px:${px}px">${text.split(" ").map(word).join("")}</span><span class="sr"></span>`;
  el.lastChild.textContent = text;
  return el;
}
const make = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || "", textContent: text || "" });

function list(card, title, items, cls) {
  if (!items?.length) return;
  const ul = make("ul");
  ul.append(...items.map((t) => make("li", "", t)));
  card.append(make("h3", cls, title), ul);
}
