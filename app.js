// Morada: catálogo, ambiente interactivo y lista de consulta.
// Para cambiar productos, editá el array PRODUCTOS. Los precios son de ejemplo.

const PRODUCTOS = [
  { id: "sofa-tres-cuerpos", nombre: "Sofá Lagos de tres cuerpos", tipo: "mueble", ambiente: "living", arte: "sofa", spec: "Tela antimanchas, 210 × 90 cm", precio: 1290000 },
  { id: "sillon-butaca", nombre: "Butaca Delta", tipo: "mueble", ambiente: "living", arte: "butaca", spec: "Pana y patas de paraíso", precio: 459000 },
  { id: "lampara-de-pie", nombre: "Lámpara de pie Arco", tipo: "mueble", ambiente: "living", arte: "lampara", spec: "Pantalla de lino, luz cálida", precio: 189000 },
  { id: "rack-tv", nombre: "Rack para TV Nogal", tipo: "mueble", ambiente: "living", arte: "rack", spec: "160 cm, dos puertas", precio: 398000 },
  { id: "smart-tv-55", nombre: "Smart TV 55\" 4K", tipo: "electro", ambiente: "living", arte: "tv", spec: "Google TV, HDR10, Wi-Fi", precio: 1150000 },
  { id: "mesa-comedor", nombre: "Mesa de comedor Paraná", tipo: "mueble", ambiente: "comedor", arte: "mesa", spec: "Madera maciza, 6 personas", precio: 890000 },
  { id: "silla-nordica", nombre: "Silla Norte (x2)", tipo: "mueble", ambiente: "comedor", arte: "silla", spec: "Asiento tapizado, patas de haya", precio: 248000 },
  { id: "biblioteca", nombre: "Biblioteca Abierta", tipo: "mueble", ambiente: "comedor", arte: "biblioteca", spec: "5 estantes, 180 cm de alto", precio: 335000 },
  { id: "cama-queen", nombre: "Sommier y respaldo Queen", tipo: "mueble", ambiente: "dormitorio", arte: "cama", spec: "160 × 200 cm, resortes pocket", precio: 1480000 },
  { id: "placard", nombre: "Placard Bahía", tipo: "mueble", ambiente: "dormitorio", arte: "placard", spec: "3 puertas, cajonera interna", precio: 720000 },
  { id: "heladera-no-frost", nombre: "Heladera No Frost 390 L", tipo: "electro", ambiente: "cocina", arte: "heladera", spec: "Freezer superior, eficiencia A", precio: 1690000 },
  { id: "cocina-4-hornallas", nombre: "Cocina a gas 4 hornallas", tipo: "electro", ambiente: "cocina", arte: "cocina", spec: "Horno con grill, encendido eléctrico", precio: 780000 },
  { id: "microondas-25", nombre: "Microondas 25 L", tipo: "electro", ambiente: "cocina", arte: "microondas", spec: "Grill y 10 niveles de potencia", precio: 265000 },
  { id: "lavarropas-8kg", nombre: "Lavarropas automático 8 kg", tipo: "electro", ambiente: "lavadero", arte: "lavarropas", spec: "Carga frontal, 1200 rpm", precio: 1190000 },
  { id: "aire-split", nombre: "Aire acondicionado split 3000 fg", tipo: "electro", ambiente: "clima", arte: "aire", spec: "Frío y calor, inverter", precio: 1350000 },
];

const AMBIENTES = { living: "Living", comedor: "Comedor", dormitorio: "Dormitorio", cocina: "Cocina", lavadero: "Lavadero", clima: "Climatización" };
const CUOTAS = 12;

const fmt = (n) => "$ " + n.toLocaleString("es-AR");

