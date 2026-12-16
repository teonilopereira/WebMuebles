// Mi lista: panel lateral con los productos elegidos.

const listaBtn = document.querySelector(".list-btn");
const cuenta = document.querySelector(".list-btn__count");
const drawer = document.querySelector(".drawer");
const items = document.querySelector(".drawer__items");
const vacio = document.querySelector(".drawer__empty");
const pie = document.querySelector(".drawer__foot");
const total = document.querySelector(".drawer__total");
const msg = document.querySelector(".drawer__msg");
const enLista = () => estado.lista.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(Boolean);

function alternar(id) {
  const i = estado.lista.indexOf(id);
  if (i >= 0) estado.lista.splice(i, 1);
  else {
    estado.lista.push(id);
    listaBtn.classList.remove("is-bump");
    void listaBtn.offsetWidth;
    listaBtn.classList.add("is-bump");
  }
  guardarLista();
  render();
  pintarLista();
}
function pintarLista() {
  const prods = enLista();
  cuenta.textContent = prods.length;
  items.innerHTML = prods.map((p) => `<li><span class="mini">${arte(p.arte)}</span><span>${esc(p.nombre)}<small>${fmt(p.precio)}</small></span><button class="rm" type="button" data-id="${p.id}">Quitar</button></li>`).join("");
  vacio.hidden = prods.length > 0;
  pie.hidden = prods.length === 0;
  total.innerHTML = `<span>Total de referencia</span><span>${fmt(prods.reduce((s, p) => s + p.precio, 0))}</span>`;
  msg.textContent = "";
}
function abrirLista() {
  drawer.hidden = false;
  listaBtn.setAttribute("aria-expanded", "true");
  drawer.querySelector(".drawer__close").focus();
}
function cerrarLista() {
  drawer.hidden = true;
  listaBtn.setAttribute("aria-expanded", "false");
  listaBtn.focus();
}
listaBtn.addEventListener("click", abrirLista);
drawer.querySelector(".drawer__close").addEventListener("click", cerrarLista);
drawer.addEventListener("click", (e) => { if (e.target === drawer) cerrarLista(); });
items.addEventListener("click", (e) => {
  const b = e.target.closest(".rm");
  if (b) alternar(b.dataset.id);
});
document.querySelector(".drawer__send").addEventListener("click", async () => {
  const texto = "Hola, quiero consultar por estos productos:\n" + enLista().map((p) => `• ${p.nombre} (${fmt(p.precio)})`).join("\n");
  try {
    await navigator.clipboard.writeText(texto);
    msg.textContent = "Consulta copiada. Pegala en WhatsApp o en un mail.";
  } catch {
    msg.textContent = "No se pudo copiar. Seleccioná la lista y copiala a mano.";
  }
});
