// Datos de ejemplo de la tienda: categorías, productos, opiniones y configuración.
// El panel de administración (admin.html) guarda sus cambios encima de estos datos.
// Los precios, marcas y stock son de ejemplo.

const GRUPOS = [
  { id: "muebles", nombre: "Muebles" },
  { id: "electro", nombre: "Electrodomésticos" },
  { id: "tecno", nombre: "Tecnología" },
];

const CATEGORIAS_BASE = [
  { id: "sofas", grupo: "muebles", nombre: "Sofás y sillones", arte: "sofa" },
  { id: "camas", grupo: "muebles", nombre: "Camas y colchones", arte: "cama" },
  { id: "comedor", grupo: "muebles", nombre: "Mesas y sillas", arte: "mesa" },
  { id: "placares", grupo: "muebles", nombre: "Placares y roperos", arte: "placard" },
  { id: "escritorios", grupo: "muebles", nombre: "Escritorios", arte: "escritorio" },
  { id: "living", grupo: "muebles", nombre: "Muebles para living", arte: "rack" },
  { id: "cocina-muebles", grupo: "muebles", nombre: "Muebles para cocina", arte: "alacena" },
  { id: "heladeras", grupo: "electro", nombre: "Heladeras", arte: "heladera" },
  { id: "lavarropas", grupo: "electro", nombre: "Lavarropas", arte: "lavarropas" },
  { id: "cocinas", grupo: "electro", nombre: "Cocinas", arte: "cocina" },
  { id: "microondas", grupo: "electro", nombre: "Microondas", arte: "microondas" },
  { id: "televisores", grupo: "electro", nombre: "Televisores", arte: "tv" },
  { id: "aires", grupo: "electro", nombre: "Aires acondicionados", arte: "aire" },
  { id: "pequenos", grupo: "electro", nombre: "Pequeños electrodomésticos", arte: "cafetera" },
  { id: "notebooks", grupo: "tecno", nombre: "Notebooks", arte: "notebook" },
  { id: "celulares", grupo: "tecno", nombre: "Celulares", arte: "celular" },
  { id: "audio", grupo: "tecno", nombre: "Audio", arte: "parlante" },
];

const COLOR = {
  arena: { n: "Arena", h: "#C9BBA8" }, vino: { n: "Vino", h: "#5B1F2B" }, oliva: { n: "Oliva", h: "#4F6B4A" },
  roble: { n: "Roble", h: "#C89B6D" }, nogal: { n: "Nogal", h: "#4A301E" }, negro: { n: "Negro", h: "#1C1B19" },
  blanco: { n: "Blanco", h: "#F4F4F2" }, acero: { n: "Acero", h: "#B9BDC0" }, gris: { n: "Gris", h: "#8A8782" },
  azul: { n: "Azul", h: "#2F4A6B" },
};
const c = (...k) => k.map((x) => COLOR[x]);