// Ilustraciones simples de cada producto, con la paleta del sitio.
const C = { roble: "#B9875A", nogal: "#8A5E37", salvia: "#5E8C86", salviaClara: "#7FAEA7", petroleo: "#0F3D3E", agua: "#2E6668", acero: "#8D9A9B", blanco: "#F4F8F6", lino: "#F2DDB0" };
const ARTE = {
  sofa: `<rect x="20" y="70" width="160" height="44" rx="10" fill="${C.salvia}"/><rect x="32" y="40" width="136" height="42" rx="12" fill="${C.salviaClara}"/><rect x="12" y="58" width="26" height="56" rx="9" fill="${C.petroleo}" opacity=".55"/><rect x="162" y="58" width="26" height="56" rx="9" fill="${C.petroleo}" opacity=".55"/><path d="M28 114l-3 12M172 114l3 12" stroke="${C.petroleo}" stroke-width="5" stroke-linecap="round"/>`,
  butaca: `<rect x="55" y="74" width="90" height="38" rx="10" fill="${C.roble}"/><rect x="62" y="30" width="76" height="54" rx="16" fill="#C99A6E"/><rect x="45" y="60" width="20" height="52" rx="8" fill="${C.nogal}"/><rect x="135" y="60" width="20" height="52" rx="8" fill="${C.nogal}"/><path d="M60 112l-6 18M140 112l6 18" stroke="${C.petroleo}" stroke-width="5" stroke-linecap="round"/>`,
  lampara: `<path d="M100 48v80" stroke="${C.petroleo}" stroke-width="5"/><ellipse cx="100" cy="130" rx="24" ry="6" fill="${C.petroleo}"/><path d="M72 50h56l-12-36H84z" fill="${C.lino}"/>`,
  rack: `<rect x="20" y="64" width="160" height="50" rx="4" fill="${C.nogal}"/><rect x="28" y="72" width="68" height="34" rx="2" fill="${C.roble}"/><rect x="104" y="72" width="68" height="34" rx="2" fill="${C.roble}"/><path d="M30 114v12M170 114v12" stroke="${C.petroleo}" stroke-width="5"/>`,
  tv: `<rect x="22" y="18" width="156" height="92" rx="6" fill="${C.petroleo}"/><rect x="29" y="25" width="142" height="78" rx="3" fill="${C.agua}"/><path d="M60 110l-10 18M140 110l10 18" stroke="${C.petroleo}" stroke-width="5" stroke-linecap="round"/>`,
  mesa: `<rect x="16" y="52" width="168" height="12" rx="4" fill="${C.roble}"/><path d="M32 64v62M168 64v62" stroke="${C.nogal}" stroke-width="8" stroke-linecap="round"/>`,
  silla: `<path d="M70 20v60M130 20v60" stroke="${C.roble}" stroke-width="7" stroke-linecap="round"/><rect x="66" y="22" width="68" height="12" rx="5" fill="${C.roble}"/><rect x="62" y="74" width="76" height="16" rx="6" fill="${C.salvia}"/><path d="M70 90l-6 38M130 90l6 38" stroke="${C.nogal}" stroke-width="6" stroke-linecap="round"/>`,
  biblioteca: `<rect x="50" y="10" width="100" height="126" rx="3" fill="none" stroke="${C.nogal}" stroke-width="6"/><path d="M50 42h100M50 74h100M50 106h100" stroke="${C.nogal}" stroke-width="5"/><g fill="${C.salvia}"><rect x="60" y="20" width="9" height="20"/><rect x="72" y="24" width="9" height="16"/><rect x="118" y="84" width="9" height="20"/></g><g fill="${C.roble}"><rect x="84" y="52" width="9" height="20"/><rect x="96" y="56" width="9" height="16"/><rect x="66" y="88" width="9" height="16"/></g>`,
  cama: `<rect x="22" y="30" width="38" height="96" rx="6" fill="${C.nogal}"/><rect x="56" y="64" width="128" height="40" rx="8" fill="${C.blanco}" stroke="${C.acero}" stroke-width="2"/><rect x="56" y="90" width="128" height="22" rx="4" fill="${C.salvia}"/><rect x="62" y="52" width="40" height="18" rx="8" fill="${C.lino}"/><path d="M180 112v14M60 112v14" stroke="${C.petroleo}" stroke-width="5"/>`,
  placard: `<rect x="40" y="8" width="120" height="124" rx="4" fill="#E2CDB4" stroke="${C.nogal}" stroke-width="4"/><path d="M80 8v124M120 8v124" stroke="${C.nogal}" stroke-width="3"/><path d="M74 60v20M86 60v20M126 60v20" stroke="${C.petroleo}" stroke-width="4" stroke-linecap="round"/>`,
  heladera: `<rect x="62" y="6" width="76" height="132" rx="8" fill="${C.blanco}" stroke="${C.acero}" stroke-width="3"/><path d="M62 50h76" stroke="${C.acero}" stroke-width="3"/><path d="M74 20v20M74 62v40" stroke="${C.petroleo}" stroke-width="5" stroke-linecap="round"/>`,
  cocina: `<rect x="50" y="34" width="100" height="100" rx="5" fill="${C.blanco}" stroke="${C.acero}" stroke-width="3"/><rect x="46" y="26" width="108" height="10" rx="3" fill="${C.petroleo}"/><g fill="${C.petroleo}"><circle cx="70" cy="46" r="4"/><circle cx="90" cy="46" r="4"/><circle cx="110" cy="46" r="4"/><circle cx="130" cy="46" r="4"/></g><rect x="62" y="64" width="76" height="54" rx="4" fill="${C.agua}"/>`,
  microondas: `<rect x="28" y="36" width="144" height="80" rx="8" fill="${C.blanco}" stroke="${C.acero}" stroke-width="3"/><rect x="40" y="48" width="92" height="56" rx="4" fill="${C.agua}"/><g fill="${C.petroleo}"><circle cx="154" cy="58" r="5"/><circle cx="154" cy="78" r="5"/><rect x="146" y="92" width="16" height="6" rx="2"/></g>`,
  lavarropas: `<rect x="50" y="12" width="100" height="120" rx="8" fill="${C.blanco}" stroke="${C.acero}" stroke-width="3"/><path d="M50 36h100" stroke="${C.acero}" stroke-width="3"/><circle cx="100" cy="84" r="34" fill="${C.acero}"/><circle cx="100" cy="84" r="26" fill="${C.agua}"/><circle cx="132" cy="24" r="5" fill="${C.petroleo}"/>`,
  aire: `<rect x="16" y="40" width="168" height="56" rx="14" fill="${C.blanco}" stroke="${C.acero}" stroke-width="3"/><path d="M30 80h140" stroke="${C.acero}" stroke-width="3"/><path d="M60 104c0 8 8 10 8 18M100 104c0 8 8 10 8 18M140 104c0 8 8 10 8 18" fill="none" stroke="${C.salvia}" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="58" r="4" fill="${C.salvia}"/>`,
};
const arte = (k) => `<svg viewBox="0 0 200 140" aria-hidden="true">${ARTE[k] || ""}</svg>`;

