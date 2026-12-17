// Estado de la tienda: productos, carrito, favoritos, comparador, pedidos y configuración.
// Todo se guarda en el navegador (localStorage). Para que los cambios del panel lleguen a todos
// los clientes hace falta conectar una base de datos; ver README.

const CLAVE = "morada-v2-";
const leer = (k, def) => { try { const v = localStorage.getItem(CLAVE + k); return v ? JSON.parse(v) : def; } catch { return def; } };
const guardar = (k, v) => { try { localStorage.setItem(CLAVE + k, JSON.stringify(v)); return true; } catch { return false; } };

const fmt = (n) => "$\u00a0" + Math.round(n).toLocaleString("es-AR");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const normal = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const Tienda = {
  // Catálogo (el panel puede reemplazarlo)
  productos() { return leer("productos", null) || PRODUCTOS_BASE; },
  guardarProductos(lista) { return guardar("productos", lista); },
  categorias() { return leer("categorias", null) || CATEGORIAS_BASE; },
  guardarCategorias(lista) { return guardar("categorias", lista); },
  combos() { return leer("combos", null) || COMBOS_BASE; },
  cupones() { return leer("cupones", null) || CUPONES_BASE; },
  guardarCupones(lista) { return guardar("cupones", lista); },
  config() { return { ...CONFIG_BASE, ...leer("config", {}), banner: { ...CONFIG_BASE.banner, ...(leer("config", {}).banner || {}) }, redes: { ...CONFIG_BASE.redes, ...(leer("config", {}).redes || {}) } }; },
  guardarConfig(cfg) { return guardar("config", cfg); },

  producto(id) { return this.productos().find((p) => p.id === id); },
  categoria(id) { return this.categorias().find((x) => x.id === id); },
  grupoDe(p) { return (this.categoria(p.cat) || {}).grupo; },
  descuento(p) { return p.antes && p.antes > p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0; },
  cuota(precio) { return precio / this.config().cuotas; },

  // Opiniones: las de ejemplo más las que dejan los clientes
  opiniones(id) { return [...(leer("opiniones", {})[id] || []), ...(OPINIONES_BASE[id] || [])]; },
  agregarOpinion(id, op) { const t = leer("opiniones", {}); (t[id] = t[id] || []).unshift(op); guardar("opiniones", t); },

  // Carrito: [{ id, cant, color }]
  carrito() { return leer("carrito", []).filter((l) => this.producto(l.id)); },
  guardarCarrito(c) { guardar("carrito", c); document.dispatchEvent(new CustomEvent("carrito")); },
  agregar(id, cant = 1, color) {
    const p = this.producto(id); if (!p || p.stock <= 0) return false;
    const c = this.carrito();
    const l = c.find((x) => x.id === id && (x.color || "") === (color || ""));
    if (l) l.cant = Math.min(l.cant + cant, p.stock); else c.push({ id, cant: Math.min(cant, p.stock), color: color || "" });
    this.guardarCarrito(c); return true;
  },
  cambiarCantidad(i, cant) {
    const c = this.carrito(); if (!c[i]) return;
    const p = this.producto(c[i].id);
    if (cant <= 0) c.splice(i, 1); else c[i].cant = Math.min(cant, p.stock);
    this.guardarCarrito(c);
  },
  cantidadCarrito() { return this.carrito().reduce((a, l) => a + l.cant, 0) },
  subtotal() { return this.carrito().reduce((a, l) => a + this.producto(l.id).precio * l.cant, 0) },

  // Cupones
  cupon() { return leer("cupon", ""); },
  aplicarCupon(codigo) {
    const cup = this.cupones().find((x) => x.activo && x.codigo === String(codigo).trim().toUpperCase());
    guardar("cupon", cup ? cup.codigo : ""); return cup || null;
  },
  quitarCupon() { guardar("cupon", ""); },
  descuentoCupon(subtotal) {
    const cup = this.cupones().find((x) => x.activo && x.codigo === this.cupon());
    if (!cup) return 0;
    if (cup.tipo === "porcentaje") return Math.round(subtotal * cup.valor / 100);
    if (cup.tipo === "monto") return Math.min(cup.valor, subtotal);
    return 0;
  },
  envioGratisPorCupon() { const cup = this.cupones().find((x) => x.activo && x.codigo === this.cupon()); return !!cup && cup.tipo === "envio"; },

  // Combos: si están todos sus productos en el carrito, se descuenta el porcentaje del combo
  descuentoCombos() {
    const c = this.carrito();
    return this.combos().reduce((tot, cb) => {
      const veces = Math.min(...cb.productos.map((id) => c.filter((l) => l.id === id).reduce((a, l) => a + l.cant, 0)));
      if (!veces || !isFinite(veces)) return tot;
      const precio = cb.productos.reduce((a, id) => a + (this.producto(id) || { precio: 0 }).precio, 0);
      return tot + Math.round(precio * cb.descuento / 100) * veces;
    }, 0);
  },
  totales(cp, metodo = "domicilio", pago = "") {
    const subtotal = this.subtotal();
    const combos = this.descuentoCombos();
    const cupon = this.descuentoCupon(subtotal - combos);
    const env = cp || metodo === "retiro" ? this.envio(cp, subtotal - combos - cupon, metodo) : null;
    const base = subtotal - combos - cupon;
    const transferencia = pago === "transferencia" ? Math.round(base * 0.1) : 0;
    return { subtotal, combos, cupon, envio: env, transferencia, total: base - transferencia + (env ? env.costo : 0) };
  },

  // Envío según código postal
  zona(cp) {
    const n = parseInt(String(cp).replace(/\D/g, ""), 10);
    if (!n || n < 1000 || n > 9999) return null;
    if (n < 1500) return { id: "caba", nombre: "Ciudad de Buenos Aires", costo: 15000, dias: [2, 4] };
    if (n < 2000) return { id: "gba", nombre: "Gran Buenos Aires", costo: 22000, dias: [3, 5] };
    return { id: "interior", nombre: "Interior del país", costo: 38000, dias: [5, 10] };
  },
  envio(cp, subtotal, metodo = "domicilio") {
    if (metodo === "retiro") return { costo: 0, texto: "Retiro en el local, sin cargo", dias: [1, 2] };
    const z = this.zona(cp); if (!z) return null;
    const gratis = this.envioGratisPorCupon() || (z.id !== "interior" && subtotal >= this.config().envioGratisDesde);
    return { costo: gratis ? 0 : z.costo, texto: z.nombre, dias: z.dias, gratis };
  },
  cp() { return leer("cp", ""); },
  guardarCp(cp) { guardar("cp", cp); },

  // Favoritos y comparador
  favoritos() { return leer("favoritos", []); },
  esFavorito(id) { return this.favoritos().includes(id); },
  alternarFavorito(id) {
    const f = this.favoritos(); const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.unshift(id);
    guardar("favoritos", f); document.dispatchEvent(new CustomEvent("favoritos")); return i < 0;
  },
  comparar() { return leer("comparar", []).filter((id) => this.producto(id)); },
  alternarComparar(id) {
    const c = this.comparar(); const i = c.indexOf(id);
    if (i >= 0) c.splice(i, 1); else { if (c.length >= 4) return "lleno"; c.push(id); }
    guardar("comparar", c); document.dispatchEvent(new CustomEvent("comparar")); return i < 0;
  },

  // Vistos recientemente (para recomendaciones)
  vistos() { return leer("vistos", []); },
  registrarVisto(id) { const v = this.vistos().filter((x) => x !== id); v.unshift(id); guardar("vistos", v.slice(0, 12)); },

  // Cliente y pedidos
  usuario() { return leer("usuario", null); },
  guardarUsuario(u) { guardar("usuario", u); document.dispatchEvent(new CustomEvent("usuario")); },
  pedidos() { return leer("pedidos", []); },
  guardarPedidos(l) { guardar("pedidos", l); },
  crearPedido(datos) {
    const pedidos = this.pedidos();
    const numero = "MO-" + String(10231 + pedidos.length);
    const items = this.carrito().map((l) => { const p = this.producto(l.id); return { id: p.id, nombre: p.nombre, precio: p.precio, cant: l.cant, color: l.color }; });
    const pedido = { numero, fecha: new Date().toISOString(), estado: "confirmado", items, ...datos };
    pedidos.unshift(pedido); this.guardarPedidos(pedidos);
    // Descuenta stock
    const prods = this.productos().map((p) => { const it = items.find((x) => x.id === p.id); return it ? { ...p, stock: Math.max(0, p.stock - it.cant), v: (p.v || 0) + it.cant } : p; });
    this.guardarProductos(prods);
    this.guardarCarrito([]); this.quitarCupon();
    return pedido;
  },
  pedido(numero) { return this.pedidos().find((p) => p.numero === String(numero).trim().toUpperCase()); },
};

const ESTADOS = [
  { id: "confirmado", nombre: "Confirmado" },
  { id: "preparando", nombre: "En preparación" },
  { id: "camino", nombre: "En camino" },
  { id: "entregado", nombre: "Entregado" },
];
