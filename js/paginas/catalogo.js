// Catálogo: listado con filtros (precio, marca, categoría, color, tamaño, stock y descuento) y orden.
window.Paginas = window.Paginas || {};

const ORDENES = [
  { id: "destacados", nombre: "Destacados" },
  { id: "menor", nombre: "Menor precio" },
  { id: "mayor", nombre: "Mayor precio" },
  { id: "vendidos", nombre: "Más vendidos" },
  { id: "nuevos", nombre: "Más nuevos" },
  { id: "valorados", nombre: "Mejor valorados" },
];

function ordenar(lista, orden) {
  const l = [...lista];
  const f = {
    menor: (a, b) => a.precio - b.precio,
    mayor: (a, b) => b.precio - a.precio,
    vendidos: (a, b) => (b.v || 0) - (a.v || 0),
    nuevos: (a, b) => (a.d ?? 999) - (b.d ?? 999),
    valorados: (a, b) => b.r - a.r || b.n - a.n,
    destacados: (a, b) => (b.stock > 0) - (a.stock > 0) || (b.v || 0) * (1 + Tienda.descuento(b) / 50) - (a.v || 0) * (1 + Tienda.descuento(a) / 50),
  }[orden];
  return f ? l.sort(f) : l;
}

function grilla(lista, vacio) {
  return lista.length ? `<div class="grid">${lista.map(tarjeta).join("")}</div>` : `<div class="vacio">${vacio}</div>`;
}