// Estado
const estado = { tipo: "todo", ambiente: "todos", lista: cargarLista() };

function cargarLista() {
  try { return JSON.parse(localStorage.getItem("morada-lista")) || []; } catch { return []; }
}
function guardarLista() {
  try { localStorage.setItem("morada-lista", JSON.stringify(estado.lista)); } catch { /* sin almacenamiento */ }
}

// Catálogo
const grid = document.querySelector(".grid");
const contador = document.querySelector(".catalog__count");

function render() {
  const visibles = PRODUCTOS.filter((p) =>
    (estado.tipo === "todo" || p.tipo === estado.tipo) &&
    (estado.ambiente === "todos" || p.ambiente === estado.ambiente));

  grid.innerHTML = visibles.map((p) => {
    const enLista = estado.lista.includes(p.id);
    return `<li class="item" id="p-${p.id}" data-kind="${p.tipo}">
      <div class="item__art">${arte(p.arte)}</div>
      <div class="item__body">
        <span class="item__room">${AMBIENTES[p.ambiente]}</span>
        <h3>${p.nombre}</h3>
        <p class="item__spec">${p.spec}</p>
        <p class="item__price">${fmt(p.precio)}</p>
        <p class="item__cuotas">${CUOTAS} cuotas de ${fmt(Math.round(p.precio / CUOTAS))}</p>
        <button class="item__add" type="button" data-id="${p.id}" aria-pressed="${enLista}">${enLista ? "En tu lista" : "Agregar a mi lista"}</button>
      </div>
    </li>`;
  }).join("");

  contador.textContent = visibles.length
    ? `${visibles.length} ${visibles.length === 1 ? "producto" : "productos"}`
    : "No hay productos con estos filtros. Probá con otro ambiente.";
}

