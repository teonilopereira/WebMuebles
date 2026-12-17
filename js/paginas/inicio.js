// Página de inicio: banner, categorías, ofertas, combos y más vendidos.
window.Paginas = window.Paginas || {};

const ESCENA_LIVING = `<svg class="hero__svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<linearGradient id="h-pared" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EFE9E1"/><stop offset="1" stop-color="#D9CFC2"/></linearGradient>
<linearGradient id="h-piso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B88A5E"/><stop offset="1" stop-color="#8F6440"/></linearGradient>
<linearGradient id="h-haz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4DE" stop-opacity=".85"/><stop offset="1" stop-color="#FFF4DE" stop-opacity="0"/></linearGradient>
<linearGradient id="h-alfombra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9E2D6"/><stop offset="1" stop-color="#D8CDBC"/></linearGradient>
</defs>
<rect width="1600" height="900" fill="url(#h-pared)"/>
<rect x="120" y="70" width="380" height="520" fill="#F7F3EC"/>
<rect x="120" y="70" width="380" height="520" fill="none" stroke="#2A2622" stroke-width="10"/>
<path d="M310 70v520M120 330h380" stroke="#2A2622" stroke-width="6"/>
<polygon points="120,590 500,590 900,900 360,900" fill="url(#h-haz)" opacity=".7"/>
<rect x="1010" y="150" width="220" height="280" fill="#F4EFE7" stroke="#2A2622" stroke-width="6"/>
<circle cx="1120" cy="260" r="62" fill="#5B1F2B"/>
<rect x="1050" y="330" width="140" height="56" fill="#C89B6D"/>
<rect y="640" width="1600" height="260" fill="url(#h-piso)"/>
<g stroke="#7E5636" stroke-opacity=".35" stroke-width="2"><path d="M0 700h1600M0 770h1600M0 850h1600"/><path d="M200 640v60M640 700v70M1080 640v60M420 770v80M900 770v80M1380 700v70"/></g>
<ellipse cx="760" cy="790" rx="560" ry="90" fill="url(#h-alfombra)"/>
<ellipse cx="760" cy="700" rx="430" ry="30" fill="#2A1C10" opacity=".35" filter="url(#blur-suave)"/>
<g>
<rect x="360" y="520" width="800" height="150" rx="34" fill="url(#g-tela-osc)"/>
<rect x="410" y="400" width="700" height="170" rx="46" fill="url(#g-tela)"/>
<rect x="440" y="420" width="320" height="140" rx="40" fill="url(#g-almohadon)"/>
<rect x="760" y="420" width="320" height="140" rx="40" fill="url(#g-almohadon)"/>
<rect x="420" y="560" width="340" height="66" rx="26" fill="url(#g-almohadon)"/>
<rect x="760" y="560" width="340" height="66" rx="26" fill="url(#g-almohadon)"/>
<rect x="330" y="470" width="110" height="200" rx="40" fill="url(#g-tela)"/>
<rect x="1080" y="470" width="110" height="200" rx="40" fill="url(#g-tela)"/>
<rect x="470" y="440" width="110" height="90" rx="30" fill="url(#g-terciopelo-luz)" transform="rotate(-8 525 485)"/>
<path d="M390 668l-8 26M1130 668l8 26" stroke="#2A2622" stroke-width="12" stroke-linecap="round"/>
</g>
<ellipse cx="760" cy="782" rx="190" ry="34" fill="#2A1C10" opacity=".3" filter="url(#blur-sombra)"/>
<ellipse cx="760" cy="720" rx="200" ry="36" fill="url(#g-nogal)"/>
<ellipse cx="760" cy="712" rx="200" ry="36" fill="url(#g-roble)"/>
<path d="M630 730v48M890 730v48M760 744v40" stroke="#4A301E" stroke-width="12" stroke-linecap="round"/>
<rect x="700" y="676" width="70" height="20" rx="4" fill="#F4EFE7"/>
<ellipse cx="830" cy="696" rx="26" ry="8" fill="#5B1F2B"/>
<ellipse cx="1360" cy="752" rx="150" ry="22" fill="#2A1C10" opacity=".35" filter="url(#blur-sombra)"/>
<g>
<rect x="1240" y="610" width="240" height="110" rx="30" fill="url(#g-terciopelo)"/>
<path d="M1250 620c0-120 60-190 110-190s110 70 110 190z" fill="url(#g-terciopelo-luz)"/>
<rect x="1262" y="620" width="196" height="54" rx="22" fill="url(#g-terciopelo-luz)"/>
<path d="M1262 718l-14 36M1458 718l14 36" stroke="#2A2622" stroke-width="10" stroke-linecap="round"/>
</g>
<circle cx="1550" cy="330" r="180" fill="url(#g-luz)"/>
<path d="M1550 340v400" stroke="#2A2622" stroke-width="8"/>
<ellipse cx="1550" cy="744" rx="44" ry="10" fill="#2A2622"/>
<path d="M1490 345h120l-26-110h-68z" fill="url(#g-lino)"/>
<path d="M210 700h90l-12 110h-66z" fill="#2A2622"/>
<g fill="#4F6B4A"><path d="M255 700c-40-60-70-150-30-230 10 90 30 150 40 230z"/><path d="M255 700c30-80 90-140 160-150-60 50-100 100-150 150z"/><path d="M255 700c-60-30-120-90-130-170 50 60 100 110 140 160z"/></g>
<g fill="#6B8A63"><path d="M258 700c10-80 0-170-40-250 60 70 70 160 46 250z"/></g>
</svg>`;

