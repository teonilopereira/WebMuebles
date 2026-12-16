// Fichas de productos.

// Catálogo
const grid = document.querySelector(".grid");
const contador = document.querySelector(".catalog__count");
function render() {
  let lista = PRODUCTOS.filter((p) =>
    (estado.tipo === "todo" || p.tipo === estado.tipo) &&
    (estado.ambiente === "todos" || p.ambiente === estado.ambiente));
  if (estado.orden === "menor") lista = [...lista].sort((a, b) => a.precio - b.precio);
  if (estado.orden === "mayor") lista = [...lista].sort((a, b) => b.precio - a.precio);

  contador.textContent = `${lista.length} ${lista.length === 1 ? "producto" : "productos"}`;
  grid.innerHTML = lista.length ? lista.map((p) => {
    const en = estado.lista.includes(p.id);
    const tag = p.tag ? `<span class="item__tag${p.tag === "Más vendido" ? " item__tag--vino" : ""}">${esc(p.tag)}</span>` : "";
    const sw = p.colores ? `<div class="swatches" aria-label="${p.colores.length} colores">${p.colores.map((c) => `<i style="background:${esc(c)}"></i>`).join("")}</div>` : "";
    return `<li class="item" id="p-${p.id}" data-kind="${p.tipo}">
      <div class="item__art">${visual(p)}${tag}
        <button class="item__add" type="button" data-id="${p.id}" aria-pressed="${en}" aria-label="${en ? "Quitar" : "Agregar"} ${esc(p.nombre)} ${en ? "de" : "a"} mi lista">${en ? "En tu lista" : "Agregar a mi lista"}</button>
      </div>
      <div class="item__body">
        <div class="item__top"><h3>${esc(p.nombre)}</h3><span class="item__price">${fmt(p.precio)}</span></div>
        <p class="item__spec">${esc(p.spec)} · ${nombreAmbiente(p.ambiente)}</p>
        <p class="item__cuotas">${CUOTAS} cuotas de ${fmt(Math.round(p.precio / CUOTAS))}</p>
        ${sw}
      </div>
    </li>`;
  }).join("") : `<li class="empty">No hay productos con estos filtros. Probá con otro ambiente.</li>`;
}
grid.addEventListener("click", (e) => {
  const b = e.target.closest(".item__add");
  if (b) alternar(b.dataset.id);
});
