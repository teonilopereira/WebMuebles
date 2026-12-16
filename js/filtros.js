// Filtros del catálogo: tipo, ambiente y orden.

const chips = document.querySelector(".chips");
chips.innerHTML = [{ id: "todos", nombre: "Todos" }, ...AMBIENTES].map((a) =>
  `<button type="button" class="chip${a.id === "todos" ? " is-on" : ""}" data-room="${a.id}" aria-pressed="${a.id === "todos"}">${a.nombre}</button>`).join("");

function marcar(sel, attr, valor) {
  document.querySelectorAll(sel).forEach((b) => {
    const on = b.dataset[attr] === valor;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", on);
  });
}
function filtrar(cambios) {
  Object.assign(estado, cambios);
  marcar(".seg__btn", "kind", estado.tipo);
  marcar(".chip", "room", estado.ambiente);
  render();
}
const suave = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

document.querySelector(".seg").addEventListener("click", (e) => {
  const b = e.target.closest("[data-kind]");
  if (b) filtrar({ tipo: b.dataset.kind });
});
chips.addEventListener("click", (e) => {
  const b = e.target.closest("[data-room]");
  if (b) filtrar({ ambiente: b.dataset.room });
});
document.getElementById("orden").addEventListener("change", (e) => filtrar({ orden: e.target.value }));
document.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", () => filtrar({ tipo: a.dataset.jump, ambiente: "todos" })));
