// Piezas de interfaz que usan todas las páginas: íconos, tarjetas de producto, estrellas y avisos.

const ICONO = {
  buscar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  usuario: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  corazon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.8 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  carrito: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.5l2.2 11h10.6L20.5 7H6.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9" cy="19.5" r="1.5" fill="currentColor"/><circle cx="17" cy="19.5" r="1.5" fill="currentColor"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.6 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5zm0 17.1c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.4-.9 2.2.1 1 .5 2 1.1 2.8 1.1 1.6 2.6 2.9 4.3 3.7 1.1.5 2 .6 2.7.4.7-.1 1.4-.6 1.7-1.2.1-.4.1-.7.1-.8-.1-.1-.3-.2-.5-.3z" fill="currentColor"/></svg>',
  telefono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.8 6.8l1.4-2.2 4.3 1.7V19a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 3.4 5.2 1.6 1.6 0 0 1 5 3.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  camion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6.5" cy="17" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="17" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.6"/></svg>',
  escudo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.4 3.2 8.3 7.5 9.5 4.3-1.2 7.5-5.1 7.5-9.5V6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m8.8 12 2.2 2.2 4.4-4.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  tarjeta: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 10h19M6 15h4" stroke="currentColor" stroke-width="1.6"/></svg>',
  cambio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h13l-3-3M20 15H7l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  comparar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16M16 4v16M4 8h8M12 16h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  campana: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
};

// Fotos del producto: las cargadas desde el panel, o el dibujo.
function fotosDe(p) {
  if (p.fotos && p.fotos.length) return p.fotos.map((src) => `<img src="${esc(src)}" alt="${esc(p.nombre)}" loading="lazy">`);
  return [arte(p.arte)];
}
const visual = (p) => fotosDe(p)[0];

function estrellas(r, tam = "") {
  const pct = Math.max(0, Math.min(100, (r / 5) * 100));
  return `<span class="stars ${tam}" role="img" aria-label="${String(r).replace(".", ",")} de 5 estrellas"><span class="stars__on" style="width:${pct}%">★★★★★</span>★★★★★</span>`;
}

function stockTexto(p) {
  if (p.stock <= 0) return `<span class="stock stock--no">Sin stock</span>`;
  if (p.stock <= 3) return `<span class="stock stock--poco">Últimas ${p.stock} unidades</span>`;
  return `<span class="stock stock--ok">En stock</span>`;
}

function precioBloque(p, grande = false) {
  const d = Tienda.descuento(p);
  const cfg = Tienda.config();
  return `<div class="precio ${grande ? "precio--grande" : ""}">
    ${d ? `<div class="precio__antes"><s>${fmt(p.antes)}</s><span class="off">-${d}%</span></div>` : ""}
    <div class="precio__actual">${fmt(p.precio)}</div>
    <div class="precio__cuotas">${cfg.cuotas} cuotas sin interés de ${fmt(Tienda.cuota(p.precio))}</div>
  </div>`;
}

function etiquetas(p) {
  const d = Tienda.descuento(p);
  const t = [];
  if (d >= 15) t.push(`<span class="tag tag--oferta">OFERTA</span>`);
  if (d) t.push(`<span class="tag tag--off">-${d}%</span>`);
  if ((p.d ?? 999) <= 14) t.push(`<span class="tag">Nuevo</span>`);
  if ((p.v || 0) >= 450) t.push(`<span class="tag tag--top">Más vendido</span>`);
  return t.length ? `<div class="tags">${t.join("")}</div>` : "";
}

function tarjeta(p) {
  const fav = Tienda.esFavorito(p.id);
  const cat = Tienda.categoria(p.cat);
  const comparable = Tienda.grupoDe(p) !== "muebles";
  return `<article class="card" data-id="${esc(p.id)}">
    <a class="card__media" href="#/producto/${encodeURIComponent(p.id)}" aria-label="${esc(p.nombre)}">
      ${visual(p)}
      ${etiquetas(p)}
    </a>
    <button class="card__fav ${fav ? "is-on" : ""}" data-fav="${esc(p.id)}" aria-pressed="${fav}" aria-label="${fav ? "Quitar de favoritos" : "Agregar a favoritos"}">${ICONO.corazon}</button>
    <div class="card__body">
      <p class="card__marca">${esc(p.marca)} · ${esc(cat ? cat.nombre : "")}</p>
      <h3 class="card__nombre"><a href="#/producto/${encodeURIComponent(p.id)}">${esc(p.nombre)}</a></h3>
      <div class="card__rating">${estrellas(p.r)}<span>(${p.n})</span></div>
      ${precioBloque(p)}
      <div class="card__pie">${stockTexto(p)}${comparable ? `<label class="card__comp"><input type="checkbox" data-comp="${esc(p.id)}" ${Tienda.comparar().includes(p.id) ? "checked" : ""}> Comparar</label>` : ""}</div>
      <button class="btn btn--ink btn--block card__add" data-add="${esc(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>${p.stock <= 0 ? "Sin stock" : "Agregar al carrito"}</button>
    </div>
  </article>`;
}

// Aviso breve abajo de la pantalla
let avisoTimer;
function aviso(texto, accion) {
  const el = document.getElementById("aviso");
  el.innerHTML = `<span>${esc(texto)}</span>${accion ? `<a href="${accion.href}">${esc(accion.texto)}</a>` : ""}`;
  el.classList.add("is-on");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => el.classList.remove("is-on"), 3200);
}

const linkWhatsApp = (texto) => `https://wa.me/${Tienda.config().whatsapp}?text=${encodeURIComponent(texto)}`;
const fechaCorta = (iso) => new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "short" });
function fechaEntrega(dias) {
  const d = new Date(); let sum = 0;
  while (sum < dias) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) sum++; }
  return d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}
