// Grilla "Comprá por ambiente".

const bento = document.querySelector(".bento");
bento.innerHTML = AMBIENTES.map((a) => {
  const n = PRODUCTOS.filter((p) => p.ambiente === a.id).length;
  return `<button type="button" class="tile" data-room="${a.id}"><span class="tile__art">${arte(a.arte)}</span><span class="tile__name">${a.nombre}</span><span class="tile__n">${n} ${n === 1 ? "producto" : "productos"}</span></button>`;
}).join("");
bento.addEventListener("click", (e) => {
  const t = e.target.closest(".tile");
  if (!t) return;
  filtrar({ tipo: "todo", ambiente: t.dataset.room });
  document.getElementById("catalogo").scrollIntoView({ behavior: suave() });
});