function elegir(grupoSel, attr, valor) {
  document.querySelectorAll(grupoSel).forEach((b) => {
    const on = b.dataset[attr] === valor;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", on);
  });
}

document.querySelector(".seg").addEventListener("click", (e) => {
  const b = e.target.closest("[data-kind]");
  if (!b) return;
  estado.tipo = b.dataset.kind;
  elegir(".seg__btn", "kind", estado.tipo);
  render();
});

document.querySelector(".rooms").addEventListener("click", (e) => {
  const b = e.target.closest("[data-room]");
  if (!b) return;
  estado.ambiente = b.dataset.room;
  elegir(".chip", "room", estado.ambiente);
  render();
});

document.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", () => {
  estado.tipo = a.dataset.jump;
  estado.ambiente = "todos";
  elegir(".seg__btn", "kind", estado.tipo);
  elegir(".chip", "room", "todos");
  render();
}));

grid.addEventListener("click", (e) => {
  const b = e.target.closest(".item__add");
  if (!b) return;
  alternar(b.dataset.id);
});

// Lista de consulta
const listaBtn = document.querySelector(".list-btn");
const cuenta = document.querySelector(".list-btn__count");
const drawer = document.querySelector(".drawer");
const items = document.querySelector(".drawer__items");
const vacio = document.querySelector(".drawer__empty");
const pie = document.querySelector(".drawer__foot");
const total = document.querySelector(".drawer__total");
const msg = document.querySelector(".drawer__msg");

function alternar(id) {
  const i = estado.lista.indexOf(id);
  if (i >= 0) estado.lista.splice(i, 1); else estado.lista.push(id);
  guardarLista();
  render();
  pintarLista();
}

function pintarLista() {
  const prods = estado.lista.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(Boolean);
  cuenta.textContent = prods.length;
  items.innerHTML = prods.map((p) => `<li><span>${p.nombre}</span><button class="rm" type="button" data-id="${p.id}">Quitar</button><small>${fmt(p.precio)}</small></li>`).join("");
  vacio.hidden = prods.length > 0;
  pie.hidden = prods.length === 0;
  total.textContent = "Total de referencia: " + fmt(prods.reduce((s, p) => s + p.precio, 0));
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
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) cerrarLista(); });
items.addEventListener("click", (e) => {
  const b = e.target.closest(".rm");
  if (b) alternar(b.dataset.id);
});

document.querySelector(".drawer__send").addEventListener("click", async () => {
  const prods = estado.lista.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(Boolean);
  const texto = "Hola, quiero consultar por estos productos:\n" + prods.map((p) => `• ${p.nombre} (${fmt(p.precio)})`).join("\n");
  try {
    await navigator.clipboard.writeText(texto);
    msg.textContent = "Consulta copiada. Pegala en WhatsApp o en un mail.";
  } catch {
    msg.textContent = "No se pudo copiar. Seleccioná la lista y copiala a mano.";
  }
});

// Ambiente interactivo
const peek = document.querySelector(".peek");
let actual = null;

document.querySelectorAll(".spot").forEach((s) => s.addEventListener("click", () => {
  const p = PRODUCTOS.find((x) => x.id === s.dataset.product);
  if (!p) return;
  document.querySelectorAll(".spot").forEach((o) => o.classList.toggle("is-on", o === s));
  actual = p;
  peek.querySelector(".peek__name").textContent = p.nombre;
  peek.querySelector(".peek__price").textContent = `${fmt(p.precio)} o ${CUOTAS} cuotas de ${fmt(Math.round(p.precio / CUOTAS))}`;
  peek.hidden = false;
}));

peek.querySelector(".peek__close").addEventListener("click", () => {
  peek.hidden = true;
  document.querySelectorAll(".spot").forEach((o) => o.classList.remove("is-on"));
});

peek.querySelector(".peek__go").addEventListener("click", () => {
  if (!actual) return;
  estado.tipo = "todo";
  estado.ambiente = "todos";
  elegir(".seg__btn", "kind", "todo");
  elegir(".chip", "room", "todos");
  render();
  const card = document.getElementById("p-" + actual.id);
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  card.classList.add("is-flash");
  setTimeout(() => card.classList.remove("is-flash"), 1800);
  card.querySelector(".item__add").focus({ preventScroll: true });
});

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