// d: días desde el alta (para "Más nuevos"). v: unidades vendidas. r: calificación promedio.
const PRODUCTOS_BASE = [
  { id: "sofa-lagos", nombre: "Sofá Lagos 3 cuerpos", marca: "Morada", cat: "sofas", arte: "sofa", precio: 1290000, antes: 1590000, stock: 8, colores: c("arena", "vino", "oliva"), tam: "Grande", v: 412, d: 120, r: 4.8, n: 126,
    desc: "Un sofá profundo y cómodo para todos los días. Estructura de madera de eucalipto, almohadones de espuma de alta densidad con capa de pluma y tela antimanchas que se limpia con un paño húmedo.",
    specs: { Material: "Tela antimanchas", Estructura: "Eucalipto macizo", Relleno: "Espuma HD y pluma", Patas: "Metal negro" }, medidas: "220 × 95 × 85 cm", garantia: "5 años en estructura", entrega: 7 },
  { id: "sillon-delta", nombre: "Butaca Delta de terciopelo", marca: "Morada", cat: "sofas", arte: "butaca", precio: 459000, stock: 14, colores: c("vino", "arena"), tam: "Chico", v: 233, d: 60, r: 4.7, n: 58,
    desc: "Butaca envolvente tapizada en terciopelo, con patas de madera de paraíso. Ideal para un rincón de lectura.",
    specs: { Material: "Terciopelo", Patas: "Paraíso", Relleno: "Espuma HD" }, medidas: "78 × 80 × 92 cm", garantia: "1 año", entrega: 5 },
  { id: "sofa-cama-rio", nombre: "Sofá cama Río 2 plazas", marca: "Descanso", cat: "sofas", arte: "sofa", precio: 980000, antes: 1150000, stock: 3, colores: c("gris", "arena"), tam: "Mediano", v: 190, d: 20, r: 4.5, n: 41,
    desc: "Se abre en segundos y queda una cama de 2 plazas. Colchón de espuma incluido y brazos de guardado.",
    specs: { Material: "Chenille", Mecanismo: "Clic-clac", Colchón: "Espuma 12 cm" }, medidas: "190 × 92 × 88 cm", garantia: "2 años", entrega: 7 },
  { id: "cama-bahia", nombre: "Sommier y colchón Bahía Queen", marca: "Descanso", cat: "camas", arte: "cama", precio: 1480000, antes: 1850000, stock: 6, colores: c("arena", "gris"), tam: "Queen", v: 305, d: 10, r: 4.9, n: 211,
    desc: "Colchón de resortes pocket con pillow top y base de sommier reforzada. Firmeza media, ideal para dormir de costado o boca arriba.",
    specs: { Resortes: "Pocket independientes", Firmeza: "Media", Altura: "32 cm", Pillow: "Sí" }, medidas: "160 × 200 cm", garantia: "10 años", entrega: 4 },
  { id: "colchon-nube", nombre: "Colchón Nube 2 plazas", marca: "Descanso", cat: "camas", arte: "colchon", precio: 640000, stock: 22, colores: c("blanco"), tam: "2 plazas", v: 520, d: 200, r: 4.6, n: 340,
    desc: "Colchón de espuma viscoelástica que se adapta al cuerpo. Funda de tela desmontable y lavable.",
    specs: { Material: "Viscoelástica", Firmeza: "Media firme", Altura: "26 cm" }, medidas: "140 × 190 cm", garantia: "5 años", entrega: 3 },
  { id: "mesa-parana", nombre: "Mesa de comedor Paraná", marca: "Morada", cat: "comedor", arte: "mesa", precio: 890000, stock: 5, colores: c("roble", "nogal"), tam: "6 personas", v: 144, d: 90, r: 4.8, n: 37,
    desc: "Mesa de madera maciza con terminación natural al aceite. Entran seis personas cómodas.",
    specs: { Material: "Madera maciza", Terminación: "Aceite natural", Capacidad: "6 personas" }, medidas: "180 × 90 × 76 cm", garantia: "3 años", entrega: 10 },
  { id: "silla-norte", nombre: "Silla Norte (pack x2)", marca: "Morada", cat: "comedor", arte: "silla", precio: 248000, antes: 310000, stock: 30, colores: c("vino", "arena", "negro"), tam: "Estándar", v: 610, d: 150, r: 4.6, n: 98,
    desc: "Sillas con asiento tapizado y estructura de haya. Se venden de a dos.",
    specs: { Material: "Haya y tela", Unidades: "2", Peso: "4,5 kg c/u" }, medidas: "45 × 50 × 82 cm", garantia: "1 año", entrega: 5 },
  { id: "placard-costa", nombre: "Placard Costa 3 puertas", marca: "Morada", cat: "placares", arte: "placard", precio: 720000, stock: 7, colores: c("roble", "blanco"), tam: "Grande", v: 120, d: 45, r: 4.4, n: 29,
    desc: "Placard con barral, estantes y cajonera interna. Herrajes con cierre suave.",
    specs: { Material: "Melamina 18 mm", Puertas: "3 batientes", Cajones: "2" }, medidas: "150 × 55 × 200 cm", garantia: "2 años", entrega: 10 },
  { id: "escritorio-studio", nombre: "Escritorio Studio 120 cm", marca: "Morada", cat: "escritorios", arte: "escritorio", precio: 285000, antes: 340000, stock: 18, colores: c("roble", "negro"), tam: "Mediano", v: 270, d: 15, r: 4.7, n: 64,
    desc: "Escritorio con tapa de madera y estructura de hierro. Tiene pasacables y un cajón.",
    specs: { Tapa: "Madera enchapada", Estructura: "Hierro", Cajones: "1" }, medidas: "120 × 60 × 75 cm", garantia: "1 año", entrega: 5 },
  { id: "rack-tv-alto", nombre: "Rack para TV Alto 180", marca: "Morada", cat: "living", arte: "rack", precio: 365000, stock: 11, colores: c("roble", "nogal"), tam: "Grande", v: 160, d: 35, r: 4.5, n: 33,
    desc: "Rack bajo para televisores de hasta 75 pulgadas, con puertas de varillas y estante interno.",
    specs: { Material: "MDF y varillas de madera", "TV hasta": '75"', Puertas: "2" }, medidas: "180 × 40 × 50 cm", garantia: "1 año", entrega: 7 },
  { id: "mesa-ratona-isla", nombre: "Mesa ratona Isla", marca: "Morada", cat: "living", arte: "ratona", precio: 312000, stock: 9, colores: c("roble", "nogal"), tam: "Mediano", v: 98, d: 70, r: 4.6, n: 22,
    desc: "Mesa ratona redonda de roble macizo, con patas torneadas.",
    specs: { Material: "Roble macizo" }, medidas: "100 cm de diámetro × 42 cm", garantia: "2 años", entrega: 7 },
  { id: "lampara-arco", nombre: "Lámpara de pie Arco", marca: "Lumen", cat: "living", arte: "lampara", precio: 189000, stock: 0, colores: c("arena", "negro"), tam: "Estándar", v: 210, d: 110, r: 4.5, n: 47,
    desc: "Lámpara de pie con pantalla de lino y base de metal. Luz cálida y suave.",
    specs: { Pantalla: "Lino", Base: "Metal", Lámpara: "E27, no incluida" }, medidas: "40 × 40 × 165 cm", garantia: "1 año", entrega: 5 },
  { id: "alacena-cocina", nombre: "Alacena Bistró 120 cm", marca: "Morada", cat: "cocina-muebles", arte: "alacena", precio: 215000, antes: 260000, stock: 12, colores: c("blanco", "roble"), tam: "Mediano", v: 175, d: 25, r: 4.3, n: 18,
    desc: "Alacena de dos cuerpos para colgar, con estantes regulables.",
    specs: { Material: "Melamina 18 mm", Puertas: "3", Estantes: "Regulables" }, medidas: "120 × 32 × 60 cm", garantia: "1 año", entrega: 7 },
  { id: "heladera-no-frost", nombre: "Heladera No Frost 390 L Inverter", marca: "Frío Sur", cat: "heladeras", arte: "heladera", precio: 1690000, antes: 1990000, stock: 10, colores: c("acero", "blanco"), tam: "390 L", v: 380, d: 30, r: 4.7, n: 152,
    desc: "Heladera con freezer arriba, sistema No Frost y motor inverter que gasta menos luz. Estantes de vidrio templado.",
    specs: { Capacidad: "390 litros", Eficiencia: "A", Motor: "Inverter", Sistema: "No Frost", Dispenser: "No" }, medidas: "60 × 67 × 180 cm", garantia: "1 año, 10 en el motor", entrega: 3 },
  { id: "heladera-side", nombre: "Heladera Side by Side 560 L", marca: "Kaltem", cat: "heladeras", arte: "heladera", precio: 3290000, stock: 2, colores: c("acero", "negro"), tam: "560 L", v: 64, d: 5, r: 4.8, n: 21,
    desc: "Heladera de dos puertas con dispenser de agua y hielo, panel táctil y freezer lateral.",
    specs: { Capacidad: "560 litros", Eficiencia: "A+", Motor: "Inverter", Sistema: "No Frost", Dispenser: "Agua y hielo" }, medidas: "91 × 73 × 178 cm", garantia: "1 año, 10 en el motor", entrega: 5 },
  { id: "lavarropas-8", nombre: "Lavarropas carga frontal 8 kg", marca: "Kaltem", cat: "lavarropas", arte: "lavarropas", precio: 1190000, antes: 1390000, stock: 9, colores: c("blanco", "gris"), tam: "8 kg", v: 290, d: 12, r: 4.6, n: 88,
    desc: "Lavarropas inverter de 1200 rpm con 14 programas, lavado rápido de 15 minutos y función vapor.",
    specs: { Capacidad: "8 kg", Centrifugado: "1200 rpm", Eficiencia: "A", Motor: "Inverter", Programas: "14" }, medidas: "60 × 55 × 85 cm", garantia: "1 año, 10 en el motor", entrega: 3 },
  { id: "lavasecarropas-10", nombre: "Lavasecarropas 10 kg", marca: "Frío Sur", cat: "lavarropas", arte: "lavarropas", precio: 1790000, stock: 4, colores: c("gris"), tam: "10 kg", v: 77, d: 40, r: 4.4, n: 19,
    desc: "Lava 10 kg y seca 6 kg en el mismo equipo. Ideal para departamentos sin patio.",
    specs: { Capacidad: "10 kg", Centrifugado: "1400 rpm", Eficiencia: "A", Motor: "Inverter", Programas: "16" }, medidas: "60 × 60 × 85 cm", garantia: "1 año", entrega: 5 },
  { id: "cocina-4", nombre: "Cocina a gas 4 hornallas 56 cm", marca: "Fuego", cat: "cocinas", arte: "cocina", precio: 780000, antes: 890000, stock: 15, colores: c("blanco", "acero"), tam: "56 cm", v: 230, d: 80, r: 4.5, n: 73,
    desc: "Cocina con horno de 90 litros, grill, encendido eléctrico y válvula de seguridad en todas las hornallas.",
    specs: { Hornallas: "4", Horno: "90 litros", Encendido: "Eléctrico", Seguridad: "Válvula en hornallas y horno" }, medidas: "56 × 60 × 85 cm", garantia: "1 año", entrega: 4 },
  { id: "microondas-25", nombre: "Microondas con grill 25 L", marca: "Kaltem", cat: "microondas", arte: "microondas", precio: 265000, antes: 320000, stock: 25, colores: c("negro", "acero"), tam: "25 L", v: 450, d: 100, r: 4.4, n: 120,
    desc: "Microondas digital con grill, 10 niveles de potencia y menús automáticos.",
    specs: { Capacidad: "25 litros", Potencia: "900 W", Grill: "Sí", Panel: "Digital" }, medidas: "48 × 37 × 28 cm", garantia: "1 año", entrega: 3 },
  { id: "smart-tv-55", nombre: 'Smart TV 55" 4K UHD', marca: "Visión", cat: "televisores", arte: "tv", precio: 1150000, antes: 1390000, stock: 13, colores: c("negro"), tam: '55"', v: 520, d: 18, r: 4.7, n: 260,
    desc: "Televisor 4K con Google TV, HDR10 y Dolby Audio. Tres puertos HDMI y control por voz.",
    specs: { Pantalla: '55" 4K UHD', Sistema: "Google TV", HDR: "HDR10", HDMI: "3" }, medidas: "123 × 25 × 77 cm con base", garantia: "1 año", entrega: 3 },
  { id: "smart-tv-65", nombre: 'Smart TV 65" QLED', marca: "Visión", cat: "televisores", arte: "tv", precio: 1990000, stock: 5, colores: c("negro"), tam: '65"', v: 140, d: 3, r: 4.8, n: 44,
    desc: "Televisor QLED de 65 pulgadas con colores intensos, 120 Hz y modo juego.",
    specs: { Pantalla: '65" QLED 4K', Sistema: "Google TV", HDR: "HDR10+", HDMI: "4" }, medidas: "145 × 30 × 90 cm con base", garantia: "1 año", entrega: 3 },
  { id: "aire-3000", nombre: "Aire acondicionado split 3000 frigorías", marca: "Frío Sur", cat: "aires", arte: "aire", precio: 1350000, antes: 1590000, stock: 7, colores: c("blanco"), tam: "3000 fg", v: 260, d: 8, r: 4.6, n: 95,
    desc: "Aire split frío y calor con tecnología inverter, ideal para ambientes de hasta 30 m².",
    specs: { Capacidad: "3000 frigorías", Modo: "Frío y calor", Eficiencia: "A", Motor: "Inverter" }, medidas: "Unidad interior 80 × 20 × 28 cm", garantia: "1 año, 5 en el compresor", entrega: 4 },
  { id: "aire-4500", nombre: "Aire acondicionado split 4500 frigorías", marca: "Kaltem", cat: "aires", arte: "aire", precio: 1820000, stock: 0, colores: c("blanco"), tam: "4500 fg", v: 98, d: 50, r: 4.5, n: 30,
    desc: "Para livings y ambientes grandes de hasta 45 m². Frío y calor, inverter.",
    specs: { Capacidad: "4500 frigorías", Modo: "Frío y calor", Eficiencia: "A", Motor: "Inverter" }, medidas: "Unidad interior 95 × 22 × 30 cm", garantia: "1 año, 5 en el compresor", entrega: 6 },
  { id: "cafetera-espresso", nombre: "Cafetera espresso 20 bar", marca: "Barista", cat: "pequenos", arte: "cafetera", precio: 189000, antes: 235000, stock: 20, colores: c("acero", "negro"), tam: "Chico", v: 330, d: 22, r: 4.6, n: 101,
    desc: "Cafetera de bomba con vaporizador para espumar leche y depósito de 1,5 litros.",
    specs: { Presión: "20 bar", Depósito: "1,5 litros", Vaporizador: "Sí" }, medidas: "30 × 22 × 31 cm", garantia: "1 año", entrega: 3 },
  { id: "licuadora-pro", nombre: "Licuadora Pro 1000 W", marca: "Barista", cat: "pequenos", arte: "licuadora", precio: 98000, stock: 35, colores: c("negro", "blanco"), tam: "Chico", v: 410, d: 130, r: 4.3, n: 66,
    desc: "Licuadora con vaso de vidrio de 1,5 litros, 5 velocidades y función hielo.",
    specs: { Potencia: "1000 W", Vaso: "Vidrio 1,5 L", Velocidades: "5" }, medidas: "20 × 20 × 42 cm", garantia: "1 año", entrega: 3 },
  { id: "notebook-15", nombre: 'Notebook 15,6" Core i5 16 GB', marca: "Nexo", cat: "notebooks", arte: "notebook", precio: 1290000, antes: 1450000, stock: 8, colores: c("gris"), tam: '15,6"', v: 180, d: 7, r: 4.5, n: 52,
    desc: "Notebook liviana para trabajo y estudio, con disco SSD de 512 GB y pantalla Full HD.",
    specs: { Procesador: "Intel Core i5", Memoria: "16 GB", Disco: "SSD 512 GB", Pantalla: '15,6" Full HD' }, medidas: "36 × 24 × 1,8 cm", garantia: "1 año", entrega: 3 },
  { id: "celular-a55", nombre: "Celular Nexo A5 256 GB", marca: "Nexo", cat: "celulares", arte: "celular", precio: 690000, antes: 790000, stock: 16, colores: c("negro", "azul"), tam: '6,6"', v: 390, d: 4, r: 4.4, n: 77,
    desc: "Celular con pantalla AMOLED de 120 Hz, triple cámara de 50 MP y batería de 5000 mAh.",
    specs: { Memoria: "256 GB", Pantalla: '6,6" AMOLED 120 Hz', Cámara: "50 MP", Batería: "5000 mAh" }, medidas: "16 × 7,7 × 0,8 cm", garantia: "1 año", entrega: 2 },
  { id: "parlante-bt", nombre: "Parlante Bluetooth portátil", marca: "Onda", cat: "audio", arte: "parlante", precio: 145000, stock: 40, colores: c("negro", "oliva", "azul"), tam: "Chico", v: 560, d: 60, r: 4.5, n: 140,
    desc: "Parlante resistente al agua con 20 horas de batería y sonido 360°.",
    specs: { Potencia: "30 W", Batería: "20 horas", Resistencia: "IP67" }, medidas: "18 × 7 × 7 cm", garantia: "1 año", entrega: 2 },
  { id: "auriculares-nc", nombre: "Auriculares con cancelación de ruido", marca: "Onda", cat: "audio", arte: "auriculares", precio: 210000, antes: 260000, stock: 2, colores: c("negro", "arena"), tam: "Estándar", v: 240, d: 9, r: 4.7, n: 83,
    desc: "Auriculares inalámbricos con cancelación activa de ruido y 30 horas de batería.",
    specs: { Conexión: "Bluetooth 5.3", Batería: "30 horas", Cancelación: "Activa" }, medidas: "Plegables", garantia: "1 año", entrega: 2 },
];