function finDelDia() {
  const fin = new Date(); fin.setHours(23, 59, 59, 999);
  const s = Math.max(0, Math.floor((fin - new Date()) / 1000));
  const p = (n) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

function filaProductos(lista) {
  return `<div class="fila" tabindex="0">${lista.map(tarjeta).join("")}</div>`;
}

function tarjetaCategoria(x) {
  const n = Tienda.productos().filter((p) => p.cat === x.id).length;
  const img = x.imagen ? `<img src="${esc(x.imagen)}" alt="" loading="lazy">` : arte(x.arte);
  return `<a class="cat" href="#/catalogo/${x.grupo}/${x.id}">
    <span class="cat__art">${img}</span>
    <span class="cat__txt"><b>${esc(x.nombre)}</b><span>${n} ${n === 1 ? "producto" : "productos"}</span></span>
    <span class="cat__ir" aria-hidden="true">${ICONO.flecha}</span>
  </a>`;
}

function combo(cb) {
  const prods = cb.productos.map((id) => Tienda.producto(id)).filter(Boolean);
  const total = prods.reduce((a, p) => a + p.precio, 0);
  const final = Math.round(total * (1 - cb.descuento / 100));
  return `<article class="combo">
    <div class="combo__arts">${prods.map((p) => `<span>${visual(p)}</span>`).join("")}</div>
    <div class="combo__body">
      <span class="tag tag--off">-${cb.descuento}% en el combo</span>
      <h3>${esc(cb.nombre)}</h3>
      <p>${prods.map((p) => esc(p.nombre)).join(" + ")}</p>
      <div class="combo__precio"><s>${fmt(total)}</s><b>${fmt(final)}</b></div>
      <button class="btn btn--ghost btn--sm" data-combo="${esc(cb.id)}">Agregar combo al carrito</button>
    </div>
  </article>`;
}

Paginas.inicio = () => {
  const cfg = Tienda.config();
  const prods = Tienda.productos();
  const cats = Tienda.categorias();
  const ofertas = prods.filter((p) => Tienda.descuento(p) && p.stock > 0).sort((a, b) => Tienda.descuento(b) - Tienda.descuento(a)).slice(0, 8);
  const vendidos = [...prods].sort((a, b) => (b.v || 0) - (a.v || 0)).slice(0, 8);
  const vistos = Tienda.vistos().map((id) => Tienda.producto(id)).filter(Boolean);
  const catsVistas = [...new Set(vistos.map((p) => p.cat))];
  const recomendados = prods.filter((p) => catsVistas.includes(p.cat) && !vistos.slice(0, 3).some((v) => v.id === p.id)).slice(0, 8);
  const fondo = cfg.banner.imagen ? `<img class="hero__img" src="${esc(cfg.banner.imagen)}" alt="">` : ESCENA_LIVING;

  return {
    titulo: "Muebles, electrodomésticos y tecnología",
    html: `
    <section class="hero" aria-label="Destacado">
      <div class="hero__fondo">${fondo}</div>
      <div class="wrap hero__in">
        <div class="hero__caja">
          <p class="eyebrow">Nueva temporada</p>
          <h1>${esc(cfg.banner.titulo)}</h1>
          <p class="hero__txt">${esc(cfg.banner.texto)}</p>
          <div class="hero__btns">
            <a class="btn btn--ink btn--lg" href="#/catalogo">Ver productos</a>
            <a class="btn btn--light btn--lg" href="#/ofertas">Ver ofertas</a>
          </div>
        </div>
      </div>
    </section>

    <section class="beneficios wrap" aria-label="Beneficios">
      <div>${ICONO.camion}<p><b>Envío gratis</b><span>En CABA y GBA desde ${fmt(cfg.envioGratisDesde)}</span></p></div>
      <div>${ICONO.tarjeta}<p><b>${cfg.cuotas} cuotas sin interés</b><span>Con bancos seleccionados</span></p></div>
      <div>${ICONO.escudo}<p><b>Garantía oficial</b><span>En todos los productos</span></p></div>
      <div>${ICONO.cambio}<p><b>30 días para cambiar</b><span>Sin preguntas</span></p></div>
    </section>

    <section class="sec wrap" aria-labelledby="t-cats">
      <div class="sec__head"><h2 id="t-cats">¿Qué estás buscando?</h2></div>
      ${GRUPOS.map((g) => `<div class="cats-grupo">
        <div class="cats-grupo__head"><h3>${esc(g.nombre)}</h3><a href="#/catalogo/${g.id}">Ver todo ${ICONO.flecha}</a></div>
        <div class="cats">${cats.filter((x) => x.grupo === g.id).map(tarjetaCategoria).join("")}</div>
      </div>`).join("")}
    </section>

    <section class="sec sec--gris" aria-labelledby="t-ofertas">
      <div class="wrap">
        <div class="sec__head">
          <div><p class="eyebrow eyebrow--vino">Ofertas por tiempo limitado</p><h2 id="t-ofertas">Terminan hoy</h2></div>
          <div class="reloj" aria-label="Tiempo restante"><span>Quedan</span><b data-reloj>${finDelDia()}</b></div>
        </div>
        ${filaProductos(ofertas)}
        <div class="sec__mas"><a class="btn btn--ghost" href="#/ofertas">Ver todas las ofertas</a></div>
      </div>
    </section>

    <section class="bancos wrap" aria-label="Promociones bancarias">
      ${PROMOS_BANCARIAS.map((b) => `<div class="banco"><b>${esc(b.banco)}</b><span>${esc(b.texto)}</span></div>`).join("")}
    </section>

    <section class="sec wrap" aria-labelledby="t-combos">
      <div class="sec__head"><div><p class="eyebrow">Combos</p><h2 id="t-combos">Equipá un ambiente entero</h2></div></div>
      <div class="combos">${Tienda.combos().map(combo).join("")}</div>
    </section>

    <section class="banda">
      <div class="wrap banda__in">
        <div>
          <p class="eyebrow eyebrow--claro">Cocina equipada</p>
          <h2>Electrodomésticos con garantía oficial e instalación</h2>
          <p>Heladeras, cocinas y lavarropas de marcas líderes, con entrega en 72 horas en CABA y GBA.</p>
          <a class="btn btn--light" href="#/catalogo/electro">Ver electrodomésticos</a>
        </div>
        <div class="banda__arts">${arte("heladera", "40 0 120 185")}${arte("cocina", "30 30 140 150")}${arte("lavarropas", "38 6 124 172")}</div>
      </div>
    </section>

    <section class="sec wrap" aria-labelledby="t-vendidos">
      <div class="sec__head"><div><p class="eyebrow">Lo que más se lleva</p><h2 id="t-vendidos">Más vendidos</h2></div><a class="link-flecha" href="#/catalogo?orden=vendidos">Ver más ${ICONO.flecha}</a></div>
      ${filaProductos(vendidos)}
    </section>

    ${recomendados.length ? `<section class="sec wrap" aria-labelledby="t-reco">
      <div class="sec__head"><div><p class="eyebrow">Según lo que miraste</p><h2 id="t-reco">Recomendados para vos</h2></div></div>
      ${filaProductos(recomendados)}
    </section>` : ""}
    `,
    init(el) {
      const reloj = el.querySelector("[data-reloj]");
      const t = setInterval(() => { if (!document.body.contains(reloj)) return clearInterval(t); reloj.textContent = finDelDia(); }, 1000);
      el.querySelectorAll("[data-combo]").forEach((b) => b.addEventListener("click", () => {
        const cb = Tienda.combos().find((x) => x.id === b.dataset.combo);
        cb.productos.forEach((id) => Tienda.agregar(id, 1));
        aviso(`Agregaste el ${cb.nombre} al carrito`, { href: "#/carrito", texto: "Ver carrito" });
      }));
    },
  };
};
