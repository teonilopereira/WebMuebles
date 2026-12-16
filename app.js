// Morada: catálogo, living interactivo y lista de consulta.
// Para cambiar productos, editá PRODUCTOS. Los precios son de ejemplo.
// Si tenés fotos propias, guardalas en /img y poné su ruta en "foto" (por ejemplo foto: "img/sofa.jpg"):
// la ficha usa la foto en lugar de la ilustración.

const PRODUCTOS = [
  { id: "sofa-lagos", nombre: "Sofá Lagos", tipo: "mueble", ambiente: "living", arte: "sofa", spec: "3 cuerpos, tela antimanchas, 220 cm", precio: 1290000, colores: ["#B9A890", "#5B1F2B", "#4F6B4A"], tag: "Más vendido" },
  { id: "butaca-delta", nombre: "Butaca Delta", tipo: "mueble", ambiente: "living", arte: "butaca", spec: "Terciopelo y patas de paraíso", precio: 459000, colores: ["#5B1F2B", "#B9A890"] },
  { id: "lampara-arco", nombre: "Lámpara Arco", tipo: "mueble", ambiente: "living", arte: "lampara", spec: "Pantalla de lino, luz cálida", precio: 189000 },
  { id: "mesa-ratona-isla", nombre: "Mesa ratona Isla", tipo: "mueble", ambiente: "living", arte: "ratona", spec: "Roble macizo, 100 cm de diámetro", precio: 312000, colores: ["#C89B6D", "#4A301E"] },
  { id: "smart-tv-55", nombre: "Smart TV 55\" 4K", tipo: "electro", ambiente: "living", arte: "tv", spec: "Google TV, HDR10, Dolby Audio", precio: 1150000, tag: "Envío gratis" },
  { id: "mesa-parana", nombre: "Mesa Paraná", tipo: "mueble", ambiente: "comedor", arte: "mesa", spec: "Madera maciza, 6 personas", precio: 890000, colores: ["#C89B6D", "#4A301E"] },
  { id: "silla-norte", nombre: "Silla Norte (x2)", tipo: "mueble", ambiente: "comedor", arte: "silla", spec: "Asiento tapizado, patas de haya", precio: 248000, colores: ["#5B1F2B", "#B9A890", "#1C1B19"] },
  { id: "cama-bahia", nombre: "Cama Bahía Queen", tipo: "mueble", ambiente: "dormitorio", arte: "cama", spec: "Sommier pocket y respaldo tapizado", precio: 1480000, colores: ["#B9A890", "#5B1F2B"], tag: "Nuevo" },
  { id: "placard-costa", nombre: "Placard Costa", tipo: "mueble", ambiente: "dormitorio", arte: "placard", spec: "3 puertas, cajonera interna", precio: 720000, colores: ["#C89B6D", "#F1EDE7"] },
  { id: "heladera-no-frost", nombre: "Heladera No Frost 390 L", tipo: "electro", ambiente: "cocina", arte: "heladera", spec: "Inverter, eficiencia A, acero", precio: 1690000, tag: "Envío gratis" },
  { id: "cocina-4", nombre: "Cocina a gas 4 hornallas", tipo: "electro", ambiente: "cocina", arte: "cocina", spec: "Horno con grill, encendido eléctrico", precio: 780000 },
  { id: "microondas-25", nombre: "Microondas 25 L", tipo: "electro", ambiente: "cocina", arte: "microondas", spec: "Grill y 10 niveles de potencia", precio: 265000 },
  { id: "lavarropas-8", nombre: "Lavarropas 8 kg", tipo: "electro", ambiente: "lavadero", arte: "lavarropas", spec: "Carga frontal, 1200 rpm, inverter", precio: 1190000, tag: "Nuevo" },
  { id: "aire-3000", nombre: "Aire split 3000 fg", tipo: "electro", ambiente: "clima", arte: "aire", spec: "Frío y calor, inverter, instalado", precio: 1350000 },
];

