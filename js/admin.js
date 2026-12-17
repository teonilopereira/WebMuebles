// Panel de administración de Morada.
// Modo demostración: lee y guarda en el mismo localStorage que la tienda, así que los cambios
// se ven al instante en la tienda abierta en este navegador. Para que sea privado y compartido
// hay que conectar un servidor (ver README).

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
$$("[data-ico]").forEach((el) => { el.innerHTML = ICONO[el.dataset.ico] || ""; });

const SECCIONES = [
  { id: "resumen", nombre: "Resumen" },
  { id: "productos", nombre: "Productos" },
  { id: "categorias", nombre: "Categorías" },
  { id: "descuentos", nombre: "Ofertas y cupones" },
  { id: "pedidos", nombre: "Pedidos" },
  { id: "clientes", nombre: "Clientes" },
  { id: "banners", nombre: "Banners" },
  { id: "ajustes", nombre: "Datos de la tienda" },
];
const ARTES = Object.keys(ARTE);
const PAGOS_NOMBRE = { credito: "Tarjeta de crédito", debito: "Tarjeta de débito", mercadopago: "Mercado Pago", transferencia: "Transferencia" };
const slug = (s) => normal(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "item";
const idUnico = (base, usados) => { let id = slug(base), n = 2; while (usados.includes(id)) id = `${slug(base)}-${n++}`; return id; };

function guardarOAvisar(ok, texto) {
  if (ok) aviso(texto);
  else aviso("No se pudo guardar: el navegador se quedó sin espacio. Probá con fotos más livianas o menos fotos.");
  return ok;
}

// Achica una foto a un tamaño razonable antes de guardarla.
function achicarFoto(file, max = 1000) {
  return new Promise((res, rej) => {
    if (!file.type.startsWith("image/")) return rej(new Error("tipo"));
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height);
      cx.drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(img.src);
      res(cv.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = rej;
    img.src = URL.createObjectURL(file);
  });
}

// Ingreso de demostración
const ingreso = $(".adm-ingreso"); const adm = $(".adm");
function entrar() { ingreso.hidden = true; adm.hidden = false; mostrar(); }
if (sessionStorage.getItem("morada-admin") === "1") entrar(); else ingreso.hidden = false;
$(".adm-ingreso__caja").addEventListener("submit", (e) => { e.preventDefault(); sessionStorage.setItem("morada-admin", "1"); entrar(); });
$("[data-salir]").addEventListener("click", () => { sessionStorage.removeItem("morada-admin"); adm.hidden = true; ingreso.hidden = false; });

$(".adm-nav").innerHTML = SECCIONES.map((s) => `<a href="#${s.id}" data-sec="${s.id}">${esc(s.nombre)}</a>`).join("");
$(".adm-top__menu").addEventListener("click", () => document.body.classList.toggle("adm-menu-on"));
window.addEventListener("hashchange", () => { if (!adm.hidden) mostrar(); });

let vista = $(".adm-vista");
function mostrar() {
  const id = location.hash.slice(1).split("?")[0] || "resumen";
  const sec = SECCIONES.find((s) => s.id === id) || SECCIONES[0];
  $$(".adm-nav a").forEach((a) => a.classList.toggle("is-on", a.dataset.sec === sec.id));
  $(".adm-top__titulo").textContent = sec.nombre;
  document.title = `${sec.nombre} · Panel de Morada`;
  document.body.classList.remove("adm-menu-on");
  // Contenedor nuevo en cada sección, para que no se acumulen los eventos de la anterior
  const nuevo = vista.cloneNode(false); vista.replaceWith(nuevo); vista = nuevo;
  VISTAS[sec.id](vista);
}

// Diálogo para crear y editar
const dlg = $(".adm-dialogo"); const dlgForm = $(".adm-dialogo__form");
function abrirDialogo(html, alGuardar, alAbrir) {
  dlgForm.innerHTML = html;
  dlgForm.onsubmit = async (e) => {
    if (e.submitter && e.submitter.value === "cancelar") return;
    e.preventDefault();
    if (!dlgForm.reportValidity()) return;
    if ((await alGuardar(new FormData(dlgForm))) !== false) dlg.close();
  };
  dlg.showModal();
  if (alAbrir) alAbrir(dlgForm);
}
const pieDialogo = (txt = "Guardar") => `<div class="adm-dialogo__pie"><button class="btn btn--ghost" value="cancelar" formnovalidate>Cancelar</button><button class="btn btn--ink">${txt}</button></div>`;
const campo = (nombre, etiqueta, valor = "", extra = "") => `<label class="campo"><span>${etiqueta}</span><input name="${nombre}" value="${esc(valor)}" ${extra}></label>`;

const VISTAS = {};

// ——— Resumen
VISTAS.resumen = (el) => {
  const pedidos = Tienda.pedidos(); const prods = Tienda.productos();
  const ventas = pedidos.reduce((a, p) => a + p.totales.total, 0);
  const pendientes = pedidos.filter((p) => p.estado !== "entregado").length;
  const sinStock = prods.filter((p) => p.stock <= 0); const bajo = prods.filter((p) => p.stock > 0 && p.stock <= 3);
  el.innerHTML = `<div class="adm-kpis">
      <div class="adm-kpi"><span>Ventas</span><b>${fmt(ventas)}</b><small>${pedidos.length} ${pedidos.length === 1 ? "pedido" : "pedidos"}</small></div>
      <div class="adm-kpi"><span>Ticket promedio</span><b>${fmt(pedidos.length ? ventas / pedidos.length : 0)}</b><small>por pedido</small></div>
      <div class="adm-kpi"><span>Pedidos para despachar</span><b>${pendientes}</b><small><a href="#pedidos">Ver pedidos</a></small></div>
      <div class="adm-kpi"><span>Productos</span><b>${prods.length}</b><small>${sinStock.length} sin stock · ${bajo.length} con poco stock</small></div>
    </div>
    <div class="adm-2col">
      <section class="adm-caja"><div class="adm-caja__head"><h2>Últimos pedidos</h2><a href="#pedidos">Ver todos</a></div>
        ${pedidos.length ? `<table class="adm-tabla"><thead><tr><th>Pedido</th><th>Cliente</th><th>Total</th><th>Estado</th></tr></thead><tbody>${pedidos.slice(0, 6).map((p) => `<tr><td><b>${esc(p.numero)}</b><small>${fechaCorta(p.fecha)}</small></td><td>${esc(p.cliente.nombre)}</td><td>${fmt(p.totales.total)}</td><td><span class="estado estado--${p.estado}">${esc((ESTADOS.find((x) => x.id === p.estado) || {}).nombre)}</span></td></tr>`).join("")}</tbody></table>`
          : `<p class="adm-vacio">Todavía no hay pedidos. Cuando alguien compre en la tienda, aparece acá.</p>`}
      </section>
      <section class="adm-caja"><div class="adm-caja__head"><h2>Stock para reponer</h2><a href="#productos">Ver productos</a></div>
        ${sinStock.length + bajo.length ? `<ul class="adm-lista">${[...sinStock, ...bajo].map((p) => `<li><span class="adm-mini">${visual(p)}</span><span>${esc(p.nombre)}</span><b class="${p.stock <= 0 ? "adm-rojo" : "adm-ambar"}">${p.stock <= 0 ? "Sin stock" : `Quedan ${p.stock}`}</b><button class="btn btn--ghost btn--sm" data-editar="${esc(p.id)}">Editar</button></li>`).join("")}</ul>` : `<p class="adm-vacio">Todo tiene stock.</p>`}
      </section>
    </div>
    <section class="adm-caja"><div class="adm-caja__head"><h2>Más vendidos</h2></div>
      <ul class="adm-lista">${[...prods].sort((a, b) => (b.v || 0) - (a.v || 0)).slice(0, 5).map((p) => `<li><span class="adm-mini">${visual(p)}</span><span>${esc(p.nombre)}</span><b>${(p.v || 0).toLocaleString("es-AR")} vendidos</b><span>${fmt(p.precio)}</span></li>`).join("")}</ul>
    </section>`;
  el.addEventListener("click", (e) => { const b = e.target.closest("[data-editar]"); if (b) editarProducto(b.dataset.editar); });
};

// ——— Productos
let filtroProd = { q: "", cat: "" };
VISTAS.productos = (el) => {
  const cats = Tienda.categorias();
  el.innerHTML = `<div class="adm-barra">
      <label class="adm-buscar">${ICONO.buscar}<span class="sr">Buscar producto</span><input type="search" placeholder="Buscar por nombre o marca" value="${esc(filtroProd.q)}"></label>
      <label class="campo adm-barra__sel"><span class="sr">Categoría</span><select><option value="">Todas las categorías</option>${cats.map((c) => `<option value="${c.id}" ${filtroProd.cat === c.id ? "selected" : ""}>${esc(c.nombre)}</option>`).join("")}</select></label>
      <button class="btn btn--ink" data-nuevo>+ Nuevo producto</button>
    </div>
    <div class="adm-caja adm-caja--tabla"><div class="tabla-scroll"><table class="adm-tabla adm-tabla--prod"><thead><tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th><span class="sr">Acciones</span></th></tr></thead><tbody></tbody></table></div></div>`;
  const tbody = $("tbody", el);
  const pintar = () => {
    const q = normal(filtroProd.q);
    const l = Tienda.productos().filter((p) => (!filtroProd.cat || p.cat === filtroProd.cat) && (!q || normal(`${p.nombre} ${p.marca}`).includes(q)));
    tbody.innerHTML = l.length ? l.map((p) => {
      const off = Tienda.descuento(p);
      return `<tr>
        <td><div class="adm-prod"><span class="adm-mini">${visual(p)}</span><div><b>${esc(p.nombre)}</b><small>${esc(p.marca)}${p.fotos && p.fotos.length ? ` · ${p.fotos.length} ${p.fotos.length === 1 ? "foto" : "fotos"}` : " · sin fotos"}</small></div></div></td>
        <td>${esc((Tienda.categoria(p.cat) || {}).nombre || "—")}</td>
        <td><b>${fmt(p.precio)}</b>${off ? `<small><s>${fmt(p.antes)}</s> <span class="adm-off">-${off}%</span></small>` : ""}</td>
        <td><input class="adm-stock" type="number" min="0" value="${p.stock}" data-stock="${esc(p.id)}" aria-label="Stock de ${esc(p.nombre)}"></td>
        <td class="adm-acc"><a class="btn btn--ghost btn--sm" href="index.html#/producto/${esc(p.id)}" target="_blank" rel="noopener">Ver</a><button class="btn btn--ghost btn--sm" data-editar="${esc(p.id)}">Editar</button><button class="btn btn--ghost btn--sm adm-borrar" data-borrar="${esc(p.id)}">Eliminar</button></td>
      </tr>`;
    }).join("") : `<tr><td colspan="5" class="adm-vacio">No hay productos con ese filtro.</td></tr>`;
  };
  pintar();
  $(".adm-buscar input", el).addEventListener("input", (e) => { filtroProd.q = e.target.value; pintar(); });
  $(".adm-barra__sel select", el).addEventListener("change", (e) => { filtroProd.cat = e.target.value; pintar(); });
  $("[data-nuevo]", el).addEventListener("click", () => editarProducto(null));
  tbody.addEventListener("change", (e) => {
    const id = e.target.dataset.stock; if (!id) return;
    const n = Math.max(0, Math.round(+e.target.value || 0));
    guardarOAvisar(Tienda.guardarProductos(Tienda.productos().map((p) => (p.id === id ? { ...p, stock: n } : p))), "Stock actualizado.");
  });
  tbody.addEventListener("click", (e) => {
    const ed = e.target.closest("[data-editar]"); if (ed) return editarProducto(ed.dataset.editar);
    const bo = e.target.closest("[data-borrar]");
    if (bo) {
      const p = Tienda.producto(bo.dataset.borrar);
      if (!confirm(`¿Eliminar "${p.nombre}" de la tienda?`)) return;
      Tienda.guardarProductos(Tienda.productos().filter((x) => x.id !== p.id));
      Tienda.guardarCarrito(Tienda.carrito().filter((l) => l.id !== p.id));
      aviso(`Eliminaste ${p.nombre}.`); pintar();
    }
  });
};

function editarProducto(id) {
  const p = id ? Tienda.producto(id) : { nombre: "", marca: "Morada", cat: Tienda.categorias()[0].id, arte: "sofa", precio: "", stock: 1, colores: [], tam: "Mediano", desc: "", specs: {}, medidas: "", garantia: "1 año", entrega: 5, fotos: [] };
  let fotos = [...(p.fotos || [])];
  const cats = Tienda.categorias();
  const elegidos = (p.colores || []).map((x) => x.n);
  abrirDialogo(`<h2>${id ? "Editar producto" : "Nuevo producto"}</h2>
    <div class="adm-form">
      <div class="adm-form__grid">
        ${campo("nombre", "Nombre", p.nombre, "required maxlength=80")}
        ${campo("marca", "Marca", p.marca, "required maxlength=40")}
        <label class="campo"><span>Categoría</span><select name="cat">${cats.map((c) => `<option value="${c.id}" ${p.cat === c.id ? "selected" : ""}>${esc(c.nombre)}</option>`).join("")}</select></label>
        <label class="campo"><span>Tamaño</span><select name="tam">${["Chico", "Mediano", "Grande"].map((t) => `<option ${p.tam === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
        ${campo("precio", "Precio de venta ($)", p.precio, 'type="number" min="1" step="1" required')}
        ${campo("antes", "Precio anterior ($, opcional)", p.antes || "", 'type="number" min="1" step="1"')}
        ${campo("stock", "Stock", p.stock, 'type="number" min="0" step="1" required')}
        ${campo("entrega", "Días de entrega", p.entrega, 'type="number" min="0" step="1" required')}
        ${campo("medidas", "Medidas", p.medidas, 'placeholder="Ej: 220 × 95 × 85 cm"')}
        ${campo("garantia", "Garantía", p.garantia)}
      </div>
      <p class="adm-ayuda">Si cargás un precio anterior mayor al de venta, la tienda muestra el descuento y la etiqueta OFERTA.</p>
      <fieldset class="adm-colores"><legend>Colores</legend>${Object.entries(COLOR).map(([k, c]) => `<label><input type="checkbox" name="colores" value="${k}" ${elegidos.includes(c.n) ? "checked" : ""}><i style="background:${c.h}"></i>${c.n}</label>`).join("")}</fieldset>
      <label class="campo"><span>Descripción</span><textarea name="desc" rows="3" maxlength="600">${esc(p.desc)}</textarea></label>
      <label class="campo"><span>Características técnicas</span><textarea name="specs" rows="4" placeholder="Una por línea, por ejemplo:&#10;Material: Tela antimanchas">${esc(Object.entries(p.specs || {}).map(([k, v]) => `${k}: ${v}`).join("\n"))}</textarea></label>
      <div class="adm-fotos">
        <p class="adm-fotos__tit">Fotos</p>
        <div class="adm-fotos__lista"></div>
        <label class="btn btn--ghost btn--sm adm-subir">Subir fotos<input type="file" accept="image/*" multiple hidden></label>
        <p class="adm-ayuda">Sin fotos se usa el dibujo: <select name="arte" aria-label="Dibujo">${ARTES.map((a) => `<option ${p.arte === a ? "selected" : ""}>${a}</option>`).join("")}</select>. Las fotos se achican solas para que la página cargue rápido.</p>
      </div>
    </div>
    ${pieDialogo(id ? "Guardar cambios" : "Crear producto")}`,
    (fd) => {
      const precio = Math.round(+fd.get("precio")); const antes = Math.round(+fd.get("antes")) || 0;
      const specs = {};
      String(fd.get("specs")).split("\n").forEach((l) => { const i = l.indexOf(":"); if (i > 0) { const k = l.slice(0, i).trim(); const v = l.slice(i + 1).trim(); if (k && v) specs[k] = v; } });
      const datos = {
        nombre: String(fd.get("nombre")).trim(), marca: String(fd.get("marca")).trim(), cat: fd.get("cat"), tam: fd.get("tam"), arte: fd.get("arte"),
        precio, antes: antes > precio ? antes : undefined, stock: Math.max(0, Math.round(+fd.get("stock"))), entrega: Math.max(0, Math.round(+fd.get("entrega"))),
        medidas: String(fd.get("medidas")).trim(), garantia: String(fd.get("garantia")).trim(), desc: String(fd.get("desc")).trim(), specs,
        colores: fd.getAll("colores").map((k) => COLOR[k]), fotos,
      };
      const lista = Tienda.productos();
      const nueva = id ? lista.map((x) => (x.id === id ? { ...x, ...datos } : x))
        : [{ id: idUnico(datos.nombre, lista.map((x) => x.id)), v: 0, d: 0, r: 0, n: 0, ...datos }, ...lista];
      if (!guardarOAvisar(Tienda.guardarProductos(nueva), id ? "Guardaste los cambios." : `Creaste ${datos.nombre}.`)) return false;
      mostrar();
    },
    (form) => {
      const cont = $(".adm-fotos__lista", form);
      const pintarFotos = () => {
        cont.innerHTML = fotos.length ? fotos.map((f, i) => `<figure><img src="${esc(f)}" alt="Foto ${i + 1}"><button type="button" data-quitar-foto="${i}" aria-label="Quitar foto ${i + 1}">${ICONO.cerrar}</button>${i === 0 ? "<figcaption>Principal</figcaption>" : `<button type="button" class="adm-fotos__principal" data-principal="${i}">Hacer principal</button>`}</figure>`).join("") : `<p class="adm-vacio">Sin fotos todavía.</p>`;
      };
      pintarFotos();
      cont.addEventListener("click", (e) => {
        const q = e.target.closest("[data-quitar-foto]"); if (q) { fotos.splice(+q.dataset.quitarFoto, 1); pintarFotos(); }
        const pr = e.target.closest("[data-principal]"); if (pr) { const [f] = fotos.splice(+pr.dataset.principal, 1); fotos.unshift(f); pintarFotos(); }
      });
      $(".adm-subir input", form).addEventListener("change", async (e) => {
        for (const f of e.target.files) { try { fotos.push(await achicarFoto(f)); } catch { aviso(`No se pudo leer ${f.name}.`); } }
        e.target.value = ""; pintarFotos();
      });
    });
}

// ——— Categorías
VISTAS.categorias = (el) => {
  const cats = Tienda.categorias(); const prods = Tienda.productos();
  el.innerHTML = `<div class="adm-barra"><p class="adm-ayuda">Las categorías arman el menú y las tarjetas del inicio.</p><button class="btn btn--ink" data-nueva>+ Nueva categoría</button></div>
    ${GRUPOS.map((g) => `<section class="adm-caja"><div class="adm-caja__head"><h2>${esc(g.nombre)}</h2></div>
      <ul class="adm-lista">${cats.filter((c) => c.grupo === g.id).map((c) => { const n = prods.filter((p) => p.cat === c.id).length; return `<li><span class="adm-mini">${arte(c.arte)}</span><span>${esc(c.nombre)}</span><span class="adm-gris">${n} ${n === 1 ? "producto" : "productos"}</span><button class="btn btn--ghost btn--sm" data-editar="${c.id}">Editar</button><button class="btn btn--ghost btn--sm adm-borrar" data-borrar="${c.id}" ${n ? "disabled title=\"Mové o eliminá sus productos primero\"" : ""}>Eliminar</button></li>`; }).join("") || `<li class="adm-vacio">Sin categorías.</li>`}</ul></section>`).join("")}`;
  const editar = (cid) => {
    const c = cid ? Tienda.categoria(cid) : { nombre: "", grupo: GRUPOS[0].id, arte: "sofa" };
    let imagen = c.imagen || "";
    abrirDialogo(`<h2>${cid ? "Editar categoría" : "Nueva categoría"}</h2><div class="adm-form">
      ${campo("nombre", "Nombre", c.nombre, "required maxlength=40")}
      <label class="campo"><span>Sección del menú</span><select name="grupo">${GRUPOS.map((g) => `<option value="${g.id}" ${c.grupo === g.id ? "selected" : ""}>${esc(g.nombre)}</option>`).join("")}</select></label>
      <label class="campo"><span>Dibujo</span><select name="arte">${ARTES.map((a) => `<option ${c.arte === a ? "selected" : ""}>${a}</option>`).join("")}</select></label>
      <div class="adm-fotos"><p class="adm-fotos__tit">Foto de la tarjeta (opcional)</p><div class="adm-fotos__lista"></div><label class="btn btn--ghost btn--sm adm-subir">Subir foto<input type="file" accept="image/*" hidden></label></div></div>${pieDialogo()}`,
    (fd) => {
      const datos = { nombre: String(fd.get("nombre")).trim(), grupo: fd.get("grupo"), arte: fd.get("arte"), imagen };
      const l = Tienda.categorias();
      const nueva = cid ? l.map((x) => (x.id === cid ? { ...x, ...datos } : x)) : [...l, { id: idUnico(datos.nombre, l.map((x) => x.id)), ...datos }];
      if (!guardarOAvisar(Tienda.guardarCategorias(nueva), "Categoría guardada.")) return false;
      mostrar();
    },
    (form) => {
      const cont = $(".adm-fotos__lista", form);
      const pintar = () => { cont.innerHTML = imagen ? `<figure><img src="${esc(imagen)}" alt="Foto de la categoría"><button type="button" data-quitar-foto aria-label="Quitar foto">${ICONO.cerrar}</button></figure>` : `<p class="adm-vacio">Sin foto: se usa el dibujo.</p>`; };
      pintar();
      cont.addEventListener("click", (e) => { if (e.target.closest("[data-quitar-foto]")) { imagen = ""; pintar(); } });
      $(".adm-subir input", form).addEventListener("change", async (e) => { const f = e.target.files[0]; if (!f) return; try { imagen = await achicarFoto(f, 700); pintar(); } catch { aviso("No se pudo leer la imagen."); } });
    });
  };
  $("[data-nueva]", el).addEventListener("click", () => editar(null));
  el.addEventListener("click", (e) => {
    const ed = e.target.closest("[data-editar]"); if (ed) editar(ed.dataset.editar);
    const bo = e.target.closest("[data-borrar]");
    if (bo && confirm("¿Eliminar esta categoría?")) { Tienda.guardarCategorias(Tienda.categorias().filter((c) => c.id !== bo.dataset.borrar)); aviso("Categoría eliminada."); mostrar(); }
  });
};

// ——— Ofertas y cupones
VISTAS.descuentos = (el) => {
  const prods = Tienda.productos(); const cupones = Tienda.cupones();
  const conOff = prods.filter((p) => Tienda.descuento(p));
  el.innerHTML = `<section class="adm-caja"><div class="adm-caja__head"><h2>Poner un producto en oferta</h2></div>
      <form class="adm-oferta">
        <label class="campo"><span>Producto</span><select name="id">${prods.map((p) => `<option value="${esc(p.id)}">${esc(p.nombre)} · ${fmt(p.antes || p.precio)}</option>`).join("")}</select></label>
        <label class="campo"><span>Descuento (%)</span><input name="pct" type="number" min="1" max="90" value="15" required></label>
        <button class="btn btn--ink">Aplicar</button>
      </form>
      <p class="adm-ayuda">La tienda muestra el precio anterior tachado, el porcentaje y la etiqueta OFERTA desde 15%.</p>
      ${conOff.length ? `<ul class="adm-lista">${conOff.map((p) => `<li><span class="adm-mini">${visual(p)}</span><span>${esc(p.nombre)}</span><span><s class="adm-gris">${fmt(p.antes)}</s> <b>${fmt(p.precio)}</b></span><span class="adm-off">-${Tienda.descuento(p)}%</span><button class="btn btn--ghost btn--sm" data-sacar="${esc(p.id)}">Quitar oferta</button></li>`).join("")}</ul>` : `<p class="adm-vacio">No hay productos en oferta.</p>`}
    </section>
    <section class="adm-caja"><div class="adm-caja__head"><h2>Cupones</h2></div>
      <form class="adm-cupon">
        ${campo("codigo", "Código", "", 'required maxlength="20" placeholder="Ej: VERANO15" autocapitalize="characters"')}
        <label class="campo"><span>Tipo</span><select name="tipo"><option value="porcentaje">Porcentaje</option><option value="monto">Monto fijo</option><option value="envio">Envío gratis</option></select></label>
        ${campo("valor", "Valor", "10", 'type="number" min="0"')}
        <button class="btn btn--ink">Crear cupón</button>
      </form>
      <table class="adm-tabla"><thead><tr><th>Código</th><th>Beneficio</th><th>Activo</th><th><span class="sr">Acciones</span></th></tr></thead><tbody>
      ${cupones.map((c, i) => `<tr><td><b>${esc(c.codigo)}</b></td><td>${c.tipo === "envio" ? "Envío gratis" : c.tipo === "porcentaje" ? `${c.valor}% de descuento` : `${fmt(c.valor)} de descuento`}</td><td><label class="switch"><input type="checkbox" data-activo="${i}" ${c.activo ? "checked" : ""}><span class="sr">Cupón activo</span></label></td><td class="adm-acc"><button class="btn btn--ghost btn--sm adm-borrar" data-borrar-cupon="${i}">Eliminar</button></td></tr>`).join("")}
      </tbody></table>
    </section>
    <section class="adm-caja"><div class="adm-caja__head"><h2>Combos</h2></div>
      <ul class="adm-lista">${Tienda.combos().map((cb) => `<li><span>${esc(cb.nombre)}</span><span class="adm-gris">${cb.productos.map((x) => esc((Tienda.producto(x) || { nombre: "producto eliminado" }).nombre)).join(" + ")}</span><span class="adm-off">-${cb.descuento}%</span></li>`).join("")}</ul>
      <p class="adm-ayuda">El descuento del combo se aplica solo cuando el cliente lleva todos los productos.</p>
    </section>`;
  $(".adm-oferta", el).addEventListener("submit", (e) => {
    e.preventDefault(); const fd = new FormData(e.target); const pct = Math.min(90, Math.max(1, +fd.get("pct")));
    const l = Tienda.productos().map((p) => { if (p.id !== fd.get("id")) return p; const base = p.antes || p.precio; return { ...p, antes: base, precio: Math.round((base * (100 - pct)) / 100 / 100) * 100 }; });
    guardarOAvisar(Tienda.guardarProductos(l), "Oferta aplicada."); mostrar();
  });
  $(".adm-cupon", el).addEventListener("submit", (e) => {
    e.preventDefault(); const fd = new FormData(e.target); const codigo = String(fd.get("codigo")).trim().toUpperCase().replace(/\s+/g, "");
    const l = Tienda.cupones(); if (l.some((c) => c.codigo === codigo)) return aviso("Ya existe un cupón con ese código.");
    l.push({ codigo, tipo: fd.get("tipo"), valor: Math.max(0, +fd.get("valor") || 0), activo: true });
    guardarOAvisar(Tienda.guardarCupones(l), `Creaste el cupón ${codigo}.`); mostrar();
  });
  el.addEventListener("click", (e) => {
    const s = e.target.closest("[data-sacar]");
    if (s) { Tienda.guardarProductos(Tienda.productos().map((p) => { if (p.id !== s.dataset.sacar) return p; const { antes, ...resto } = p; return { ...resto, precio: antes }; })); aviso("Quitaste la oferta."); mostrar(); }
    const bc = e.target.closest("[data-borrar-cupon]");
    if (bc && confirm("¿Eliminar este cupón?")) { const l = Tienda.cupones(); l.splice(+bc.dataset.borrarCupon, 1); Tienda.guardarCupones(l); aviso("Cupón eliminado."); mostrar(); }
  });
  el.addEventListener("change", (e) => { const i = e.target.dataset.activo; if (i !== undefined) { const l = Tienda.cupones(); l[+i].activo = e.target.checked; Tienda.guardarCupones(l); aviso(e.target.checked ? "Cupón activado." : "Cupón pausado."); } });
};

// ——— Pedidos
let filtroPed = "";
VISTAS.pedidos = (el) => {
  const pedidos = Tienda.pedidos().filter((p) => !filtroPed || p.estado === filtroPed);
  el.innerHTML = `<div class="adm-barra"><div class="seg" role="radiogroup" aria-label="Filtrar por estado">${[{ id: "", nombre: "Todos" }, ...ESTADOS].map((x) => `<label><input type="radio" name="f" value="${x.id}" ${filtroPed === x.id ? "checked" : ""}><span>${esc(x.nombre)}</span></label>`).join("")}</div></div>
    ${pedidos.length ? `<div class="adm-pedidos">${pedidos.map((p) => `<details class="adm-caja adm-pedido">
      <summary><b>${esc(p.numero)}</b><span>${fechaCorta(p.fecha)}</span><span>${esc(p.cliente.nombre)}</span><b>${fmt(p.totales.total)}</b><span class="estado estado--${p.estado}">${esc((ESTADOS.find((x) => x.id === p.estado) || {}).nombre)}</span></summary>
      <div class="adm-pedido__det">
        <div><h3>Productos</h3><ul>${p.items.map((i) => `<li>${esc(i.nombre)}${i.color ? ` · ${esc(i.color)}` : ""} × ${i.cant}<b>${fmt(i.precio * i.cant)}</b></li>`).join("")}</ul>
          <p class="adm-gris">Productos ${fmt(p.totales.subtotal)} · Descuentos ${fmt(p.totales.descuentos)} · Envío ${p.totales.envio ? fmt(p.totales.envio) : "gratis"}</p></div>
        <div><h3>Cliente</h3><p>${esc(p.cliente.nombre)}<br>${esc(p.cliente.email)}<br>${esc(p.cliente.tel)}</p>
          <h3>Entrega</h3><p>${p.entrega.metodo === "retiro" ? "Retira en el local" : esc(p.entrega.direccion)}</p>
          <h3>Pago</h3><p>${esc(PAGOS_NOMBRE[p.pago.medio] || p.pago.medio)}${p.pago.cuotas > 1 ? ` en ${p.pago.cuotas} cuotas` : ""}</p></div>
        <div><h3>Estado</h3><label class="campo"><span class="sr">Estado del pedido</span><select data-estado="${esc(p.numero)}">${ESTADOS.map((x) => `<option value="${x.id}" ${p.estado === x.id ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}</select></label>
          <a class="btn btn--ghost btn--sm" href="https://wa.me/${esc(String(p.cliente.tel).replace(/\D/g, ""))}" target="_blank" rel="noopener">${ICONO.whatsapp} Escribirle</a></div>
      </div></details>`).join("")}</div>`
      : `<p class="adm-vacio adm-caja">${filtroPed ? "No hay pedidos en este estado." : "Todavía no hay pedidos. Hacé una compra de prueba en la tienda y aparece acá."}</p>`}`;
  el.addEventListener("change", (e) => {
    if (e.target.name === "f") { filtroPed = e.target.value; mostrar(); return; }
    const n = e.target.dataset.estado; if (!n) return;
    Tienda.guardarPedidos(Tienda.pedidos().map((p) => (p.numero === n ? { ...p, estado: e.target.value } : p)));
    aviso(`El pedido ${n} pasó a "${ESTADOS.find((x) => x.id === e.target.value).nombre}".`); mostrar();
  });
};

// ——— Clientes
VISTAS.clientes = (el) => {
  const mapa = {};
  Tienda.pedidos().forEach((p) => {
    const k = normal(p.cliente.email);
    const c = mapa[k] || (mapa[k] = { ...p.cliente, pedidos: 0, total: 0, ultimo: p.fecha });
    c.pedidos++; c.total += p.totales.total; if (p.fecha > c.ultimo) c.ultimo = p.fecha;
  });
  const clientes = Object.values(mapa).sort((a, b) => b.total - a.total);
  const subs = leer("suscriptos", []); const consultas = leer("consultas", []);
  el.innerHTML = `<section class="adm-caja"><div class="adm-caja__head"><h2>Clientes que compraron</h2><span class="adm-gris">${clientes.length}</span></div>
      ${clientes.length ? `<div class="tabla-scroll"><table class="adm-tabla"><thead><tr><th>Nombre</th><th>Contacto</th><th>Pedidos</th><th>Total comprado</th><th>Última compra</th></tr></thead><tbody>${clientes.map((c) => `<tr><td><b>${esc(c.nombre)}</b></td><td>${esc(c.email)}<small>${esc(c.tel)}</small></td><td>${c.pedidos}</td><td>${fmt(c.total)}</td><td>${fechaCorta(c.ultimo)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="adm-vacio">Todavía no hay compras.</p>`}
    </section>
    <div class="adm-2col">
      <section class="adm-caja"><div class="adm-caja__head"><h2>Consultas del formulario</h2><span class="adm-gris">${consultas.length}</span></div>
        ${consultas.length ? `<ul class="adm-consultas">${consultas.map((c) => `<li><b>${esc(c.nombre)}</b> <span class="adm-gris">${esc(c.contacto)} · ${fechaCorta(c.fecha)}</span><p>${esc(c.mensaje)}</p></li>`).join("")}</ul>` : `<p class="adm-vacio">Sin consultas.</p>`}
      </section>
      <section class="adm-caja"><div class="adm-caja__head"><h2>Suscriptos a ofertas</h2><span class="adm-gris">${subs.length}</span></div>
        ${subs.length ? `<ul class="adm-subs">${subs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : `<p class="adm-vacio">Nadie se suscribió todavía.</p>`}
      </section>
    </div>`;
};

// ——— Banners
VISTAS.banners = (el) => {
  const cfg = Tienda.config(); let imagen = cfg.banner.imagen || "";
  el.innerHTML = `<section class="adm-caja"><div class="adm-caja__head"><h2>Banner principal del inicio</h2><a href="index.html" target="_blank" rel="noopener">Ver en la tienda</a></div>
    <form class="adm-banner">
      <div class="adm-banner__prev"></div>
      <div class="adm-form">
        ${campo("titulo", "Título", cfg.banner.titulo, "required maxlength=60")}
        <label class="campo"><span>Texto</span><textarea name="texto" rows="3" maxlength="200">${esc(cfg.banner.texto)}</textarea></label>
        <div class="adm-banner__img"><label class="btn btn--ghost btn--sm adm-subir">Subir imagen<input type="file" accept="image/*" hidden></label><button type="button" class="btn btn--ghost btn--sm" data-quitar-img>Usar la ilustración</button></div>
        <p class="adm-ayuda">Una foto horizontal de un ambiente queda mejor. Se achica sola a 1600 px de ancho.</p>
        <button class="btn btn--ink">Guardar banner</button>
      </div>
    </form></section>`;
  const prev = $(".adm-banner__prev", el); const form = $(".adm-banner", el);
  const pintar = () => {
    prev.innerHTML = `${imagen ? `<img src="${esc(imagen)}" alt="">` : `<div class="adm-banner__ilus">${ESCENA_ADMIN}</div>`}<div class="adm-banner__txt"><b>${esc(form.titulo.value)}</b><span>${esc(form.texto.value)}</span></div>`;
    $("[data-quitar-img]", el).hidden = !imagen;
  };
  pintar();
  form.addEventListener("input", pintar);
  $(".adm-subir input", el).addEventListener("change", async (e) => { const f = e.target.files[0]; if (!f) return; try { imagen = await achicarFoto(f, 1600); pintar(); } catch { aviso("No se pudo leer la imagen."); } });
  $("[data-quitar-img]", el).addEventListener("click", () => { imagen = ""; pintar(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault(); const fd = new FormData(form);
    const guardado = leer("config", {});
    guardarOAvisar(Tienda.guardarConfig({ ...guardado, banner: { titulo: String(fd.get("titulo")).trim(), texto: String(fd.get("texto")).trim(), imagen } }), "Banner guardado.");
  });
};
const ESCENA_ADMIN = `<svg viewBox="0 0 200 120" aria-hidden="true"><rect width="200" height="120" fill="#EFEDE9"/><g transform="translate(40 20) scale(.6)">${ARTE.sofa}</g></svg>`;

// ——— Datos de la tienda
VISTAS.ajustes = (el) => {
  const c = Tienda.config();
  el.innerHTML = `<form class="adm-caja adm-form adm-ajustes">
      <h2>Datos de contacto</h2>
      <div class="adm-form__grid">
        ${campo("tienda", "Nombre de la tienda", c.tienda, "required maxlength=40")}
        ${campo("telefono", "Teléfono", c.telefono, "required")}
        ${campo("whatsapp", "WhatsApp (con código de país, sin espacios)", c.whatsapp, 'required inputmode="numeric" pattern="[0-9]{10,15}" title="Solo números, por ejemplo 5491123456789"')}
        ${campo("email", "Email", c.email, 'type="email" required')}
        ${campo("direccion", "Dirección", c.direccion, "required")}
        ${campo("horarios", "Horarios", c.horarios)}
      </div>
      <label class="campo"><span>Descripción del pie de página</span><textarea name="descripcion" rows="2" maxlength="200">${esc(c.descripcion)}</textarea></label>
      <h2>Ventas</h2>
      <div class="adm-form__grid">
        ${campo("cuotas", "Cuotas sin interés", c.cuotas, 'type="number" min="1" max="24" required')}
        ${campo("envioGratisDesde", "Envío gratis desde ($)", c.envioGratisDesde, 'type="number" min="0" step="1000" required')}
      </div>
      <h2>Redes sociales</h2>
      <div class="adm-form__grid">
        ${campo("instagram", "Instagram", c.redes.instagram, 'type="url" placeholder="https://www.instagram.com/tu-tienda"')}
        ${campo("facebook", "Facebook", c.redes.facebook, 'type="url"')}
        ${campo("tiktok", "TikTok", c.redes.tiktok, 'type="url"')}
      </div>
      <p class="adm-ayuda">Dejá vacía una red para ocultar su ícono.</p>
      <div class="adm-dialogo__pie"><button class="btn btn--ink">Guardar datos</button></div>
    </form>
    <section class="adm-caja adm-peligro"><div><h2>Volver a los datos de ejemplo</h2><p class="adm-ayuda">Borra los productos, categorías, cupones, banners y datos que cambiaste en este navegador. Los pedidos no se tocan.</p></div><button class="btn btn--ghost adm-borrar" data-restaurar>Restaurar</button></section>`;
  $(".adm-ajustes", el).addEventListener("submit", (e) => {
    e.preventDefault(); if (!e.target.reportValidity()) return;
    const fd = new FormData(e.target); const g = leer("config", {});
    const red = (k) => { const v = String(fd.get(k)).trim(); return /^https:\/\//.test(v) ? v : ""; };
    guardarOAvisar(Tienda.guardarConfig({ ...g,
      tienda: String(fd.get("tienda")).trim(), telefono: String(fd.get("telefono")).trim(), whatsapp: String(fd.get("whatsapp")).replace(/\D/g, ""),
      email: String(fd.get("email")).trim(), direccion: String(fd.get("direccion")).trim(), horarios: String(fd.get("horarios")).trim(),
      descripcion: String(fd.get("descripcion")).trim(), cuotas: Math.max(1, Math.round(+fd.get("cuotas"))), envioGratisDesde: Math.max(0, Math.round(+fd.get("envioGratisDesde"))),
      redes: { instagram: red("instagram"), facebook: red("facebook"), tiktok: red("tiktok") },
    }), "Guardaste los datos de la tienda.");
  });
  $("[data-restaurar]", el).addEventListener("click", () => {
    if (!confirm("¿Volver a los datos de ejemplo? Se pierden los cambios hechos en el panel.")) return;
    ["productos", "categorias", "cupones", "config"].forEach((k) => localStorage.removeItem(CLAVE + k));
    aviso("Listo, volviste a los datos de ejemplo."); mostrar();
  });
};
