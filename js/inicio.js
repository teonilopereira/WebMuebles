// Banda de electrodomésticos, formulario y arranque. Va último.

// Banda de electrodomésticos
document.querySelector(".electro__art").innerHTML = arte("heladera", "40 0 120 185") + arte("lavarropas", "38 6 124 172");

// Formulario de contacto: todavía sin servidor. Conectalo a tu email o a un servicio de formularios.
const form = document.querySelector(".form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const out = form.querySelector(".form__msg");
  if (!form.nombre.value.trim() || !form.contacto.value.trim()) {
    out.textContent = "Completá tu nombre y un email o teléfono para que podamos responderte.";
    return;
  }
  out.textContent = "Formulario de demostración: todavía no envía mensajes.";
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
pintarLista();