const AMBIENTES = [
  { id: "living", nombre: "Living", arte: "sofa" },
  { id: "cocina", nombre: "Cocina", arte: "heladera" },
  { id: "comedor", nombre: "Comedor", arte: "mesa" },
  { id: "dormitorio", nombre: "Dormitorio", arte: "cama" },
  { id: "lavadero", nombre: "Lavadero", arte: "lavarropas" },
  { id: "clima", nombre: "Climatización", arte: "aire" },
];
const CUOTAS = 12;

const fmt = (n) => "$\u00a0" + n.toLocaleString("es-AR");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Ilustraciones de estudio. Usan los degradés definidos al principio de index.html.
const piso = (cx, rx) => `<ellipse cx="${cx}" cy="176" rx="${rx}" ry="9" fill="#2A1C10" opacity=".22" filter="url(#blur-sombra)"/>`;
const ARTE = {
  sofa: `${piso(100, 88)}<rect x="14" y="108" width="172" height="52" rx="12" fill="url(#g-tela-osc)"/><rect x="26" y="66" width="148" height="56" rx="16" fill="url(#g-tela)"/><rect x="32" y="72" width="68" height="46" rx="13" fill="url(#g-almohadon)"/><rect x="100" y="72" width="68" height="46" rx="13" fill="url(#g-almohadon)"/><rect x="26" y="116" width="74" height="22" rx="9" fill="url(#g-almohadon)"/><rect x="100" y="116" width="74" height="22" rx="9" fill="url(#g-almohadon)"/><rect x="8" y="96" width="26" height="64" rx="11" fill="url(#g-tela)"/><rect x="166" y="96" width="26" height="64" rx="11" fill="url(#g-tela)"/><path d="M20 160l-2 12M180 160l2 12" stroke="#2A2622" stroke-width="4" stroke-linecap="round"/>`,
  butaca: `${piso(100, 60)}<rect x="44" y="112" width="112" height="44" rx="14" fill="url(#g-terciopelo)"/><path d="M48 116c0-56 26-86 52-86s52 30 52 86z" fill="url(#g-terciopelo-luz)"/><rect x="54" y="112" width="92" height="26" rx="11" fill="url(#g-terciopelo-luz)"/><path d="M56 156l-6 18M144 156l6 18" stroke="#4A301E" stroke-width="5" stroke-linecap="round"/>`,
  lampara: `<circle cx="100" cy="58" r="60" fill="url(#g-luz)"/>${piso(100, 34)}<path d="M100 62v108" stroke="#2A2622" stroke-width="4"/><ellipse cx="100" cy="172" rx="22" ry="5" fill="#2A2622"/><path d="M70 64h60l-13-44H83z" fill="url(#g-lino)"/>`,
  ratona: `${piso(100, 80)}<path d="M38 118v46M162 118v46M100 124v48" stroke="#4A301E" stroke-width="6" stroke-linecap="round"/><ellipse cx="100" cy="112" rx="84" ry="18" fill="url(#g-nogal)"/><ellipse cx="100" cy="106" rx="84" ry="18" fill="url(#g-roble)"/><rect x="72" y="88" width="34" height="10" rx="2" fill="#F4EFE7"/><ellipse cx="128" cy="98" rx="12" ry="4" fill="#5B1F2B"/>`,
  tv: `${piso(100, 70)}<rect x="12" y="38" width="176" height="104" rx="4" fill="url(#g-negro)"/><rect x="16" y="42" width="168" height="96" rx="2" fill="url(#g-pantalla)"/><path d="M16 42l90 0-50 96H16z" fill="#FFFFFF" opacity=".06"/><path d="M66 142l-10 30M134 142l10 30" stroke="#2A2622" stroke-width="5" stroke-linecap="round"/>`,
  mesa: `${piso(100, 92)}<path d="M28 96v76M172 96v76" stroke="#4A301E" stroke-width="7" stroke-linecap="round"/><path d="M48 96l-8 70M152 96l8 70" stroke="#6E4A2F" stroke-width="6" stroke-linecap="round"/><rect x="10" y="84" width="180" height="14" rx="3" fill="url(#g-roble)"/>`,
  silla: `${piso(100, 46)}<path d="M66 28v94M134 28v94" stroke="url(#g-roble)" stroke-width="7" stroke-linecap="round"/><rect x="62" y="30" width="76" height="22" rx="8" fill="url(#g-roble)"/><rect x="58" y="110" width="84" height="22" rx="9" fill="url(#g-terciopelo-luz)"/><path d="M66 132l-6 40M134 132l6 40" stroke="#6E4A2F" stroke-width="6" stroke-linecap="round"/>`,
  cama: `${piso(100, 94)}<rect x="8" y="58" width="40" height="114" rx="10" fill="url(#g-tela)"/><rect x="40" y="110" width="152" height="40" rx="6" fill="url(#g-tela-osc)"/><rect x="40" y="96" width="152" height="24" rx="8" fill="url(#g-sabana)"/><path d="M90 98h102v26H90z" fill="#5B1F2B" opacity=".9"/><rect x="50" y="82" width="44" height="22" rx="10" fill="url(#g-lino)"/><path d="M190 150v20M48 150v20" stroke="#2A2622" stroke-width="4"/>`,
  placard: `${piso(100, 74)}<rect x="30" y="16" width="140" height="156" rx="4" fill="url(#g-roble)"/><path d="M76.7 16v156M123.3 16v156" stroke="#7E5636" stroke-width="2"/><path d="M70 82v26M83 82v26M117 82v26" stroke="#2A2622" stroke-width="3" stroke-linecap="round"/><rect x="30" y="16" width="140" height="156" rx="4" fill="#FFFFFF" opacity=".05"/>`,
  heladera: `${piso(100, 46)}<rect x="60" y="10" width="80" height="162" rx="8" fill="url(#g-acero)"/><path d="M60 62h80" stroke="#8F9599" stroke-width="2"/><rect x="66" y="22" width="4" height="30" rx="2" fill="#5C6367"/><rect x="66" y="74" width="4" height="56" rx="2" fill="#5C6367"/><rect x="112" y="76" width="20" height="26" rx="3" fill="#1E2429"/><rect x="115" y="80" width="14" height="4" rx="1" fill="#8FD3FF" opacity=".7"/>`,
  cocina: `${piso(100, 56)}<rect x="46" y="54" width="108" height="118" rx="5" fill="url(#g-blanco)"/><rect x="42" y="44" width="116" height="12" rx="3" fill="url(#g-negro)"/><g fill="#2A2622"><circle cx="62" cy="64" r="4"/><circle cx="80" cy="64" r="4"/><circle cx="120" cy="64" r="4"/><circle cx="138" cy="64" r="4"/></g><rect x="58" y="84" width="84" height="66" rx="5" fill="url(#g-vidrio)"/><path d="M64 78h72" stroke="#8F9599" stroke-width="3" stroke-linecap="round"/>`,
  microondas: `${piso(100, 76)}<rect x="22" y="62" width="156" height="104" rx="9" fill="url(#g-negro)"/><rect x="32" y="74" width="102" height="80" rx="5" fill="url(#g-vidrio)"/><rect x="142" y="78" width="26" height="12" rx="2" fill="#0C0F13"/><text x="155" y="87.5" font-size="8" fill="#8FD3FF" text-anchor="middle" font-family="Archivo, sans-serif">12:00</text><g fill="#6B7075"><circle cx="155" cy="108" r="6"/><circle cx="155" cy="132" r="6"/></g>`,
  lavarropas: `${piso(100, 54)}<rect x="48" y="16" width="104" height="156" rx="8" fill="url(#g-blanco)"/><path d="M48 44h104" stroke="#C9CBCC" stroke-width="2"/><rect x="58" y="24" width="38" height="12" rx="3" fill="#1E2429"/><circle cx="132" cy="30" r="7" fill="#C9CBCC"/><circle cx="100" cy="104" r="42" fill="url(#g-acero)"/><circle cx="100" cy="104" r="33" fill="url(#g-vidrio)"/><path d="M80 90a26 26 0 0 1 22-14" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  aire: `<rect x="10" y="40" width="180" height="62" rx="14" fill="url(#g-blanco)"/><path d="M22 88h156" stroke="#C9CBCC" stroke-width="3"/><circle cx="170" cy="58" r="3" fill="#8FD3FF"/><g fill="none" stroke="#8FB7C9" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M60 112c-6 12 6 18 0 30"/><path d="M100 112c-6 12 6 18 0 30"/><path d="M140 112c-6 12 6 18 0 30"/></g>`,
};
const arte = (k, vb = "0 0 200 200") => `<svg viewBox="${vb}" aria-hidden="true">${ARTE[k] || ""}</svg>`;
const visual = (p) => p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy">` : arte(p.arte);
const nombreAmbiente = (id) => (AMBIENTES.find((a) => a.id === id) || {}).nombre || id;

