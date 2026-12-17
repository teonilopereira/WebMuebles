// Arranque: encabezado, menú, buscador, rutas entre páginas, WhatsApp y comparador. Va último.


const vista = document.getElementById("vista");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Íconos y datos de la configuración
$$("[data-ico]").forEach((el) => { el.innerHTML = ICONO[el.dataset.ico] || ""; });
$(".header__menu").innerHTML = ICONO.menu;
$(".search__icon").innerHTML = ICONO.buscar;
function pintarConfig() {
  const cfg = Tienda.config();
  $$("[data-cfg]").forEach((el) => {
    const k = el.dataset.cfg;
    el.textContent = k === "envio" ? fmt(cfg.envioGratisDesde) : cfg[k] || "";
  });
  $$("[data-cfg-mail]").forEach((a) => { a.href = "mailto:" + cfg.email; a.textContent = cfg.email; });
  $$("[data-red]").forEach((a) => { const u = (cfg.redes || {})[a.dataset.red]; a.hidden = !/^https:\/\//.test(u || ""); if (!a.hidden) a.href = u; });
  $$("[data-wa]").forEach((a) => { a.href = linkWhatsApp("Hola, quiero hacer una consulta."); });
  document.getElementById("anio").textContent = new Date().getFullYear();
}
pintarConfig();

// Menú de categorías con submenús
function armarMenu() {
  const cats = Tienda.categorias();
  const sub = (g) => {
    const lista = cats.filter((x) => x.grupo === g.id);
    const dest = Tienda.productos().filter((p) => Tienda.grupoDe(p) === g.id && Tienda.descuento(p)).sort((a, b) => Tienda.descuento(b) - Tienda.descuento(a))[0];
    return `<div class="mega" role="region" aria-label="${esc(g.nombre)}"><div class="wrap mega__in">
      <div class="mega__col"><p class="mega__tit">${esc(g.nombre)}</p><ul>${lista.map((x) => `<li><a href="#/catalogo/${g.id}/${x.id}"><span class="mega__ico">${arte(x.arte)}</span>${esc(x.nombre)}</a></li>`).join("")}</ul>
      <a class="mega__todo" href="#/catalogo/${g.id}">Ver todo ${esc(g.nombre.toLowerCase())} ${ICONO.flecha}</a></div>
      ${dest ? `<a class="mega__dest" href="#/producto/${dest.id}"><span class="mega__dest-art">${visual(dest)}</span><span class="tag tag--off">-${Tienda.descuento(dest)}%</span><b>${esc(dest.nombre)}</b><span>${fmt(dest.precio)}</span></a>` : ""}
    </div></div>`;
  };
  const items = [
    { href: "#/", txt: "Inicio" },
    ...GRUPOS.map((g) => ({ href: `#/catalogo/${g.id}`, txt: g.nombre, sub: sub(g), id: g.id })),
    { href: "#/ofertas", txt: "Ofertas", cls: "nav__oferta" },
    { href: "#/novedades", txt: "Novedades" },
    { href: "#/contacto", txt: "Contacto" },
  ];
  $(".nav__list").innerHTML = items.map((it) => `<li class="nav__item ${it.sub ? "has-mega" : ""}">
    <a class="nav__link ${it.cls || ""}" href="${it.href}">${esc(it.txt)}</a>
    ${it.sub ? `<button class="nav__abrir" aria-label="Ver subcategorías de ${esc(it.txt)}" aria-expanded="false">+</button>${it.sub}` : ""}
  </li>`).join("");
}
armarMenu();

const header = $(".header");
$(".header__menu").addEventListener("click", (e) => {
  const abierto = header.classList.toggle("is-nav");
  e.currentTarget.setAttribute("aria-expanded", abierto);
  document.body.classList.toggle("sin-scroll", abierto);
});
$(".nav__list").addEventListener("click", (e) => {
  const b = e.target.closest(".nav__abrir");
  if (b) { const li = b.parentElement; const on = li.classList.toggle("is-open"); b.setAttribute("aria-expanded", on); b.textContent = on ? "−" : "+"; return; }
  if (e.target.closest("a")) cerrarMenus();
});
function cerrarMenus() {
  header.classList.remove("is-nav"); document.body.classList.remove("sin-scroll");
  $(".header__menu").setAttribute("aria-expanded", "false");
  $$(".nav__item").forEach((li) => li.classList.add("is-cerrado"));
  setTimeout(() => $$(".nav__item").forEach((li) => li.classList.remove("is-cerrado")), 250);
}

// Buscador con sugerencias: tolera acentos, palabras sueltas y errores de una letra.
function distancia(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function buscar(q) {
  const toks = normal(q).split(/\s+/).filter(Boolean);
  if (!toks.length) return [];
  return Tienda.productos().map((p) => {
    const cat = Tienda.categoria(p.cat) || {};
    const texto = normal([p.nombre, p.marca, cat.nombre, (GRUPOS.find((g) => g.id === cat.grupo) || {}).nombre, p.desc].join(" "));
    const palabras = texto.split(/[^a-z0-9]+/);
    let puntos = 0;
    for (const t of toks) {
      if (normal(p.nombre).includes(t)) puntos += 3;
      else if (texto.includes(t)) puntos += 2;
      else if (t.length >= 4 && palabras.some((w) => w.length >= 4 && distancia(t, w.slice(0, t.length + 1)) <= 1)) puntos += 1;
      else return null;
    }
    return { p, puntos: puntos + (p.v || 0) / 1000 };
  }).filter(Boolean).sort((a, b) => b.puntos - a.puntos).map((x) => x.p);
}
const formBuscar = $(".search");
const inputQ = $("#q");
const sug = $("#sugerencias");
inputQ.addEventListener("input", () => {
  const q = inputQ.value.trim();
  if (q.length < 2) { sug.hidden = true; return; }
  const res = buscar(q).slice(0, 6);
  const cats = Tienda.categorias().filter((x) => normal(x.nombre).includes(normal(q))).slice(0, 3);
  if (!res.length && !cats.length) { sug.innerHTML = `<p class="sug__vacio">No encontramos “${esc(q)}”. Probá con otra palabra.</p>`; sug.hidden = false; return; }
  sug.innerHTML = `${cats.map((x) => `<a class="sug__cat" role="option" href="#/catalogo/${x.grupo}/${x.id}">${ICONO.buscar}<span>${esc(x.nombre)}</span><small>Categoría</small></a>`).join("")}
    ${res.map((p) => `<a class="sug__prod" role="option" href="#/producto/${p.id}"><span class="sug__art">${visual(p)}</span><span><b>${esc(p.nombre)}</b><small>${fmt(p.precio)}</small></span></a>`).join("")}
    <a class="sug__todo" href="#/buscar?q=${encodeURIComponent(q)}">Ver todos los resultados</a>`;
  sug.hidden = false;
});
formBuscar.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = inputQ.value.trim(); if (!q) return;
  sug.hidden = true; location.hash = `#/buscar?q=${encodeURIComponent(q)}`;
});
sug.addEventListener("click", (e) => { if (e.target.closest("a")) { sug.hidden = true; inputQ.blur(); } });
document.addEventListener("click", (e) => { if (!e.target.closest(".search")) sug.hidden = true; });
inputQ.addEventListener("keydown", (e) => {
  const ops = $$("a", sug); if (!ops.length || sug.hidden) return;
  if (e.key === "ArrowDown") { e.preventDefault(); ops[0].focus(); }
  if (e.key === "Escape") sug.hidden = true;
});
sug.addEventListener("keydown", (e) => {
  const ops = $$("a", sug); const i = ops.indexOf(document.activeElement);
  if (e.key === "ArrowDown") { e.preventDefault(); (ops[i + 1] || ops[0]).focus(); }
  if (e.key === "ArrowUp") { e.preventDefault(); i <= 0 ? inputQ.focus() : ops[i - 1].focus(); }
  if (e.key === "Escape") { sug.hidden = true; inputQ.focus(); }
});

// Contadores del encabezado
function pintarCuentas() {
  const n = Tienda.cantidadCarrito(); const f = Tienda.favoritos().length;
  const bc = $('[data-cuenta="carrito"]'); bc.textContent = n; bc.hidden = !n;
  const bf = $('[data-cuenta="favoritos"]'); bf.textContent = f; bf.hidden = !f;
  const comp = Tienda.comparar(); const bar = $(".comp-bar");
  bar.hidden = !comp.length || /^#\/(comparar|carrito|checkout)/.test(location.hash);
  $(".comp-bar__txt").textContent = `${comp.length} ${comp.length === 1 ? "producto" : "productos"} para comparar` + (comp.length < 2 ? " · elegí al menos 2" : "");
}
["carrito", "favoritos", "comparar"].forEach((ev) => document.addEventListener(ev, pintarCuentas));
$(".comp-bar__limpiar").addEventListener("click", () => {
  Tienda.comparar().forEach((id) => Tienda.alternarComparar(id));
  $$("[data-comp]").forEach((c) => { c.checked = false; });
});

// Acciones de las tarjetas, en cualquier página
document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = Tienda.producto(add.dataset.add);
    if (Tienda.agregar(p.id, 1, (p.colores && p.colores[0] && p.colores[0].n) || "")) {
      add.classList.add("is-ok"); setTimeout(() => add.classList.remove("is-ok"), 900);
      aviso(`Agregaste ${p.nombre} al carrito`, { href: "#/carrito", texto: "Ver carrito" });
    }
    return;
  }
  const fav = e.target.closest("[data-fav]");
  if (fav) {
    const on = Tienda.alternarFavorito(fav.dataset.fav);
    $$(`[data-fav="${CSS.escape(fav.dataset.fav)}"]`).forEach((b) => { b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "Quitar de favoritos" : "Agregar a favoritos"); });
    aviso(on ? "Guardado en favoritos" : "Quitado de favoritos", on ? { href: "#/favoritos", texto: "Ver favoritos" } : null);
  }
});
document.addEventListener("change", (e) => {
  const c = e.target.closest("[data-comp]"); if (!c) return;
  const r = Tienda.alternarComparar(c.dataset.comp);
  if (r === "lleno") { c.checked = false; aviso("Podés comparar hasta 4 productos"); }
});

