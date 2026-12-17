// Carrito: cantidades, cupones, envío por código postal y total.
window.Paginas = window.Paginas || {};

function resumenHtml(t, opciones = {}) {
  const cupon = Tienda.cupon();
  return `<div class="resumen-compra">
    <h2>Resumen</h2>
    <dl>
      <div><dt>Productos</dt><dd>${fmt(t.subtotal)}</dd></div>
      ${t.combos ? `<div class="is-desc"><dt>Descuento por combo</dt><dd>−${fmt(t.combos)}</dd></div>` : ""}
      ${t.cupon ? `<div class="is-desc"><dt>Cupón ${esc(cupon)}</dt><dd>−${fmt(t.cupon)}</dd></div>` : ""}
      ${t.transferencia ? `<div class="is-desc"><dt>10% por transferencia</dt><dd>−${fmt(t.transferencia)}</dd></div>` : ""}
      <div><dt>Envío</dt><dd>${t.envio ? (t.envio.costo ? fmt(t.envio.costo) : "Gratis") : "A calcular"}</dd></div>
      <div class="resumen-compra__total"><dt>Total</dt><dd>${fmt(t.total)}</dd></div>
    </dl>
    <p class="resumen-compra__cuotas">o ${Tienda.config().cuotas} cuotas sin interés de ${fmt(t.total / Tienda.config().cuotas)}</p>
    ${opciones.extra || ""}
  </div>`;
}

