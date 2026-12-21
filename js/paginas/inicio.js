// Página de inicio (estilo cálido): portada, ambientes, destacados, categorías, sobre Morada, servicios, oferta, combos.
window.Paginas = window.Paginas || {};

// Íconos de línea del inicio (categorías, servicios y rasgos)
const ICONO_CASA = {
 "living": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 14v-3a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v3\"/><rect x=\"3\" y=\"14\" width=\"26\" height=\"8\" rx=\"2\"/><path d=\"M6 22v3M26 22v3M11 14v-2h10v2\"/></g></svg>",
 "dormitorio": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 24V9M4 18h24v6M28 24v-6a4 4 0 0 0-4-4H14v4\"/><rect x=\"6\" y=\"13\" width=\"6\" height=\"5\" rx=\"2\"/></g></svg>",
 "cocina": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"3\" width=\"14\" height=\"26\" rx=\"2\"/><path d=\"M9 12h14M12 6v3M12 15v6\"/></g></svg>",
 "lavadero": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"3\" width=\"20\" height=\"26\" rx=\"2\"/><path d=\"M6 9h20\"/><circle cx=\"16\" cy=\"19\" r=\"6\"/><circle cx=\"10\" cy=\"6\" r=\".6\"/></g></svg>",
 "tecno": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"6\" width=\"26\" height=\"16\" rx=\"2\"/><path d=\"M11 27h10M16 22v5\"/></g></svg>",
 "oficina": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 14h24M7 14v12M25 14v12M18 14v6h7\"/><rect x=\"9\" y=\"5\" width=\"11\" height=\"7\" rx=\"1\"/></g></svg>",
 "envio": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9h16v12H3zM19 13h5l4 4v4h-9\"/><circle cx=\"8\" cy=\"23\" r=\"2.5\"/><circle cx=\"23\" cy=\"23\" r=\"2.5\"/></g></svg>",
 "armado": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 4a6 6 0 0 0-5 8L5 22a2.5 2.5 0 0 0 4 4l10-10a6 6 0 0 0 8-5l-4 1-3-3z\"/></g></svg>",
 "cuotas": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"7\" width=\"26\" height=\"18\" rx=\"3\"/><path d=\"M3 13h26M8 20h6\"/></g></svg>",
 "garantia": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 3l11 4v8c0 7-5 12-11 14-6-2-11-7-11-14V7z\"/><path d=\"M11 16l4 4 7-8\"/></g></svg>",
 "diamante": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 5h14l5 7-12 15L4 12z\"/><path d=\"M4 12h24M12 5l-2 7 6 15 6-15-2-7\"/></g></svg>",
 "persona": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"16\" cy=\"11\" r=\"5\"/><path d=\"M6 27c1.5-5 5.5-8 10-8s8.5 3 10 8\"/></g></svg>",
 "marca": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 15L16 4l12 11v13H4z\"/><path d=\"M12 28v-8h8v8\"/></g></svg>",
 "sonrisa": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"16\" cy=\"16\" r=\"12\"/><path d=\"M11 19a6 6 0 0 0 10 0M12 13h.01M20 13h.01\"/></g></svg>"
};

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

// Accesos rápidos de la tira de categorías: ícono, nombre, enlace y tono
const ACCESOS = [
  { ico: "living", nombre: "Living", href: "#/catalogo/muebles/sofas", tono: "verde" },
  { ico: "dormitorio", nombre: "Dormitorio", href: "#/catalogo/muebles/camas", tono: "madera" },
  { ico: "cocina", nombre: "Cocina", href: "#/catalogo/electro/heladeras", tono: "oxido" },
  { ico: "lavadero", nombre: "Lavadero", href: "#/catalogo/electro/lavarropas", tono: "azul" },
  { ico: "tecno", nombre: "Tecnología", href: "#/catalogo/tecno", tono: "ambar" },
  { ico: "oficina", nombre: "Oficina", href: "#/catalogo/muebles/escritorios", tono: "madera" },
];

// Fotos de ambientes (Unsplash, licencia libre) que llevan a cada sección del catálogo
const IDEAS = [
  { nombre: "Living", texto: "Sofás y sillones", href: "#/catalogo/muebles/sofas", foto: "ambiente-living.jpg", alt: "Living con sofá rosado y mesa de piedra a la luz de la tarde" },
  { nombre: "Dormitorio", texto: "Camas y colchones", href: "#/catalogo/muebles/camas", foto: "ambiente-dormitorio.jpg", alt: "Dormitorio con cama de madera, almohadones rayados y pared de madera" },
  { nombre: "Cocina", texto: "Heladeras, cocinas y más", href: "#/catalogo/electro", foto: "ambiente-cocina.jpg", alt: "Cocina de madera clara con mesada gris y ventanal" },
];