// Combos: varios productos juntos con un precio especial.
const COMBOS_BASE = [
  { id: "combo-living", nombre: "Combo Living completo", productos: ["sofa-lagos", "mesa-ratona-isla", "smart-tv-55", "rack-tv-alto"], descuento: 15 },
  { id: "combo-cocina", nombre: "Combo Cocina equipada", productos: ["heladera-no-frost", "cocina-4", "microondas-25"], descuento: 12 },
  { id: "combo-dormitorio", nombre: "Combo Dormitorio", productos: ["cama-bahia", "placard-costa"], descuento: 10 },
];

const OPINIONES_BASE = {
  "sofa-lagos": [
    { autor: "Carolina M.", r: 5, texto: "Muy cómodo y la tela se limpia fácil. Llegó armado y en la fecha.", fecha: "2026-11-02" },
    { autor: "Martín G.", r: 4, texto: "Lindo color y buena calidad. Es más profundo de lo que pensaba.", fecha: "2026-10-18" },
  ],
  "heladera-no-frost": [
    { autor: "Lucía P.", r: 5, texto: "Silenciosa y gasta poco. La entregaron en tres días.", fecha: "2026-11-21" },
    { autor: "Diego R.", r: 4, texto: "Muy buena. Me hubiera gustado que tenga dispenser.", fecha: "2026-10-30" },
  ],
  "smart-tv-55": [
    { autor: "Sofía L.", r: 5, texto: "Excelente imagen y las apps andan rápido.", fecha: "2026-12-01" },
  ],
  "cama-bahia": [
    { autor: "Javier T.", r: 5, texto: "Dormimos mucho mejor. Firmeza justa.", fecha: "2026-11-11" },
  ],
};