Paginas.carrito = () => {
  const lineas = Tienda.carrito();
  if (!lineas.length) {
    const sug = [...Tienda.productos()].sort((a, b) => (b.v || 0) - (a.v || 0)).slice(0, 4);
    return {
      titulo: "Carrito",
      html: `<div class="wrap pagina"><h1>Tu carrito</h1>
        <div class="vacio vacio--grande">${ICONO.carrito}<p><b>Tu carrito está vacío.</b></p><p>Mirá los productos más vendidos o entrá a las ofertas.</p><div class="vacio__btns"><a class="btn btn--ink" href="#/catalogo">Ver productos</a><a class="btn btn--ghost" href="#/ofertas">Ver ofertas</a></div></div>
        <section class="sec"><div class="sec__head"><h2>Los más vendidos</h2></div><div class="grid grid--4">${sug.map(tarjeta).join("")}</div></section></div>`,
    };
  }
  let cp = Tienda.cp();
  let metodo = "domicilio";
  return {
    titulo: "Carrito",
    html: `<div class="wrap pagina">
      <h1>Tu carrito <small data-cant></small></h1>
      <div class="carrito">
        <div class="carrito__lineas"></div>
        <aside class="carrito__lado">
          <div class="caja">
            <h3>Envío</h3>
            <div class="seg seg--block" role="radiogroup" aria-label="Forma de entrega">
              <label><input type="radio" name="metodo" value="domicilio" checked><span>A domicilio</span></label>
              <label><input type="radio" name="metodo" value="retiro"><span>Retiro en el local</span></label>
            </div>
            <form class="cp-form"><label class="sr" for="cp-carrito">Código postal</label><input id="cp-carrito" inputmode="numeric" maxlength="4" placeholder="Código postal" value="${esc(cp)}"><button class="btn btn--ghost btn--sm">Calcular</button></form>
            <p class="cp-msg" role="status"></p>
          </div>
          <div class="caja">
            <h3>Cupón de descuento</h3>
            <form class="cupon-form"><label class="sr" for="cupon">Código del cupón</label><input id="cupon" placeholder="Ej: BIENVENIDA10" value="${esc(Tienda.cupon())}" autocapitalize="characters"><button class="btn btn--ghost btn--sm">Aplicar</button></form>
            <p class="cupon-msg" role="status"></p>
          </div>
          <div class="carrito__resumen"></div>
          <a class="btn btn--ink btn--lg btn--block" href="#/checkout">Continuar con la compra</a>
          <a class="link-volver" href="#/catalogo">Seguir comprando</a>
          <div class="seguro">${ICONO.escudo}<span>Compra protegida. Tus datos viajan cifrados.</span></div>
        </aside>
      </div>
    </div>`,
    init(el) {
      const lin = el.querySelector(".carrito__lineas");
      const res = el.querySelector(".carrito__resumen");
      const pintar = () => {
        const l = Tienda.carrito();
        if (!l.length) return mostrar();
        el.querySelector("[data-cant]").textContent = `(${Tienda.cantidadCarrito()} ${Tienda.cantidadCarrito() === 1 ? "producto" : "productos"})`;
        lin.innerHTML = l.map((x, i) => {
          const p = Tienda.producto(x.id);
          return `<article class="linea">
            <a class="linea__art" href="#/producto/${p.id}">${visual(p)}</a>
            <div class="linea__info">
              <a class="linea__nombre" href="#/producto/${p.id}">${esc(p.nombre)}</a>
              <p class="linea__meta">${esc(p.marca)}${x.color ? ` · Color ${esc(x.color)}` : ""} · ${fmt(p.precio)} c/u</p>
              ${p.stock <= 3 ? `<p class="linea__aviso">Quedan ${p.stock}</p>` : ""}
              <div class="linea__acc">
                <div class="cantidad cantidad--sm"><button type="button" data-menos="${i}" aria-label="Restar uno">−</button><input type="number" value="${x.cant}" min="1" max="${p.stock}" data-input="${i}" aria-label="Cantidad de ${esc(p.nombre)}"><button type="button" data-mas="${i}" aria-label="Sumar uno" ${x.cant >= p.stock ? "disabled" : ""}>+</button></div>
                <button class="link-quitar" data-quitar="${i}">Eliminar</button>
              </div>
            </div>
            <b class="linea__total">${fmt(p.precio * x.cant)}</b>
          </article>`;
        }).join("");
        const t = Tienda.totales(cp, metodo);
        res.innerHTML = resumenHtml(t);
        const msg = el.querySelector(".cp-msg");
        if (metodo === "retiro") msg.textContent = `Retirás sin cargo en ${Tienda.config().direccion}.`;
        else if (t.envio) msg.innerHTML = `${esc(t.envio.texto)}: ${t.envio.costo ? fmt(t.envio.costo) : "<b>envío gratis</b>"}. Llega en ${t.envio.dias[0]} a ${t.envio.dias[1]} días hábiles.`;
        else if (cp) msg.textContent = "Revisá el código postal: son 4 números.";
        else msg.textContent = `Envío gratis en CABA y GBA desde ${fmt(Tienda.config().envioGratisDesde)}.`;
      };
      pintar();
      lin.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        const l = Tienda.carrito();
        if (b.dataset.menos) Tienda.cambiarCantidad(+b.dataset.menos, l[+b.dataset.menos].cant - 1);
        if (b.dataset.mas) Tienda.cambiarCantidad(+b.dataset.mas, l[+b.dataset.mas].cant + 1);
        if (b.dataset.quitar) { const p = Tienda.producto(l[+b.dataset.quitar].id); Tienda.cambiarCantidad(+b.dataset.quitar, 0); aviso(`Quitaste ${p.nombre}`); }
        pintar();
      });
      lin.addEventListener("change", (e) => { const i = e.target.dataset.input; if (i !== undefined) { Tienda.cambiarCantidad(+i, Math.max(1, +e.target.value || 1)); pintar(); } });
      el.querySelectorAll('input[name="metodo"]').forEach((r) => r.addEventListener("change", () => { metodo = r.value; el.querySelector(".cp-form").hidden = metodo === "retiro"; pintar(); }));
      el.querySelector(".cp-form").addEventListener("submit", (e) => { e.preventDefault(); cp = el.querySelector("#cp-carrito").value.trim(); if (Tienda.zona(cp)) Tienda.guardarCp(cp); pintar(); });
      const cupMsg = el.querySelector(".cupon-msg");
      if (Tienda.cupon()) cupMsg.textContent = "Cupón aplicado.";
      el.querySelector(".cupon-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const v = el.querySelector("#cupon").value;
        if (!v.trim()) { Tienda.quitarCupon(); cupMsg.textContent = ""; pintar(); return; }
        const cup = Tienda.aplicarCupon(v);
        cupMsg.textContent = cup ? (cup.tipo === "envio" ? "Listo, tu envío es gratis." : cup.tipo === "porcentaje" ? `Listo, tenés ${cup.valor}% de descuento.` : `Listo, tenés ${fmt(cup.valor)} de descuento.`) : "Ese cupón no existe o ya venció.";
        cupMsg.classList.toggle("is-error", !cup);
        pintar();
      });
    },
  };
};