// Estado
const estado = { tipo: "todo", ambiente: "todos", orden: "destacados", lista: cargarLista() };
function cargarLista() {
  try { return (JSON.parse(localStorage.getItem("morada-lista")) || []).filter((id) => PRODUCTOS.some((p) => p.id === id)); } catch { return []; }
}
function guardarLista() {
  try { localStorage.setItem("morada-lista", JSON.stringify(estado.lista)); } catch { /* sin almacenamiento */ }
}

// Ambientes
const bento = document.querySelector(".bento");
bento.innerHTML = AMBIENTES.map((a) => {
  const n = PRODUCTOS.filter((p) => p.ambiente === a.id).length;
  return `<button type="button" class="tile" data-room="${a.id}"><span class="tile__art">${arte(a.arte)}</span><span class="tile__name">${a.nombre}</span><span class="tile__n">${n} ${n === 1 ? "producto" : "productos"}</span></button>`;
}).join("");
bento.addEventListener("click", (e) => {
  const t = e.target.closest(".tile");
  if (!t) return;
  filtrar({ tipo: "todo", ambiente: t.dataset.room });
  document.getElementById("catalogo").scrollIntoView({ behavior: suave() });
});

// Filtros
const chips = document.querySelector(".chips");
chips.innerHTML = [{ id: "todos", nombre: "Todos" }, ...AMBIENTES].map((a) =>
  `<button type="button" class="chip${a.id === "todos" ? " is-on" : ""}" data-room="${a.id}" aria-pressed="${a.id === "todos"}">${a.nombre}</button>`).join("");

