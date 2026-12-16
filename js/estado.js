// Filtros elegidos y lista guardada en el navegador.

const estado = { tipo: "todo", ambiente: "todos", orden: "destacados", lista: cargarLista() };
function cargarLista() {
  try { return (JSON.parse(localStorage.getItem("morada-lista")) || []).filter((id) => PRODUCTOS.some((p) => p.id === id)); } catch { return []; }
}
function guardarLista() {
  try { localStorage.setItem("morada-lista", JSON.stringify(estado.lista)); } catch { /* sin almacenamiento */ }
}
