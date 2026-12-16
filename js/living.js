// Living de la portada con puntos sobre cada mueble.

// Los puntos se ubican en coordenadas del dibujo, así quedan sobre cada mueble en cualquier pantalla.
const escena = document.querySelector(".scene");
const dibujo = document.querySelector(".scene__art");
function ubicarPuntos() {
  const m = dibujo.getScreenCTM();
  const caja = escena.getBoundingClientRect();
  if (!m) return;
  const pt = dibujo.createSVGPoint();
  document.querySelectorAll(".spot").forEach((s) => {
    pt.x = +s.dataset.x; pt.y = +s.dataset.y;
    const p = pt.matrixTransform(m);
    const x = p.x - caja.left, y = p.y - caja.top;
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.hidden = x < 16 || y < 16 || x > caja.width - 16 || y > caja.height - 16;
  });
}
new ResizeObserver(ubicarPuntos).observe(escena);
const peek = document.querySelector(".peek");
let actual = null;
function cerrarPeek() {
  peek.hidden = true;
  document.querySelectorAll(".spot").forEach((o) => o.classList.remove("is-on"));
}
document.querySelectorAll(".spot").forEach((s) => s.addEventListener("click", () => {
  const p = PRODUCTOS.find((x) => x.id === s.dataset.product);
  if (!p) return;
  document.querySelectorAll(".spot").forEach((o) => o.classList.toggle("is-on", o === s));
  actual = p;
  peek.querySelector(".peek__art").innerHTML = visual(p);
  peek.querySelector(".peek__name").textContent = p.nombre;
  peek.querySelector(".peek__price").textContent = `${fmt(p.precio)} o ${CUOTAS} cuotas de ${fmt(Math.round(p.precio / CUOTAS))}`;
  peek.hidden = false;
}));
peek.querySelector(".peek__close").addEventListener("click", cerrarPeek);
peek.querySelector(".peek__go").addEventListener("click", () => {
  if (!actual) return;
  filtrar({ tipo: "todo", ambiente: "todos", orden: "destacados" });
  document.getElementById("orden").value = "destacados";
  const card = document.getElementById("p-" + actual.id);
  card.scrollIntoView({ behavior: suave(), block: "center" });
  card.classList.add("is-flash");
  setTimeout(() => card.classList.remove("is-flash"), 1800);
  card.querySelector(".item__add").focus({ preventScroll: true });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!drawer.hidden) cerrarLista();
  else if (!peek.hidden) cerrarPeek();
});