Paginas.catalogo = ({ grupo, cat, q, modo, orden }) => {
  const g = GRUPOS.find((x) => x.id === grupo);
  const categoria = cat ? Tienda.categoria(cat) : null;
  let base = Tienda.productos();
  let titulo = "Todos los productos";
  if (g) { base = base.filter((p) => Tienda.grupoDe(p) === g.id); titulo = g.nombre; }
  if (categoria) titulo = categoria.nombre;
  if (q) { base = buscar(q); titulo = `Resultados para “${q}”`; }
  if (modo === "novedades") { base = base.filter((p) => (p.d ?? 999) <= 30); titulo = "Novedades"; }

  const f = { cats: categoria ? [categoria.id] : [], marcas: [], colores: [], tams: [], min: "", max: "", stock: false, desc: false, orden: modo === "novedades" ? "nuevos" : ORDENES.some((o) => o.id === orden) ? orden : "destacados" };
  const unicos = (fn) => [...new Set(base.flatMap(fn))].filter(Boolean);

  const cuenta = (fn) => (v) => base.filter((p) => fn(p, v)).length;
  const panelFiltros = () => {
    const cats = unicos((p) => [p.cat]).map((id) => Tienda.categoria(id)).filter(Boolean);
    const marcas = unicos((p) => [p.marca]).sort();
    const colores = [...new Map(base.flatMap((p) => p.colores || []).map((x) => [x.n, x])).values()];
    const tams = unicos((p) => [p.tam]);
    const caja = (nombre, valor, sel, n) => `<label class="check"><input type="checkbox" data-f="${nombre}" value="${esc(valor.id || valor)}" ${sel ? "checked" : ""}><span>${esc(valor.nombre || valor)}</span><small>${n}</small></label>`;
    return `
      <div class="filtro"><h3>Categoría</h3>${cats.map((x) => caja("cats", x, f.cats.includes(x.id), cuenta((p, v) => p.cat === v)(x.id))).join("")}</div>
      <div class="filtro"><h3>Precio</h3>
        <div class="rango"><label><span class="sr">Mínimo</span><input type="number" inputmode="numeric" min="0" step="1000" placeholder="Mínimo" data-f="min" value="${f.min}"></label><span>a</span><label><span class="sr">Máximo</span><input type="number" inputmode="numeric" min="0" step="1000" placeholder="Máximo" data-f="max" value="${f.max}"></label></div>
        <div class="rango__atajos"><button type="button" data-rango="0-300000">Hasta $ 300.000</button><button type="button" data-rango="300000-1000000">$ 300.000 a $ 1.000.000</button><button type="button" data-rango="1000000-">Más de $ 1.000.000</button></div>
      </div>
      <div class="filtro"><h3>Marca</h3>${marcas.map((m) => caja("marcas", m, f.marcas.includes(m), cuenta((p, v) => p.marca === v)(m))).join("")}</div>
      <div class="filtro"><h3>Color</h3><div class="swatches swatches--filtro">${colores.map((x) => `<label class="swatch" title="${esc(x.n)}"><input type="checkbox" data-f="colores" value="${esc(x.n)}" ${f.colores.includes(x.n) ? "checked" : ""}><span style="--c:${esc(x.h)}"></span><b class="sr">${esc(x.n)}</b></label>`).join("")}</div></div>
      <div class="filtro"><h3>Tamaño</h3><div class="pills">${tams.map((t) => `<label class="pill"><input type="checkbox" data-f="tams" value="${esc(t)}" ${f.tams.includes(t) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div></div>
      <div class="filtro"><h3>Disponibilidad</h3><label class="switch"><input type="checkbox" data-f="stock" ${f.stock ? "checked" : ""}><span>Solo con stock</span></label></div>
      <div class="filtro"><h3>Descuentos</h3><label class="switch"><input type="checkbox" data-f="desc" ${f.desc ? "checked" : ""}><span>Solo con descuento</span></label></div>`;
  };

  const filtrados = () => ordenar(base.filter((p) =>
    (!f.cats.length || f.cats.includes(p.cat)) &&
    (!f.marcas.length || f.marcas.includes(p.marca)) &&
    (!f.colores.length || (p.colores || []).some((x) => f.colores.includes(x.n))) &&
    (!f.tams.length || f.tams.includes(p.tam)) &&
    (f.min === "" || p.precio >= +f.min) && (f.max === "" || p.precio <= +f.max) &&
    (!f.stock || p.stock > 0) && (!f.desc || Tienda.descuento(p) > 0)
  ), f.orden);

  const activos = () => [
    ...f.cats.filter((x) => !categoria || x !== categoria.id).map((x) => ({ k: "cats", v: x, t: (Tienda.categoria(x) || {}).nombre })),
    ...f.marcas.map((x) => ({ k: "marcas", v: x, t: x })),
    ...f.colores.map((x) => ({ k: "colores", v: x, t: x })),
    ...f.tams.map((x) => ({ k: "tams", v: x, t: x })),
    ...(f.min !== "" || f.max !== "" ? [{ k: "precio", t: `${f.min !== "" ? fmt(+f.min) : "$ 0"} a ${f.max !== "" ? fmt(+f.max) : "más"}` }] : []),
    ...(f.stock ? [{ k: "stock", t: "Con stock" }] : []),
    ...(f.desc ? [{ k: "desc", t: "Con descuento" }] : []),
  ];

  const migas = [`<a href="#/">Inicio</a>`];
  if (g) migas.push(categoria ? `<a href="#/catalogo/${g.id}">${esc(g.nombre)}</a>` : `<span>${esc(g.nombre)}</span>`);
  if (categoria) migas.push(`<span>${esc(categoria.nombre)}</span>`);
  if (!g && !categoria) migas.push(`<span>${esc(titulo)}</span>`);

  return {
    titulo,
    html: `<div class="wrap catalogo">
      <nav class="migas" aria-label="Ubicación">${migas.join("<span aria-hidden='true'>/</span>")}</nav>
      <div class="catalogo__head">
        <h1>${esc(titulo)}</h1>
        <p class="catalogo__n" role="status"></p>
      </div>
      <div class="catalogo__layout">
        <aside class="filtros" aria-label="Filtros">
          <div class="filtros__head"><b>Filtrar</b><button class="icon-btn icon-btn--sm filtros__cerrar" aria-label="Cerrar filtros">${ICONO.cerrar}</button></div>
          <div class="filtros__body"></div>
          <div class="filtros__pie"><button class="btn btn--ghost btn--sm" data-limpiar>Limpiar</button><button class="btn btn--ink btn--sm filtros__ver">Ver resultados</button></div>
        </aside>
        <div class="catalogo__main">
          <div class="toolbar">
            <button class="btn btn--ghost btn--sm toolbar__filtrar">Filtrar</button>
            <div class="activos"></div>
            <label class="orden">Ordenar por <select data-orden>${ORDENES.map((o) => `<option value="${o.id}" ${o.id === f.orden ? "selected" : ""}>${o.nombre}</option>`).join("")}</select></label>
          </div>
          <div class="resultados"></div>
        </div>
      </div>
    </div>`,
    init(el) {
      const body = el.querySelector(".filtros__body");
      const res = el.querySelector(".resultados");
      const n = el.querySelector(".catalogo__n");
      const act = el.querySelector(".activos");
      const panel = el.querySelector(".filtros");
      const pintar = (repintarPanel) => {
        if (repintarPanel) body.innerHTML = panelFiltros();
        const l = filtrados();
        n.textContent = `${l.length} ${l.length === 1 ? "producto" : "productos"}`;
        el.querySelector(".filtros__ver").textContent = `Ver ${l.length} resultados`;
        res.innerHTML = grilla(l, `<p><b>No encontramos productos con esos filtros.</b></p><p>Probá sacar alguno o <a href="#/catalogo">mirá todo el catálogo</a>.</p>`);
        const a = activos();
        act.innerHTML = a.map((x, i) => `<button class="chip-x" data-quitar="${i}">${esc(x.t)} ${ICONO.cerrar}</button>`).join("") + (a.length ? `<button class="chip-limpiar" data-limpiar>Limpiar todo</button>` : "");
        act._activos = a;
      };
      pintar(true);
      const leerFiltros = () => {
        ["cats", "marcas", "colores", "tams"].forEach((k) => { f[k] = [...body.querySelectorAll(`[data-f="${k}"]:checked`)].map((i) => i.value); });
        f.min = body.querySelector('[data-f="min"]').value; f.max = body.querySelector('[data-f="max"]').value;
        f.stock = body.querySelector('[data-f="stock"]').checked; f.desc = body.querySelector('[data-f="desc"]').checked;
        pintar(false);
      };
      body.addEventListener("change", leerFiltros);
      body.addEventListener("click", (e) => {
        const b = e.target.closest("[data-rango]"); if (!b) return;
        const [a, z] = b.dataset.rango.split("-");
        body.querySelector('[data-f="min"]').value = a; body.querySelector('[data-f="max"]').value = z;
        leerFiltros();
      });
      el.querySelector("[data-orden]").addEventListener("change", (e) => { f.orden = e.target.value; pintar(false); });
      const limpiar = () => { Object.assign(f, { cats: categoria ? [categoria.id] : [], marcas: [], colores: [], tams: [], min: "", max: "", stock: false, desc: false }); pintar(true); };
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-limpiar]")) return limpiar();
        const q = e.target.closest("[data-quitar]");
        if (q) {
          const x = act._activos[+q.dataset.quitar];
          if (x.k === "precio") { f.min = ""; f.max = ""; } else if (x.k === "stock" || x.k === "desc") f[x.k] = false; else f[x.k] = f[x.k].filter((v) => v !== x.v);
          pintar(true);
        }
      });
      const abrir = (on) => { panel.classList.toggle("is-open", on); document.body.classList.toggle("sin-scroll", on); };
      el.querySelector(".toolbar__filtrar").addEventListener("click", () => abrir(true));
      el.querySelector(".filtros__cerrar").addEventListener("click", () => abrir(false));
      el.querySelector(".filtros__ver").addEventListener("click", () => abrir(false));
    },
  };
};

// Ofertas: rebajados, ofertas del día, promociones bancarias y combos.
Paginas.ofertas = () => {
  const prods = Tienda.productos().filter((p) => Tienda.descuento(p));
  const top = [...prods].sort((a, b) => Tienda.descuento(b) - Tienda.descuento(a));
  const grupos = GRUPOS.map((g) => ({ g, l: top.filter((p) => Tienda.grupoDe(p) === g.id) })).filter((x) => x.l.length);
  return {
    titulo: "Ofertas",
    html: `<section class="ofertas-hero"><div class="wrap">
        <p class="eyebrow eyebrow--claro">Ofertas</p>
        <h1>Hasta ${Tienda.descuento(top[0] || {})}% off en muebles, electro y tecnología</h1>
        <p>Precios rebajados por tiempo limitado, combos con descuento extra y cuotas sin interés.</p>
        <div class="reloj reloj--claro"><span>Las ofertas del día terminan en</span><b data-reloj>${finDelDia()}</b></div>
      </div></section>
      <section class="bancos wrap" aria-label="Promociones bancarias">${PROMOS_BANCARIAS.map((b) => `<div class="banco"><b>${esc(b.banco)}</b><span>${esc(b.texto)}</span></div>`).join("")}</section>
      <section class="sec wrap"><div class="sec__head"><div><p class="eyebrow eyebrow--vino">Ofertas del día</p><h2>Los descuentos más grandes</h2></div></div>${filaProductos(top.slice(0, 8))}</section>
      <section class="sec wrap"><div class="sec__head"><div><p class="eyebrow">Combos</p><h2>Muebles y electro juntos, más baratos</h2></div></div><div class="combos">${Tienda.combos().map(combo).join("")}</div></section>
      ${grupos.map(({ g, l }) => `<section class="sec wrap"><div class="sec__head"><h2>${esc(g.nombre)} en oferta</h2><a class="link-flecha" href="#/catalogo/${g.id}">Ver ${esc(g.nombre.toLowerCase())} ${ICONO.flecha}</a></div>${grilla(l, "")}</section>`).join("")}`,
    init(el) { Paginas.inicio().init(el); },
  };
};