// Newsletter
$(".news").addEventListener("submit", (e) => {
  e.preventDefault();
  const mail = $("#news-mail"); const msg = $(".news__msg");
  if (!/^\S+@\S+\.\S+$/.test(mail.value)) { msg.textContent = "Revisá el email."; return; }
  const l = leer("suscriptos", []); if (!l.includes(mail.value)) l.push(mail.value); guardar("suscriptos", l);
  msg.textContent = "Listo, te vamos a avisar de las ofertas."; mail.value = "";
});

// WhatsApp flotante y chat
const TEMAS = ["Precios", "Disponibilidad", "Formas de pago", "Envíos", "Garantías", "Características de un producto"];
$(".chat__temas").innerHTML = TEMAS.map((t) => `<a href="#" data-tema="${esc(t)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("");
$$(".chat__temas a").forEach((a) => { a.href = linkWhatsApp(`Hola, quiero consultar por: ${a.dataset.tema}.`); });
const chat = $(".chat"); const waBtn = $(".wa-float");
waBtn.addEventListener("click", () => { chat.hidden = !chat.hidden; waBtn.setAttribute("aria-expanded", !chat.hidden); });
$(".chat__cerrar").addEventListener("click", () => { chat.hidden = true; waBtn.setAttribute("aria-expanded", "false"); });

// Rutas
function ruta() {
  const h = location.hash || "#/";
  if (!h.startsWith("#/")) return vista.innerHTML.trim() ? null : { partes: [], params: {} };
  const [camino, query] = h.slice(2).split("?");
  const partes = camino.split("/").filter(Boolean).map(decodeURIComponent);
  const params = Object.fromEntries(new URLSearchParams(query || ""));
  return { partes, params };
}
const RUTAS = {
  "": () => Paginas.inicio(),
  catalogo: (p, q) => Paginas.catalogo({ grupo: p[1], cat: p[2], ...q }),
  buscar: (p, q) => Paginas.catalogo({ q: q.q || "" }),
  ofertas: () => Paginas.ofertas(),
  novedades: () => Paginas.catalogo({ modo: "novedades" }),
  producto: (p) => Paginas.producto(p[1]),
  carrito: () => Paginas.carrito(),
  checkout: () => Paginas.checkout(),
  favoritos: () => Paginas.favoritos(),
  comparar: () => Paginas.comparar(),
  cuenta: () => Paginas.cuenta(),
  seguimiento: (p, q) => Paginas.seguimiento(q.pedido, q.nuevo),
  contacto: () => Paginas.contacto(),
  legal: (p) => Paginas.legal(p[1]),
};
let rutaAnterior = "";
function mostrar() {
  const r = ruta(); if (!r) return;
  const fn = RUTAS[r.partes[0] || ""] || (() => Paginas.noEncontrada());
  const pag = fn(r.partes, r.params);
  document.title = (pag.titulo ? pag.titulo + " · " : "") + Tienda.config().tienda;
  vista.innerHTML = pag.html;
  vista.classList.remove("entra"); void vista.offsetWidth; vista.classList.add("entra");
  if (pag.init) pag.init(vista);
  const base = r.partes.slice(0, 2).join("/");
  if (base !== rutaAnterior || !r.partes[0]) window.scrollTo({ top: 0, behavior: "instant" });
  rutaAnterior = base;
  $$(".nav__link").forEach((a) => a.classList.toggle("is-activo", a.getAttribute("href") === "#/" + r.partes.slice(0, 2).join("/") || (a.getAttribute("href") === "#/" && !r.partes[0])));
  cerrarMenus(); pintarCuentas();
}
window.addEventListener("hashchange", mostrar);
mostrar();
