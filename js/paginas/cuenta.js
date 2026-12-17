// Favoritos, comparador, mi cuenta (historial de compras) y seguimiento de pedidos.
window.Paginas = window.Paginas || {};

Paginas.favoritos = () => {
  const l = Tienda.favoritos().map((id) => Tienda.producto(id)).filter(Boolean);
  return {
    titulo: "Favoritos",
    html: `<div class="wrap pagina"><h1>Favoritos</h1>
      ${l.length ? `<p class="pagina__sub">${l.length} ${l.length === 1 ? "producto guardado" : "productos guardados"}. Te avisamos si bajan de precio.</p><div class="grid">${l.map(tarjeta).join("")}</div>`
        : `<div class="vacio vacio--grande">${ICONO.corazon}<p><b>Todavía no guardaste favoritos.</b></p><p>Tocá el corazón de un producto para guardarlo acá.</p><div class="vacio__btns"><a class="btn btn--ink" href="#/catalogo">Ver productos</a></div></div>`}
    </div>`,
    init(el) { document.addEventListener("favoritos", function f() { document.removeEventListener("favoritos", f); if (location.hash.startsWith("#/favoritos")) mostrar(); }); },
  };
};

Paginas.comparar = () => {
  const l = Tienda.comparar().map((id) => Tienda.producto(id)).filter(Boolean);
  if (l.length < 2) return {
    titulo: "Comparar",
    html: `<div class="wrap pagina"><h1>Comparador</h1><div class="vacio vacio--grande">${ICONO.comparar}<p><b>Elegí al menos 2 productos para comparar.</b></p><p>Marcá “Comparar” en las tarjetas de electrodomésticos o tecnología.</p><div class="vacio__btns"><a class="btn btn--ink" href="#/catalogo/electro">Ver electrodomésticos</a></div></div></div>`,
  };
  const claves = [...new Set(l.flatMap((p) => Object.keys(p.specs || {})))];
  const mejor = (vals, menor) => { const n = vals.map((v) => parseFloat(String(v).replace(/\./g, "").replace(",", "."))); const ok = n.filter((x) => !isNaN(x)); if (ok.length < 2) return -1; const m = menor ? Math.min(...ok) : Math.max(...ok); return n.indexOf(m); };
  const fila = (titulo, vals, idxMejor = -1) => `<tr><th scope="row">${esc(titulo)}</th>${vals.map((v, i) => `<td class="${i === idxMejor ? "is-mejor" : ""}">${v}</td>`).join("")}</tr>`;
  return {
    titulo: "Comparar",
    html: `<div class="wrap pagina"><h1>Comparador</h1><p class="pagina__sub">Resaltamos el mejor valor de cada fila.</p>
      <div class="tabla-scroll"><table class="comparar">
        <thead><tr><td></td>${l.map((p) => `<th scope="col"><button class="comparar__quitar" data-quitar-comp="${esc(p.id)}" aria-label="Quitar ${esc(p.nombre)}">${ICONO.cerrar}</button><a href="#/producto/${p.id}"><span class="comparar__art">${visual(p)}</span><b>${esc(p.nombre)}</b></a><button class="btn btn--ink btn--sm" data-add="${esc(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>Agregar</button></th>`).join("")}</tr></thead>
        <tbody>
          ${fila("Precio", l.map((p) => `<b>${fmt(p.precio)}</b>`), mejor(l.map((p) => p.precio), true))}
          ${fila("Descuento", l.map((p) => Tienda.descuento(p) ? `-${Tienda.descuento(p)}%` : "—"))}
          ${fila("Calificación", l.map((p) => `${estrellas(p.r)} ${String(p.r).replace(".", ",")}`), mejor(l.map((p) => p.r)))}
          ${fila("Marca", l.map((p) => esc(p.marca)))}
          ${claves.map((k) => fila(k, l.map((p) => esc((p.specs || {})[k] ?? "—")))).join("")}
          ${fila("Medidas", l.map((p) => esc(p.medidas)))}
          ${fila("Garantía", l.map((p) => esc(p.garantia)))}
          ${fila("Stock", l.map((p) => stockTexto(p)))}
        </tbody>
      </table></div></div>`,
    init(el) {
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-quitar-comp]"); if (b) { Tienda.alternarComparar(b.dataset.quitarComp); mostrar(); } });
    },
  };
};

Paginas.cuenta = () => {
  const u = Tienda.usuario();
  if (!u) return {
    titulo: "Ingresar",
    html: `<div class="wrap pagina pagina--angosta"><h1>Ingresá a tu cuenta</h1><p class="pagina__sub">Mirá tus compras, seguí tus pedidos y guardá tus favoritos.</p>
      <form class="caja form-cuenta" novalidate>
        <label class="campo"><span>Nombre</span><input name="nombre" autocomplete="given-name" required></label>
        <label class="campo"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
        <button class="btn btn--ink btn--lg btn--block">Ingresar</button>
        <p class="form-cuenta__nota">Versión de demostración: el ingreso con contraseña se activa al conectar la tienda a un servidor.</p>
        <p class="form-cuenta__msg" role="status"></p>
      </form></div>`,
    init(el) {
      el.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (!fd.get("nombre").trim() || !/^\S+@\S+\.\S+$/.test(fd.get("email"))) { el.querySelector(".form-cuenta__msg").textContent = "Completá tu nombre y un email válido."; return; }
        Tienda.guardarUsuario({ nombre: fd.get("nombre").trim(), email: fd.get("email").trim() }); mostrar();
      });
    },
  };
  const pedidos = Tienda.pedidos().filter((p) => p.cliente && p.cliente.email === u.email);
  const notif = leer("notificaciones", false);
  return {
    titulo: "Mi cuenta",
    html: `<div class="wrap pagina"><h1>Hola, ${esc(u.nombre)}</h1><p class="pagina__sub">${esc(u.email)} · <button class="link-editar" data-salir>Salir</button></p>
      <div class="cuenta">
        <section class="caja"><h2>Mis compras</h2>
          ${pedidos.length ? `<ul class="pedidos">${pedidos.map((p) => `<li><div><b>Pedido ${esc(p.numero)}</b><span>${fechaCorta(p.fecha)} · ${p.items.reduce((a, i) => a + i.cant, 0)} productos · ${fmt(p.totales.total)}</span></div><span class="estado estado--${p.estado}">${esc((ESTADOS.find((x) => x.id === p.estado) || {}).nombre)}</span><a class="btn btn--ghost btn--sm" href="#/seguimiento?pedido=${p.numero}">Seguir</a></li>`).join("")}</ul>`
            : `<p>Todavía no hiciste compras con este email.</p>`}
        </section>
        <section class="caja"><h2>Avisos de ofertas</h2>
          <label class="switch"><input type="checkbox" data-notif ${notif ? "checked" : ""}><span>Avisarme de ofertas en mis favoritos</span></label>
          <p class="caja__nota">Te mandamos un email cuando baja el precio de algo que guardaste.</p>
          <a class="btn btn--ghost btn--sm" href="#/favoritos">Ver mis favoritos (${Tienda.favoritos().length})</a>
        </section>
      </div></div>`,
    init(el) {
      el.querySelector("[data-salir]").addEventListener("click", () => { Tienda.guardarUsuario(null); mostrar(); });
      el.querySelector("[data-notif]").addEventListener("change", (e) => { guardar("notificaciones", e.target.checked); aviso(e.target.checked ? "Te vamos a avisar de las ofertas" : "Desactivaste los avisos"); });
    },
  };
};

Paginas.seguimiento = (numero, nuevo) => {
  const p = numero ? Tienda.pedido(numero) : null;
  const idx = p ? ESTADOS.findIndex((x) => x.id === p.estado) : -1;
  const pago = p && { credito: "Tarjeta de crédito", debito: "Tarjeta de débito", mercadopago: "Mercado Pago", transferencia: "Transferencia bancaria" }[p.pago.medio];
  return {
    titulo: "Seguimiento de pedido",
    html: `<div class="wrap pagina pagina--angosta">
      ${p && nuevo ? `<div class="gracias">${ICONO.escudo}<div><h1>¡Gracias por tu compra!</h1><p>Tu pedido <b>${esc(p.numero)}</b> está confirmado. Guardá este número para seguirlo.</p>${p.pago.medio === "transferencia" ? `<p>Te vamos a escribir a ${esc(p.cliente.email)} con los datos para transferir. Tenés 48 horas para hacerlo.</p>` : ""}</div></div>` : `<h1>Seguí tu pedido</h1>`}
      <form class="caja seg-form"><label class="campo"><span>Número de pedido</span><input name="n" placeholder="Ej: MO-10231" value="${esc(numero || "")}"></label><button class="btn btn--ink">Buscar</button></form>
      ${numero && !p ? `<p class="vacio">No encontramos el pedido ${esc(numero)}. Revisá el número que te llegó por email.</p>` : ""}
      ${p ? `<section class="caja"><div class="seguimiento__head"><h2>Pedido ${esc(p.numero)}</h2><span>${fechaCorta(p.fecha)}</span></div>
        <ol class="linea-tiempo">${ESTADOS.map((x, i) => `<li class="${i < idx ? "is-hecho" : i === idx ? "is-actual" : ""}"><span></span><b>${esc(x.nombre)}</b></li>`).join("")}</ol>
        <p class="seguimiento__eta">${p.estado === "entregado" ? "Tu pedido fue entregado." : p.entrega.metodo === "retiro" ? `Lo podés retirar en ${esc(Tienda.config().direccion)} cuando esté listo.` : `Entrega estimada: ${fechaEntrega(5)}.`}</p>
        <ul class="revisar__items">${p.items.map((i) => { const pr = Tienda.producto(i.id); return `<li><span class="revisar__art">${pr ? visual(pr) : ""}</span><span>${esc(i.nombre)}${i.color ? ` · ${esc(i.color)}` : ""} × ${i.cant}</span><b>${fmt(i.precio * i.cant)}</b></li>`; }).join("")}</ul>
        <dl class="seguimiento__datos"><div><dt>Entrega</dt><dd>${p.entrega.metodo === "retiro" ? "Retiro en el local" : esc(p.entrega.direccion)}</dd></div><div><dt>Pago</dt><dd>${esc(pago)}${p.pago.cuotas > 1 ? ` en ${p.pago.cuotas} cuotas` : ""}</dd></div><div><dt>Total</dt><dd><b>${fmt(p.totales.total)}</b></dd></div></dl>
        <a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="${linkWhatsApp(`Hola, quiero consultar por mi pedido ${p.numero}.`)}">${ICONO.whatsapp} Consultar por WhatsApp</a>
      </section>` : ""}
    </div>`,
    init(el) {
      el.querySelector(".seg-form").addEventListener("submit", (e) => { e.preventDefault(); const n = e.target.n.value.trim(); if (n) location.hash = "#/seguimiento?pedido=" + encodeURIComponent(n.toUpperCase()); });
    },
  };
};