const CUPONES_BASE = [
  { codigo: "BIENVENIDA10", tipo: "porcentaje", valor: 10, activo: true },
  { codigo: "ENVIOGRATIS", tipo: "envio", valor: 0, activo: true },
];

const PROMOS_BANCARIAS = [
  { banco: "Banco Ciudad", texto: "12 cuotas sin interés con tarjetas de crédito" },
  { banco: "Mercado Pago", texto: "Hasta 6 cuotas sin interés" },
  { banco: "Transferencia", texto: "10% de descuento pagando por transferencia" },
];

const CONFIG_BASE = {
  tienda: "Morada",
  descripcion: "Muebles y electrodomésticos para equipar tu casa completa, con envío y armado en CABA y GBA.",
  telefono: "011 4000-0000",
  whatsapp: "5491100000000",
  email: "hola@morada.com.ar",
  direccion: "Av. Siempreviva 742, CABA",
  horarios: "Lunes a viernes de 9 a 19 h · Sábados de 10 a 14 h",
  cuotas: 12,
  envioGratisDesde: 900000,
  redes: { instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/", tiktok: "https://www.tiktok.com/" },
  banner: {
    titulo: "Renová tu hogar, renová tu vida",
    texto: "Muebles de diseño y electrodomésticos de marcas oficiales. Envío y armado en CABA y GBA, hasta 12 cuotas.",
    imagen: "",
  },
};
