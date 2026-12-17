// Contacto, textos legales y página no encontrada.
window.Paginas = window.Paginas || {};

Paginas.contacto = () => {
  const cfg = Tienda.config();
  return {
    titulo: "Contacto",
    html: `<div class="wrap pagina"><h1>Contacto</h1><p class="pagina__sub">Respondemos en el día, en horario de atención.</p>
      <div class="contacto">
        <div class="contacto__datos">
          <a class="contacto__wa" target="_blank" rel="noopener" href="${linkWhatsApp("Hola, quiero hacer una consulta.")}">${ICONO.whatsapp}<span><b>Escribinos por WhatsApp</b><small>La forma más rápida de hablar con un vendedor</small></span></a>
          <dl>
            <div><dt>Local</dt><dd>${esc(cfg.direccion)}</dd></div>
            <div><dt>Teléfono</dt><dd>${esc(cfg.telefono)}</dd></div>
            <div><dt>Email</dt><dd><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></dd></div>
            <div><dt>Horarios</dt><dd>${esc(cfg.horarios)}</dd></div>
          </dl>
        </div>
        <form class="caja form-contacto" novalidate>
          <label class="campo"><span>Nombre</span><input name="nombre" required autocomplete="name"></label>
          <label class="campo"><span>Email o teléfono</span><input name="contacto" required></label>
          <label class="campo"><span>Consulta</span><textarea name="mensaje" rows="5" required></textarea></label>
          <button class="btn btn--ink">Enviar consulta</button>
          <p class="form-contacto__msg" role="status"></p>
        </form>
      </div></div>`,
    init(el) {
      el.querySelector(".form-contacto").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target); const msg = el.querySelector(".form-contacto__msg");
        if ([...fd.values()].some((v) => !String(v).trim())) { msg.textContent = "Completá todos los datos."; return; }
        const l = leer("consultas", []); l.unshift({ ...Object.fromEntries(fd), fecha: new Date().toISOString() }); guardar("consultas", l);
        e.target.reset(); msg.textContent = "Recibimos tu consulta. Te respondemos en el día.";
      });
    },
  };
};

// Textos de ejemplo: el dueño de la tienda tiene que revisarlos con su contador o abogado.
const LEGALES = {
  privacidad: { t: "Política de privacidad", p: [
    "Usamos tus datos (nombre, email, teléfono y dirección) solo para procesar tus compras, coordinar la entrega y, si lo aceptás, avisarte de ofertas.",
    "No vendemos ni compartimos tus datos con terceros, salvo con las empresas de pago y de envío que intervienen en tu compra.",
    "Podés pedir que corrijamos o borremos tus datos escribiéndonos por email. Los datos de tarjetas los procesa la empresa de pagos; esta tienda no los guarda.",
  ] },
  terminos: { t: "Términos y condiciones", p: [
    "Los precios están en pesos argentinos e incluyen IVA. Pueden cambiar sin aviso, pero respetamos el precio de los pedidos ya confirmados.",
    "Las imágenes son ilustrativas. Las medidas y características de cada producto figuran en su ficha.",
    "La compra se confirma cuando se acredita el pago. Si un producto se queda sin stock después de tu compra, te devolvemos el dinero o te ofrecemos un reemplazo.",
  ] },
  devoluciones: { t: "Cambios y devoluciones", p: [
    "Tenés 30 días desde que recibís el producto para cambiarlo o devolverlo, sin dar explicaciones, siempre que esté sin uso y en su embalaje original.",
    "Podés arrepentirte de la compra dentro de los 10 días corridos, como indica la Ley de Defensa del Consumidor. El retiro es sin cargo.",
    "Para iniciar un cambio, escribinos por WhatsApp o email con tu número de pedido.",
  ] },
};

Paginas.legal = (doc) => {
  const d = LEGALES[doc]; if (!d) return Paginas.noEncontrada();
  return {
    titulo: d.t,
    html: `<div class="wrap pagina pagina--angosta legal"><h1>${esc(d.t)}</h1>${d.p.map((x) => `<p>${esc(x)}</p>`).join("")}<p class="caja__nota">Texto de ejemplo. Revisalo antes de publicar la tienda.</p></div>`,
  };
};

Paginas.noEncontrada = () => ({
  titulo: "No encontrada",
  html: `<div class="wrap pagina"><div class="vacio vacio--grande"><p><b>No encontramos esta página.</b></p><p>Puede que el producto ya no esté disponible.</p><div class="vacio__btns"><a class="btn btn--ink" href="#/">Ir al inicio</a><a class="btn btn--ghost" href="#/catalogo">Ver productos</a></div></div></div>`,
});