function marcar(sel, attr, valor) {
  document.querySelectorAll(sel).forEach((b) => {
    const on = b.dataset[attr] === valor;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", on);
  });
}
function filtrar(cambios) {
  Object.assign(estado, cambios);
  marcar(".seg__btn", "kind", estado.tipo);
  marcar(".chip", "room", estado.ambiente);
  render();
}
const suave = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

document.querySelector(".seg").addEventListener("click", (e) => {
  const b = e.target.closest("[data-kind]");
  if (b) filtrar({ tipo: b.dataset.kind });
});
chips.addEventListener("click", (e) => {
  const b = e.target.closest("[data-room]");
  if (b) filtrar({ ambiente: b.dataset.room });
});
document.getElementById("orden").addEventListener("change", (e) => filtrar({ orden: e.target.value }));
document.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", () => filtrar({ tipo: a.dataset.jump, ambiente: "todos" })));

// Catálogo
const grid = document.querySelector(".grid");
const contador = document.querySelector(".catalog__count");
function render() {
  let lista = PRODUCTOS.filter((p) =>
    (estado.tipo === "todo" || p.tipo === estado.tipo) &&
    (estado.ambiente === "todos" || p.ambiente === estado.ambiente));
  if (estado.orden === "menor") lista = [...lista].sort((a, b) => a.precio - b.precio);
  if (estado.orden === "mayor") lista = [...lista].sort((a, b) => b.precio - a.precio);

  contador.textContent = `${lista.length} ${lista.length === 1 ? "producto" : "productos"}`;
  grid.innerHTML = lista.length ? lista.map((p) => {
    const en = estado.lista.includes(p.id);
    const tag = p.tag ? `<span class="item__tag${p.tag === "Más vendido" ? " item__tag--vino" : ""}">${esc(p.tag)}</span>` : "";
    const sw = p.colores ? `<div class="swatches" aria-label="${p.colores.length} colores">${p.colores.map((c) => `<i style="background:${esc(c)}"></i>`).join("")}</div>` : "";
    return `<li class="item" id="p-${p.id}" data-kind="${p.tipo}">
      <div class="item__art">${visual(p)}${tag}
        <button class="item__add" type="button" data-id="${p.id}" aria-pressed="${en}" aria-label="${en ? "Quitar" : "Agregar"} ${esc(p.nombre)} ${en ? "de" : "a"} mi lista">${en ? "En tu lista" : "Agregar a mi lista"}</button>
      </div>
      <div class="item__body">
        <div class="item__top"><h3>${esc(p.nombre)}</h3><span class="item__price">${fmt(p.precio)}</span></div>
        <p class="item__spec">${esc(p.spec)} · ${nombreAmbiente(p.ambiente)}</p>
        <p class="item__cuotas">${CUOTAS} cuotas de ${fmt(Math.round(p.precio / CUOTAS))}</p>
        ${sw}
      </div>
    </li>`;
  }).join("") : `<li class="empty">No hay productos con estos filtros. Probá con otro ambiente.</li>`;
}
grid.addEventListener("click", (e) => {
  const b = e.target.closest(".item__add");
  if (b) alternar(b.dataset.id);
});