Paginas.inicio = () => {
  const cfg = Tienda.config();
  const prods = Tienda.productos();
  const cats = Tienda.categorias();
  const ofertas = prods.filter((p) => Tienda.descuento(p) && p.stock > 0).sort((a, b) => Tienda.descuento(b) - Tienda.descuento(a)).slice(0, 8);
  const vendidos = [...prods].sort((a, b) => (b.v || 0) - (a.v || 0)).slice(0, 8);
  const vistos = Tienda.vistos().map((id) => Tienda.producto(id)).filter(Boolean);
  const catsVistas = [...new Set(vistos.map((p) => p.cat))];
  const recomendados = prods.filter((p) => catsVistas.includes(p.cat) && !vistos.slice(0, 3).some((v) => v.id === p.id)).slice(0, 8);
  const fondo = cfg.banner.imagen ? `<img class="hero__img" src="${esc(cfg.banner.imagen)}" alt="">` : `${ESCENAS.hero}<img class="hero__img hero__img--foto" src="img/ambientes/portada-living.jpg" alt="Living luminoso con sofá claro, sillón, puf y espejos de ratán" fetchpriority="high">`;
  const maxOff = ofertas.length ? Math.max(...ofertas.map((p) => Tienda.descuento(p))) : 0;

  return {
    titulo: "Muebles, electrodomésticos y tecnología",
    html: `
    <section class="hero" aria-label="Destacado">
      <div class="hero__fondo">${fondo}</div>
      <div class="wrap hero__in">
        <div class="hero__caja">
          <p class="eyebrow hero__eyebrow">Muebles y electrodomésticos</p>
          <h1>${esc(cfg.banner.titulo)}</h1>
          <p class="hero__lema">Cómoda. Moderna. Para todos los días.</p>
          <p class="hero__txt">${esc(cfg.banner.texto)}</p>
          <div class="hero__btns">
            <a class="btn btn--ink btn--lg" href="#/catalogo">Ver el catálogo ${ICONO.flecha}</a>
            <a class="btn btn--light btn--lg" href="#/ofertas">Ver ofertas</a>
          </div>
        </div>
      </div>
    </section>

    <div class="wrap accesos-wrap">
      <nav class="accesos" aria-label="Ambientes">
        ${ACCESOS.map((x) => `<a class="acceso" href="${x.href}"><span class="tono tono--${x.tono}">${ICONO_CASA[x.ico]}</span><b>${x.nombre}</b></a>`).join("")}
      </nav>
    </div>

    <section class="sec wrap" aria-labelledby="t-vendidos">
      <div class="sec__head"><h2 id="t-vendidos">Productos destacados</h2><a class="link-flecha" href="#/catalogo?orden=vendidos">Ver todos los productos ${ICONO.flecha}</a></div>
      ${filaProductos(vendidos)}
    </section>

    <section class="sec wrap sec--sin-arriba" aria-labelledby="t-ideas">
      <div class="sec__head"><h2 id="t-ideas">Ideas para cada ambiente</h2></div>
      <div class="ideas">
        ${IDEAS.map((x) => `<a class="idea" href="${x.href}">
          <img src="img/ambientes/${x.foto}" alt="${esc(x.alt)}" loading="lazy">
          <span class="idea__txt"><b>${x.nombre}</b><span>${x.texto} ${ICONO.flecha}</span></span>
        </a>`).join("")}
      </div>
      <p class="creditos">Fotos de ambientes de Spacejoy, Clay Banks, Tim Schmidbauer y João Emanuel en Unsplash.</p>
    </section>

    <section class="sec wrap sec--sin-arriba" aria-labelledby="t-cats">
      <div class="sec__head"><h2 id="t-cats">¿Qué estás buscando?</h2></div>
      ${GRUPOS.map((g) => `<div class="cats-grupo">
        <div class="cats-grupo__head"><h3>${esc(g.nombre)}</h3><a href="#/catalogo/${g.id}">Ver todo ${ICONO.flecha}</a></div>
        <div class="cats">${cats.filter((x) => x.grupo === g.id).map(tarjetaCategoria).join("")}</div>
      </div>`).join("")}
    </section>

    <section class="sobre" aria-labelledby="t-sobre">
      <div class="wrap sobre__in">
        <div class="sobre__img">${ESCENAS.sobre}<img src="img/ambientes/sobre-living.jpg" alt="Living con sofá blanco, sillón de pana y mesas de madera junto a un ventanal" loading="lazy"></div>
        <div class="sobre__txt">
          <p class="sobre__marca">Sobre Morada</p>
          <h2 id="t-sobre">Todo para tu casa, en un solo lugar</h2>
          <p>Elegimos muebles cómodos y que duran, y electrodomésticos que gastan poco. Te asesoramos para que todo combine y entre en tu casa.</p>
          <a class="btn btn--ink" href="#/contacto">Escribinos ${ICONO.flecha}</a>
        </div>
        <ul class="rasgos">
          <li><span class="tono tono--madera">${ICONO_CASA.diamante}</span>Calidad garantizada</li>
          <li><span class="tono tono--verde">${ICONO_CASA.persona}</span>Atención personalizada</li>
          <li><span class="tono tono--oxido">${ICONO_CASA.marca}</span>Marcas oficiales</li>
          <li><span class="tono tono--ambar">${ICONO_CASA.sonrisa}</span>30 días para cambiar</li>
        </ul>
      </div>
    </section>

    <section class="sec wrap" aria-labelledby="t-serv">
      <div class="sec__head"><h2 id="t-serv">Nuestros servicios</h2></div>
      <div class="servicios">
        <div class="servicio servicio--verde"><span>${ICONO_CASA.envio}</span><p><b>Envío a domicilio</b>Gratis en CABA y GBA desde ${fmt(cfg.envioGratisDesde)}</p></div>
        <div class="servicio servicio--madera"><span>${ICONO_CASA.armado}</span><p><b>Armado e instalación</b>Lo dejamos listo para usar</p></div>
        <div class="servicio servicio--ambar"><span>${ICONO_CASA.cuotas}</span><p><b>${cfg.cuotas} cuotas sin interés</b>Con bancos seleccionados</p></div>
        <div class="servicio servicio--oxido"><span>${ICONO_CASA.garantia}</span><p><b>Garantía oficial</b>En todos los productos</p></div>
      </div>
    </section>

    <section class="wrap" aria-labelledby="t-oferta">
      <div class="oferta">
        <div class="oferta__txt">
          <p class="eyebrow eyebrow--claro">Oferta especial</p>
          <h2 id="t-oferta">${maxOff ? `Hasta ${maxOff}% OFF` : "Ofertas de la semana"}</h2>
          <p>En productos seleccionados de toda la tienda</p>
          <div class="oferta__chips"><a href="#/catalogo/electro/heladeras">Heladeras</a><a href="#/catalogo/electro/lavarropas">Lavarropas</a><a href="#/catalogo/muebles/sofas">Sofás</a><a href="#/catalogo/electro/televisores">Televisores</a></div>
          <a class="btn btn--ink" href="#/ofertas">Ver ofertas ${ICONO.flecha}</a>
        </div>
        <div class="oferta__img">${ESCENAS.oferta}</div>
      </div>
    </section>

    <section class="sec wrap" aria-labelledby="t-ofertas">
      <div class="sec__head">
        <h2 id="t-ofertas">Terminan hoy</h2>
        <div class="reloj" aria-label="Tiempo restante"><span>Quedan</span><b data-reloj>${finDelDia()}</b></div>
      </div>
      ${filaProductos(ofertas)}
      <div class="sec__mas"><a class="btn btn--ghost" href="#/ofertas">Ver todas las ofertas</a></div>
    </section>

    <section class="bancos wrap" aria-label="Promociones bancarias">
      ${PROMOS_BANCARIAS.map((b) => `<div class="banco"><b>${esc(b.banco)}</b><span>${esc(b.texto)}</span></div>`).join("")}
    </section>

    <section class="sec wrap" aria-labelledby="t-combos">
      <div class="sec__head"><h2 id="t-combos">Equipá un ambiente entero</h2></div>
      <div class="combos">${Tienda.combos().map(combo).join("")}</div>
    </section>

    ${recomendados.length ? `<section class="sec wrap" aria-labelledby="t-reco">
      <div class="sec__head"><h2 id="t-reco">Recomendados para vos</h2></div>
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
