// Morada: catálogo, living interactivo y lista de consulta.
// Para cambiar productos, editá PRODUCTOS. Los precios son de ejemplo.
// Si tenés fotos propias, guardalas en /img y poné su ruta en "foto" (por ejemplo foto: "img/sofa.jpg"):
// la ficha usa la foto en lugar de la ilustración.

const PRODUCTOS = [
  { id: "sofa-lagos", nombre: "Sofá Lagos", tipo: "mueble", ambiente: "living", arte: "sofa", spec: "3 cuerpos, tela antimanchas, 220 cm", precio: 1290000, colores: ["#B9A890", "#5B1F2B", "#4F6B4A"], tag: "Más vendido" },
  { id: "butaca-delta", nombre: "Butaca Delta", tipo: "mueble", ambiente: "living", arte: "butaca", spec: "Terciopelo y patas de paraíso", precio: 459000, colores: ["#5B1F2B", "#B9A890"] },
  { id: "lampara-arco", nombre: "Lámpara Arco", tipo: "mueble", ambiente: "living", arte: "lampara", spec: "Pantalla de lino, luz cálida", precio: 189000 },
  { id: "mesa-ratona-isla", nombre: "Mesa ratona Isla", tipo: "mueble", ambiente: "living", arte: "ratona", spec: "Roble macizo, 100 cm de diámetro", precio: 312000, colores: ["#C89B6D", "#4A301E"] },
  { id: "smart-tv-55", nombre: "Smart TV 55\" 4K", tipo: "electro", ambiente: "living", arte: "tv", spec: "Google TV, HDR10, Dolby Audio", precio: 1150000, tag: "Envío gratis" },
  { id: "mesa-parana", nombre: "Mesa Paraná", tipo: "mueble", ambiente: "comedor", arte: "mesa", spec: "Madera maciza, 6 personas", precio: 890000, colores: ["#C89B6D", "#4A301E"] },
  { id: "silla-norte", nombre: "Silla Norte (x2)", tipo: "mueble", ambiente: "comedor", arte: "silla", spec: "Asiento tapizado, patas de haya", precio: 248000, colores: ["#5B1F2B", "#B9A890", "#1C1B19"] },
  { id: "cama-bahia", nombre: "Cama Bahía Queen", tipo: "mueble", ambiente: "dormitorio", arte: "cama", spec: "Sommier pocket y respaldo tapizado", precio: 1480000, colores: ["#B9A890", "#5B1F2B"], tag: "Nuevo" },
  { id: "placard-costa", nombre: "Placard Costa", tipo: "mueble", ambiente: "dormitorio", arte: "placard", spec: "3 puertas, cajonera interna", precio: 720000, colores: ["#C89B6D", "#F1EDE7"] },
  { id: "heladera-no-frost", nombre: "Heladera No Frost 390 L", tipo: "electro", ambiente: "cocina", arte: "heladera", spec: "Inverter, eficiencia A, acero", precio: 1690000, tag: "Envío gratis" },
  { id: "cocina-4", nombre: "Cocina a gas 4 hornallas", tipo: "electro", ambiente: "cocina", arte: "cocina", spec: "Horno con grill, encendido eléctrico", precio: 780000 },
  { id: "microondas-25", nombre: "Microondas 25 L", tipo: "electro", ambiente: "cocina", arte: "microondas", spec: "Grill y 10 niveles de potencia", precio: 265000 },
  { id: "lavarropas-8", nombre: "Lavarropas 8 kg", tipo: "electro", ambiente: "lavadero", arte: "lavarropas", spec: "Carga frontal, 1200 rpm, inverter", precio: 1190000, tag: "Nuevo" },
  { id: "aire-3000", nombre: "Aire split 3000 fg", tipo: "electro", ambiente: "clima", arte: "aire", spec: "Frío y calor, inverter, instalado", precio: 1350000 },
];

const AMBIENTES = [
  { id: "living", nombre: "Living", arte: "sofa" },
  { id: "cocina", nombre: "Cocina", arte: "heladera" },
  { id: "comedor", nombre: "Comedor", arte: "mesa" },
  { id: "dormitorio", nombre: "Dormitorio", arte: "cama" },
  { id: "lavadero", nombre: "Lavadero", arte: "lavarropas" },
  { id: "clima", nombre: "Climatización", arte: "aire" },
];
const CUOTAS = 12;
