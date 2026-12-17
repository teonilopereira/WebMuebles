// Ficha de producto: galería con zoom, precio, financiación, colores, envío, características y opiniones.
window.Paginas = window.Paginas || {};

// Vistas de la galería. Con fotos cargadas se usan las fotos; si no, tres encuadres del dibujo.
function vistasGaleria(p) {
  if (p.fotos && p.fotos.length) return p.fotos.map((src) => `<img src="${esc(src)}" alt="${esc(p.nombre)}">`);
  return [arte(p.arte), arte(p.arte, "10 40 110 110"), arte(p.arte, "90 40 110 110")];
}

Paginas.producto = (id) => {
  const p = Tienda.producto(id);
  if (!p) return Paginas.noEncontrada();
  Tienda.registrarVisto(p.id);
  const cfg = Tienda.config();
  const cat = Tienda.categoria(p.cat) || {};
  const grupo = GRUPOS.find((g) => g.id === cat.grupo) || {};
  const vistas = vistasGaleria(p);
  const ops = Tienda.opiniones(p.id);
  const d = Tienda.descuento(p);
  const relacionados = Tienda.productos().filter((x) => x.id !== p.id && (x.cat === p.cat || Tienda.grupoDe(x) === grupo.id)).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat) || (b.v || 0) - (a.v || 0)).slice(0, 8);
  const comparable = grupo.id !== "muebles";
  const planes = [
    { t: "1 pago con transferencia", v: `${fmt(p.precio * 0.9)}`, n: "10% de descuento" },
    { t: "3 cuotas sin interés", v: fmt(p.precio / 3) },
    { t: "6 cuotas sin interés", v: fmt(p.precio / 6) },
    { t: `${cfg.cuotas} cuotas sin interés`, v: fmt(p.precio / cfg.cuotas), n: "Con bancos seleccionados" },
  ];
  const cp = Tienda.cp();
  const dist = [5, 4, 3, 2, 1].map((s) => ops.length ? ops.filter((o) => o.r === s).length / ops.length : 0);

  return {
    titulo: p.nombre,
    html: `<div class="wrap ficha">
      <nav class="migas" aria-label="Ubicación"><a href="#/">Inicio</a><span aria-hidden="true">/</span><a href="#/catalogo/${grupo.id}">${esc(grupo.nombre)}</a><span aria-hidden="true">/</span><a href="#/catalogo/${grupo.id}/${cat.id}">${esc(cat.nombre)}</a></nav>
      <div class="ficha__top">
        <div class="galeria">
          <div class="galeria__thumbs" role="tablist" aria-label="Fotos">${vistas.map((v, i) => `<button class="galeria__thumb ${i ? "" : "is-on"}" role="tab" aria-selected="${!i}" aria-label="Foto ${i + 1}" data-i="${i}">${v}</button>`).join("")}</div>
          <div class="galeria__main" tabindex="0" aria-label="Foto ampliable. Pasá el mouse o tocá para hacer zoom.">
            <div class="galeria__zoom">${vistas[0]}</div>
            ${etiquetas(p)}
            <span class="galeria__hint">Pasá el mouse para hacer zoom · tocá para ampliar</span>
          </div>
        </div>
        <div class="compra">
          <p class="compra__marca">${esc(p.marca)}</p>
          <h1 class="compra__nombre">${esc(p.nombre)}</h1>
          <a class="compra__rating" href="#/producto/${encodeURIComponent(p.id)}" data-ir-opiniones>${estrellas(p.r)}<span>${String(p.r).replace(".", ",")} · ${p.n} opiniones</span></a>
          ${precioBloque(p, true)}
          ${d ? `<p class="compra__ahorro">Ahorrás ${fmt(p.antes - p.precio)}</p>` : ""}
          <details class="planes"><summary>Ver opciones de financiación</summary>
            <ul>${planes.map((x) => `<li><span>${x.t}${x.n ? `<small>${x.n}</small>` : ""}</span><b>${x.v}</b></li>`).join("")}</ul>
            <p class="planes__nota">Pagás con tarjeta de crédito, débito, Mercado Pago o transferencia.</p>
          </details>
          ${p.colores && p.colores.length ? `<fieldset class="colores"><legend>Color: <b data-color-nombre>${esc(p.colores[0].n)}</b></legend><div class="swatches">${p.colores.map((x, i) => `<label class="swatch swatch--lg" title="${esc(x.n)}"><input type="radio" name="color" value="${esc(x.n)}" ${i ? "" : "checked"}><span style="--c:${esc(x.h)}"></span><b class="sr">${esc(x.n)}</b></label>`).join("")}</div></fieldset>` : ""}
          <div class="compra__fila">
            <div class="cantidad" aria-label="Cantidad"><button type="button" data-cant="-1" aria-label="Restar uno">−</button><input type="number" min="1" max="${Math.max(1, p.stock)}" value="1" aria-label="Cantidad"><button type="button" data-cant="1" aria-label="Sumar uno">+</button></div>
            ${stockTexto(p)}${p.stock > 3 ? `<small class="compra__disp">${p.stock} disponibles</small>` : ""}
          </div>
          <div class="compra__btns">
            <button class="btn btn--ink btn--lg btn--block" data-comprar-ahora ${p.stock <= 0 ? "disabled" : ""}>Comprar ahora</button>
            <button class="btn btn--ghost btn--lg btn--block" data-agregar ${p.stock <= 0 ? "disabled" : ""}>Agregar al carrito</button>
          </div>
          <div class="compra__mini">
            <button class="mini-btn ${Tienda.esFavorito(p.id) ? "is-on" : ""}" data-fav="${esc(p.id)}" aria-pressed="${Tienda.esFavorito(p.id)}">${ICONO.corazon}<span>Favorito</span></button>
            ${comparable ? `<label class="mini-btn"><input type="checkbox" data-comp="${esc(p.id)}" ${Tienda.comparar().includes(p.id) ? "checked" : ""}>${ICONO.comparar}<span>Comparar</span></label>` : ""}
            <a class="mini-btn" href="${linkWhatsApp(`Hola, quiero consultar por ${p.nombre}.`)}" target="_blank" rel="noopener">${ICONO.whatsapp}<span>Consultar</span></a>
          </div>
          <div class="entrega">
            <div class="entrega__fila">${ICONO.camion}<div><b>Envío a domicilio</b><span data-envio-txt>Llega el ${fechaEntrega(p.entrega)} aprox.</span></div></div>
            <form class="entrega__cp"><label for="cp-ficha" class="sr">Código postal</label><input id="cp-ficha" inputmode="numeric" maxlength="4" placeholder="Tu código postal" value="${esc(cp)}"><button class="btn btn--ghost btn--sm">Calcular</button></form>
            <div class="entrega__fila">${ICONO.escudo}<div><b>Garantía</b><span>${esc(p.garantia)}</span></div></div>
            <div class="entrega__fila">${ICONO.cambio}<div><b>Devolución gratis</b><span>Tenés 30 días desde que lo recibís</span></div></div>
          </div>
        </div>
      </div>

      <div class="ficha__info">
        <section class="bloque"><h2>Descripción</h2><p class="bloque__txt">${esc(p.desc)}</p></section>
        <section class="bloque"><h2>Características técnicas</h2>
          <table class="specs"><tbody>
            ${Object.entries(p.specs || {}).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}
            <tr><th scope="row">Medidas</th><td>${esc(p.medidas)}</td></tr>
            <tr><th scope="row">Colores</th><td>${(p.colores || []).map((x) => esc(x.n)).join(", ") || "Único"}</td></tr>
            <tr><th scope="row">Garantía</th><td>${esc(p.garantia)}</td></tr>
            <tr><th scope="row">Marca</th><td>${esc(p.marca)}</td></tr>
          </tbody></table>
        </section>
      </div>

      <section class="bloque opiniones" id="opiniones">
        <h2>Opiniones de clientes</h2>
        <div class="opiniones__grid">
          <div class="resumen">
            <b class="resumen__nota">${String(p.r).replace(".", ",")}</b>${estrellas(p.r, "stars--lg")}<span>${p.n} opiniones</span>
            <ul class="resumen__barras">${dist.map((x, i) => `<li><span>${5 - i} ★</span><i><b style="width:${Math.round(x * 100)}%"></b></i></li>`).join("")}</ul>
          </div>
          <div class="opiniones__lista">
            ${ops.length ? ops.map((o) => `<article class="op"><div class="op__head">${estrellas(o.r)}<b>${esc(o.autor)}</b><time>${fechaCorta(o.fecha)}</time></div><p>${esc(o.texto)}</p></article>`).join("") : `<p class="op__vacio">Todavía no hay opiniones escritas. Contanos qué te pareció.</p>`}
            <form class="op-form" novalidate>
              <h3>Dejá tu opinión</h3>
              <div class="op-form__estrellas" role="radiogroup" aria-label="Tu calificación">${[5, 4, 3, 2, 1].map((n) => `<label><input type="radio" name="r" value="${n}" ${n === 5 ? "checked" : ""}><span aria-hidden="true">★</span><b class="sr">${n} estrellas</b></label>`).join("")}</div>
              <label class="campo"><span>Nombre</span><input name="autor" required maxlength="40"></label>
              <label class="campo"><span>Tu opinión</span><textarea name="texto" rows="3" required maxlength="500"></textarea></label>
              <button class="btn btn--ink btn--sm">Publicar opinión</button>
              <p class="op-form__msg" role="status"></p>
            </form>
          </div>
        </div>
      </section>

      ${relacionados.length ? `<section class="sec" aria-labelledby="t-rel"><div class="sec__head"><h2 id="t-rel">Productos relacionados</h2></div>${filaProductos(relacionados)}</section>` : ""}
    </div>
    <div class="lightbox" hidden><button class="icon-btn lightbox__cerrar" aria-label="Cerrar">${ICONO.cerrar}</button><div class="lightbox__img"></div></div>
    <div class="compra-fija"><div class="wrap compra-fija__in"><div><b>${esc(p.nombre)}</b><span>${fmt(p.precio)}</span></div><button class="btn btn--ink" data-agregar ${p.stock <= 0 ? "disabled" : ""}>Agregar al carrito</button></div></div>`,

    init(el) {
      let actual = 0;
      const main = el.querySelector(".galeria__main");
      const zoom = el.querySelector(".galeria__zoom");
      el.querySelector(".galeria__thumbs").addEventListener("click", (e) => {
        const b = e.target.closest("[data-i]"); if (!b) return;
        actual = +b.dataset.i; zoom.innerHTML = vistas[actual];
        el.querySelectorAll(".galeria__thumb").forEach((t) => { const on = t === b; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on); });
      });
      // Zoom con el mouse
      main.addEventListener("mousemove", (e) => {
        const r = main.getBoundingClientRect();
        zoom.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
        main.classList.add("is-zoom");
      });
      main.addEventListener("mouseleave", () => main.classList.remove("is-zoom"));
      // Ampliar en pantalla completa
      const lb = el.querySelector(".lightbox");
      const abrirLb = () => { lb.querySelector(".lightbox__img").innerHTML = vistas[actual]; lb.hidden = false; document.body.classList.add("sin-scroll"); lb.querySelector("button").focus(); };
      const cerrarLb = () => { lb.hidden = true; document.body.classList.remove("sin-scroll"); main.focus(); };
      main.addEventListener("click", () => { if (matchMedia("(hover: none)").matches || !main.classList.contains("is-zoom")) abrirLb(); });
      main.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirLb(); } });
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox__cerrar")) cerrarLb(); });
      document.addEventListener("keydown", function esc(e) { if (!document.body.contains(lb)) return document.removeEventListener("keydown", esc); if (e.key === "Escape" && !lb.hidden) cerrarLb(); });

      el.querySelector("[data-ir-opiniones]").addEventListener("click", (e) => { e.preventDefault(); el.querySelector("#opiniones").scrollIntoView({ behavior: "smooth" }); });

      // Color y cantidad
      el.querySelectorAll('input[name="color"]').forEach((r) => r.addEventListener("change", () => { el.querySelector("[data-color-nombre]").textContent = r.value; }));
      const cant = el.querySelector(".cantidad input");
      el.querySelector(".cantidad").addEventListener("click", (e) => {
        const b = e.target.closest("[data-cant]"); if (!b) return;
        cant.value = Math.min(Math.max(1, (+cant.value || 1) + +b.dataset.cant), Math.max(1, p.stock));
      });
      const agregar = () => {
        const color = (el.querySelector('input[name="color"]:checked') || {}).value || "";
        return Tienda.agregar(p.id, Math.max(1, +cant.value || 1), color);
      };
      el.querySelectorAll("[data-agregar]").forEach((b) => b.addEventListener("click", () => { if (agregar()) aviso(`Agregaste ${p.nombre} al carrito`, { href: "#/carrito", texto: "Ver carrito" }); }));
      el.querySelector("[data-comprar-ahora]").addEventListener("click", () => { if (agregar()) location.hash = "#/checkout"; });

      // Envío por código postal
      const formCp = el.querySelector(".entrega__cp");
      const txt = el.querySelector("[data-envio-txt]");
      const calcular = () => {
        const v = formCp.querySelector("input").value.trim();
        const env = Tienda.envio(v, p.precio);
        if (!env) { txt.textContent = "Ingresá un código postal de 4 números."; return; }
        Tienda.guardarCp(v);
        txt.innerHTML = `${esc(env.texto)}: <b>${env.costo ? fmt(env.costo) : "gratis"}</b>. Llega entre el ${fechaEntrega(Math.max(env.dias[0], p.entrega - 2))} y el ${fechaEntrega(Math.max(env.dias[1], p.entrega))}.`;
      };
      formCp.addEventListener("submit", (e) => { e.preventDefault(); calcular(); });
      if (cp) calcular();

      // Opiniones
      const form = el.querySelector(".op-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const msg = form.querySelector(".op-form__msg");
        if (!fd.get("autor").trim() || !fd.get("texto").trim()) { msg.textContent = "Completá tu nombre y tu opinión."; return; }
        Tienda.agregarOpinion(p.id, { autor: fd.get("autor").trim(), r: +fd.get("r"), texto: fd.get("texto").trim(), fecha: new Date().toISOString().slice(0, 10) });
        Paginas._volverAOpiniones = true;
        mostrar();
      });
      if (Paginas._volverAOpiniones) { Paginas._volverAOpiniones = false; el.querySelector("#opiniones").scrollIntoView(); }

      // Barra fija de compra en celulares
      const fija = el.querySelector(".compra-fija");
      const btns = el.querySelector(".compra__btns");
      new IntersectionObserver(([en]) => fija.classList.toggle("is-on", !en.isIntersecting && en.boundingClientRect.top < 0)).observe(btns);
    },
  };
};
