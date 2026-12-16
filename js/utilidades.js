// Formato de precios y escape de texto, usados por todos los archivos.

const fmt = (n) => "$\u00a0" + n.toLocaleString("es-AR");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
