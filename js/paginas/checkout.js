// Compra en pasos: datos, dirección, envío, pago y revisión.
// En esta versión el pago es de demostración: no se cobra nada. Para cobrar de verdad hay que
// conectar Mercado Pago (ver README).
window.Paginas = window.Paginas || {};

const PASOS = ["Tus datos", "Dirección", "Envío", "Pago", "Revisar"];
const PROVINCIAS = ["Ciudad de Buenos Aires", "Buenos Aires", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes", "Entre Ríos", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquén", "Río Negro", "Salta", "San Juan", "San Luis", "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego", "Tucumán"];
const PAGOS = [
  { id: "credito", nombre: "Tarjeta de crédito", det: "Hasta 12 cuotas sin interés con bancos seleccionados" },
  { id: "debito", nombre: "Tarjeta de débito", det: "Pagás en un solo pago" },
  { id: "mercadopago", nombre: "Mercado Pago", det: "Con tu cuenta, dinero disponible o hasta 6 cuotas sin interés" },
  { id: "transferencia", nombre: "Transferencia bancaria", det: "10% de descuento. Te mandamos los datos por email" },
];

Paginas.checkout = () => {
  if (!Tienda.carrito().length) return Paginas.carrito();
  const u = Tienda.usuario() || {};
  const s = Object.assign({ paso: 0, nombre: u.nombre || "", apellido: "", email: u.email || "", tel: "", calle: "", numero: "", piso: "", cp: Tienda.cp(), localidad: "", provincia: "Ciudad de Buenos Aires", metodo: "domicilio", pago: "credito", cuotas: "1" }, leer("checkout", {}));
  if (s.paso > 4) s.paso = 0;
  const campo = (n, label, extra = "") => `<label class="campo"><span>${label}</span><input name="${n}" value="${esc(s[n])}" ${extra}><small class="campo__err"></small></label>`;

  const paso = () => {
    const t = Tienda.totales(s.cp, s.metodo, s.pago);
    if (s.paso === 0) return `<h2>Tus datos</h2><p class="paso__ayuda">Los usamos para avisarte del pedido.</p>
      <div class="campos">${campo("nombre", "Nombre", 'autocomplete="given-name" required')}${campo("apellido", "Apellido", 'autocomplete="family-name" required')}${campo("email", "Email", 'type="email" autocomplete="email" required')}${campo("tel", "Teléfono", 'type="tel" autocomplete="tel" required')}</div>`;
    if (s.paso === 1) return `<h2>¿Dónde lo entregamos?</h2>
      <div class="campos">${campo("calle", "Calle", 'autocomplete="address-line1" required')}${campo("numero", "Número", 'inputmode="numeric" required')}${campo("piso", "Piso y depto (opcional)")}${campo("cp", "Código postal", 'inputmode="numeric" maxlength="4" autocomplete="postal-code" required')}${campo("localidad", "Localidad", 'autocomplete="address-level2" required')}
      <label class="campo"><span>Provincia</span><select name="provincia">${PROVINCIAS.map((p) => `<option ${p === s.provincia ? "selected" : ""}>${p}</option>`).join("")}</select></label></div>`;
    if (s.paso === 2) {
      const z = Tienda.envio(s.cp, t.subtotal - t.combos - t.cupon, "domicilio");
      return `<h2>Elegí cómo recibirlo</h2><div class="opciones">
        <label class="opcion"><input type="radio" name="metodo" value="domicilio" ${s.metodo === "domicilio" ? "checked" : ""}><span class="opcion__body"><b>Envío a domicilio</b><span>${z ? `${esc(z.texto)} · llega en ${z.dias[0]} a ${z.dias[1]} días hábiles` : "Revisá el código postal"}</span></span><b class="opcion__precio">${z ? (z.costo ? fmt(z.costo) : "Gratis") : ""}</b></label>
        <label class="opcion"><input type="radio" name="metodo" value="retiro" ${s.metodo === "retiro" ? "checked" : ""}><span class="opcion__body"><b>Retiro en el local</b><span>${esc(Tienda.config().direccion)} · listo en 24 a 48 h</span></span><b class="opcion__precio">Gratis</b></label>
      </div>`;
    }
    if (s.paso === 3) return `<h2>¿Cómo querés pagar?</h2><div class="opciones">
      ${PAGOS.map((p) => `<label class="opcion"><input type="radio" name="pago" value="${p.id}" ${s.pago === p.id ? "checked" : ""}><span class="opcion__body"><b>${p.nombre}</b><span>${p.det}</span></span></label>`).join("")}
      </div>
      <div class="cuotas-sel" ${s.pago === "credito" ? "" : "hidden"}><label class="campo"><span>Cuotas</span><select name="cuotas">${[1, 3, 6, 12].map((n) => `<option value="${n}" ${String(n) === s.cuotas ? "selected" : ""}>${n === 1 ? "1 pago" : `${n} cuotas sin interés`} de ${fmt(t.total / n)}</option>`).join("")}</select></label></div>
      <p class="paso__ayuda">${ICONO.escudo} Los datos de la tarjeta se cargan en la pantalla segura del procesador de pagos. Esta tienda no los guarda.</p>`;
    const pago = PAGOS.find((p) => p.id === s.pago);
    return `<h2>Revisá tu pedido</h2>
      <div class="revisar">
        <div><h3>Datos</h3><p>${esc(s.nombre)} ${esc(s.apellido)}<br>${esc(s.email)} · ${esc(s.tel)}</p><button class="link-editar" data-ir="0">Editar</button></div>
        <div><h3>Entrega</h3><p>${s.metodo === "retiro" ? `Retiro en ${esc(Tienda.config().direccion)}` : `${esc(s.calle)} ${esc(s.numero)}${s.piso ? `, ${esc(s.piso)}` : ""}<br>${esc(s.localidad)}, ${esc(s.provincia)} (${esc(s.cp)})`}</p><button class="link-editar" data-ir="${s.metodo === "retiro" ? 2 : 1}">Editar</button></div>
        <div><h3>Pago</h3><p>${pago.nombre}${s.pago === "credito" ? ` · ${s.cuotas === "1" ? "1 pago" : `${s.cuotas} cuotas sin interés de ${fmt(t.total / +s.cuotas)}`}` : ""}</p><button class="link-editar" data-ir="3">Editar</button></div>
      </div>
      <ul class="revisar__items">${Tienda.carrito().map((l) => { const p = Tienda.producto(l.id); return `<li><span class="revisar__art">${visual(p)}</span><span>${esc(p.nombre)}${l.color ? ` · ${esc(l.color)}` : ""} × ${l.cant}</span><b>${fmt(p.precio * l.cant)}</b></li>`; }).join("")}</ul>
      <p class="aviso-demo">Tienda de demostración: al confirmar se crea el pedido, pero no se cobra nada.</p>`;
  };

  return {
    titulo: "Finalizar compra",
    html: `<div class="wrap pagina checkout">
      <a class="logo-check" href="#/carrito">${ICONO.flecha} Volver al carrito</a>
      <h1>Finalizar compra</h1>
      <ol class="pasos" aria-label="Pasos de la compra">${PASOS.map((p, i) => `<li data-paso="${i}"><span>${i + 1}</span>${p}</li>`).join("")}</ol>
      <div class="checkout__layout">
        <form class="paso" novalidate></form>
        <aside class="checkout__resumen"></aside>
      </div>
    </div>`,
    init(el) {
      const form = el.querySelector(".paso");
      const lado = el.querySelector(".checkout__resumen");
      const pintar = () => {
        guardar("checkout", s);
        el.querySelectorAll(".pasos li").forEach((li, i) => { li.classList.toggle("is-hecho", i < s.paso); li.classList.toggle("is-actual", i === s.paso); li.toggleAttribute("aria-current", i === s.paso); });
        form.innerHTML = paso() + `<div class="paso__btns">${s.paso ? `<button type="button" class="btn btn--ghost" data-atras>Volver</button>` : "<span></span>"}<button class="btn btn--ink btn--lg">${s.paso === 4 ? "Confirmar compra" : "Continuar"}</button></div>`;
        const t = Tienda.totales(s.cp, s.metodo, s.pago);
        lado.innerHTML = resumenHtml(t, { extra: `<ul class="mini-items">${Tienda.carrito().map((l) => { const p = Tienda.producto(l.id); return `<li><span class="mini-items__art">${visual(p)}<i>${l.cant}</i></span><span>${esc(p.nombre)}</span><b>${fmt(p.precio * l.cant)}</b></li>`; }).join("")}</ul>` });
        const f = form.querySelector("input:not([type=radio]), select"); if (f && s.paso < 2) f.focus({ preventScroll: true });
      };
      const leerForm = () => { new FormData(form).forEach((v, k) => { s[k] = String(v).trim(); }); };
      const validar = () => {
        let ok = true;
        form.querySelectorAll("input[required]").forEach((i) => {
          let err = !i.value.trim() ? "Completá este dato." : "";
          if (!err && i.name === "email" && !/^\S+@\S+\.\S+$/.test(i.value)) err = "Revisá el email.";
          if (!err && i.name === "tel" && i.value.replace(/\D/g, "").length < 8) err = "Revisá el teléfono.";
          if (!err && i.name === "cp" && !Tienda.zona(i.value)) err = "Son 4 números, por ejemplo 1425.";
          i.closest(".campo").querySelector(".campo__err").textContent = err;
          i.setAttribute("aria-invalid", !!err);
          if (err && ok) { i.focus(); ok = false; }
        });
        return ok;
      };
      form.addEventListener("change", (e) => {
        if (e.target.name === "pago" || e.target.name === "metodo" || e.target.name === "cuotas") { leerForm(); pintar(); }
      });
      form.addEventListener("click", (e) => {
        if (e.target.closest("[data-atras]")) { leerForm(); s.paso--; pintar(); window.scrollTo({ top: 0 }); }
        const ir = e.target.closest("[data-ir]"); if (ir) { s.paso = +ir.dataset.ir; pintar(); }
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!validar()) return;
        leerForm();
        if (s.paso === 1) Tienda.guardarCp(s.cp);
        if (s.paso < 4) { s.paso++; pintar(); window.scrollTo({ top: 0 }); return; }
        const t = Tienda.totales(s.cp, s.metodo, s.pago);
        const pedido = Tienda.crearPedido({
          cliente: { nombre: `${s.nombre} ${s.apellido}`, email: s.email, tel: s.tel },
          entrega: s.metodo === "retiro" ? { metodo: "retiro" } : { metodo: "domicilio", direccion: `${s.calle} ${s.numero}${s.piso ? ", " + s.piso : ""}, ${s.localidad}, ${s.provincia}`, cp: s.cp },
          pago: { medio: s.pago, cuotas: s.pago === "credito" ? +s.cuotas : 1 },
          totales: { subtotal: t.subtotal, descuentos: t.combos + t.cupon + t.transferencia, envio: t.envio ? t.envio.costo : 0, total: t.total },
        });
        if (!Tienda.usuario()) Tienda.guardarUsuario({ nombre: s.nombre, email: s.email });
        guardar("checkout", {});
        Paginas._ultimoPedido = pedido.numero;
        location.hash = "#/seguimiento?pedido=" + pedido.numero + "&nuevo=1";
      });
      pintar();
    },
  };
};