// Mi lista
const listaBtn = document.querySelector(".list-btn");
const cuenta = document.querySelector(".list-btn__count");
const drawer = document.querySelector(".drawer");
const items = document.querySelector(".drawer__items");
const vacio = document.querySelector(".drawer__empty");
const pie = document.querySelector(".drawer__foot");
const total = document.querySelector(".drawer__total");
const msg = document.querySelector(".drawer__msg");
const enLista = () => estado.lista.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(Boolean);

function alternar(id) {
  const i = estado.lista.indexOf(id);
  if (i >= 0) estado.lista.splice(i, 1);
  else {
    estado.lista.push(id);
    listaBtn.classList.remove("is-bump");
    void listaBtn.offsetWidth;
    listaBtn.classList.add("is-bump");
  }
  guardarLista();
  render();
  pintarLista();
}
function pintarLista() {
  const prods = enLista();
  cuenta.textContent = prods.length;
  items.innerHTML = prods.map((p) => `<li><span class="mini">${arte(p.arte)}</span><span>${esc(p.nombre)}<small>${fmt(p.precio)}</small></span><button class="rm" type="button" data-id="${p.id}">Quitar</button></li>`).join("");
  vacio.hidden = prods.length > 0;
  pie.hidden = prods.length === 0;
  total.innerHTML = `<span>Total de referencia</span><span>${fmt(prods.reduce((s, p) => s + p.precio, 0))}</span>`;
  msg.textContent = "";
}
function abrirLista() {
  drawer.hidden = false;
  listaBtn.setAttribute("aria-expanded", "true");
  drawer.querySelector(".drawer__close").focus();
}
function cerrarLista() {
  drawer.hidden = true;
  listaBtn.setAttribute("aria-expanded", "false");
  listaBtn.focus();
}
listaBtn.addEventListener("click", abrirLista);
drawer.querySelector(".drawer__close").addEventListener("click", cerrarLista);
drawer.addEventListener("click", (e) => { if (e.target === drawer) cerrarLista(); });
items.addEventListener("click", (e) => {
  const b = e.target.closest(".rm");
  if (b) alternar(b.dataset.id);
});
document.querySelector(".drawer__send").addEventListener("click", async () => {
  const texto = "Hola, quiero consultar por estos productos:\n" + enLista().map((p) => `• ${p.nombre} (${fmt(p.precio)})`).join("\n");
  try {
    await navigator.clipboard.writeText(texto);
    msg.textContent = "Consulta copiada. Pegala en WhatsApp o en un mail.";
  } catch {
    msg.textContent = "No se pudo copiar. Seleccioná la lista y copiala a mano.";
  }
});

// Living interactivo
// Los puntos se ubican en coordenadas del dibujo, así quedan sobre cada mueble en cualquier pantalla.
const escena = document.querySelector(".scene");
const dibujo = document.querySelector(".scene__art");
function ubicarPuntos() {
  const m = dibujo.getScreenCTM();
  const caja = escena.getBoundingClientRect();
  if (!m) return;
  const pt = dibujo.createSVGPoint();
  document.querySelectorAll(".spot").forEach((s) => {
    pt.x = +s.dataset.x; pt.y = +s.dataset.y;
    const p = pt.matrixTransform(m);
    const x = p.x - caja.left, y = p.y - caja.top;
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.hidden = x < 16 || y < 16 || x > caja.width - 16 || y > caja.height - 16;
  });
}
new ResizeObserver(ubicarPuntos).observe(escena);
const peek = document.querySelector(".peek");
let actual = null;
function cerrarPeek() {
  peek.hidden = true;
  document.querySelectorAll(".spot").forEach((o) => o.classList.remove("is-on"));
}
document.querySelectorAll(".spot").forEach((s) => s.addEventListener("click", () => {
  const p = PRODUCTOS.find((x) => x.id === s.dataset.product);
  if (!p) return;
  document.querySelectorAll(".spot").forEach((o) => o.classList.toggle("is-on", o === s));
  actual = p;
  peek.querySelector(".peek__art").innerHTML = visual(p);
  peek.querySelector(".peek__name").textContent = p.nombre;
  peek.querySelector(".peek__price").textContent = `${fmt(p.precio)} o ${CUOTAS} cuotas de ${fmt(Math.round(p.precio / CUOTAS))}`;
  peek.hidden = false;
}));
peek.querySelector(".peek__close").addEventListener("click", cerrarPeek);
peek.querySelector(".peek__go").addEventListener("click", () => {
  if (!actual) return;
  filtrar({ tipo: "todo", ambiente: "todos", orden: "destacados" });
  document.getElementById("orden").value = "destacados";
  const card = document.getElementById("p-" + actual.id);
  card.scrollIntoView({ behavior: suave(), block: "center" });
  card.classList.add("is-flash");
  setTimeout(() => card.classList.remove("is-flash"), 1800);
  card.querySelector(".item__add").focus({ preventScroll: true });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!drawer.hidden) cerrarLista();
  else if (!peek.hidden) cerrarPeek();
});

// Banda de electrodomésticos
document.querySelector(".electro__art").innerHTML = arte("heladera", "40 0 120 185") + arte("lavarropas", "38 6 124 172");

// Formulario de contacto: todavía sin servidor. Conectalo a tu email o a un servicio de formularios.
const form = document.querySelector(".form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const out = form.querySelector(".form__msg");
  if (!form.nombre.value.trim() || !form.contacto.value.trim()) {
    out.textContent = "Completá tu nombre y un email o teléfono para que podamos responderte.";
    return;
  }
  out.textContent = "Formulario de demostración: todavía no envía mensajes.";
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
pintarLista();
