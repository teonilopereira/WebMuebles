# WebMuebles

Tienda online de **Morada**: muebles, electrodomésticos y tecnología (nombre de ejemplo, cambialo por el tuyo).

Es un sitio estático: HTML, CSS y JavaScript sin dependencias ni paso de build. Se puede abrir `index.html` directo en el navegador o publicar en cualquier hosting estático.

## Qué tiene

**Para el cliente**

- Encabezado con logo, buscador inteligente (tolera errores de tipeo y sugiere mientras escribís), WhatsApp, cuenta, favoritos y carrito.
- Menú Inicio, Muebles, Electrodomésticos, Tecnología, Ofertas, Novedades y Contacto, con submenús al pasar el mouse (acordeón en el celular).
- Inicio con banner editable, categorías, ofertas por tiempo limitado con cuenta regresiva, promociones bancarias, combos, más vendidos y recomendados según lo que miraste.
- Catálogo con filtros por precio, marca, categoría, color, tamaño, disponibilidad y descuento, y orden por menor y mayor precio, más vendidos, más nuevos y mejor valorados.
- Ficha de producto con galería, zoom, financiación, colores, stock, fecha de entrega, envío por código postal, características técnicas, medidas, garantía, opiniones y productos relacionados.
- Carrito con cantidades, cupones, envío según código postal o retiro en el local y total automático.
- Compra en 5 pasos: datos, dirección, envío, pago (tarjeta de crédito o débito, Mercado Pago, transferencia con 10% off, cuotas) y revisión.
- Seguimiento de pedido, historial de compras, favoritos, comparador de electrodomésticos, avisos de ofertas, botón flotante de WhatsApp con temas frecuentes y formulario de contacto.
- Pie con datos de contacto, redes, horarios, newsletter, políticas de privacidad, términos y devoluciones.
- Responsive, con foco visible y navegación con teclado.

**Panel de administración** (`admin.html`, enlazado al pie de la tienda)

- Resumen de ventas, pedidos para despachar, stock para reponer y más vendidos.
- Productos: crear, editar, eliminar, subir fotos, cambiar precio y stock.
- Categorías, ofertas por producto, cupones de descuento y combos.
- Pedidos con cambio de estado (el cliente lo ve en "Seguir mi pedido").
- Clientes, consultas del formulario y suscriptos a ofertas.
- Banner principal del inicio y datos de la tienda (teléfono, WhatsApp, email, dirección, horarios, cuotas, envío gratis y redes).

## Importante: hoy funciona en modo demostración

Todo se guarda en el navegador (`localStorage`). Eso significa que:

- Lo que cambiás en el panel se ve solo en el navegador donde lo cambiaste, no en el de tus clientes.
- El panel no tiene contraseña real.
- Los pedidos no cobran nada y no se mandan emails.

Para usarla como tienda real hacen falta tres cosas:

1. **Un servidor con base de datos** (por ejemplo Supabase, que tiene plan gratis) para guardar productos, pedidos y clientes, y para el ingreso con contraseña al panel.
2. **Una cuenta de Mercado Pago** (o de otro procesador) para cobrar con tarjeta. Los datos de la tarjeta se cargan en la pantalla del procesador; la tienda nunca los guarda.
3. **Un servicio de email** para las confirmaciones de compra, los avisos de ofertas y el formulario de contacto.

## Archivos

```
index.html             la tienda
admin.html             el panel de administración
css/
  base.css             colores, tipografía, botones, formularios y tarjetas
  encabezado.css       barra de promos, encabezado, buscador y menú
  inicio.css           portada, ambientes, categorías, sobre Morada, servicios, oferta y combos
  catalogo.css         filtros y grilla
  producto.css         ficha de producto
  compra.css           carrito y checkout
  cuenta.css           cuenta, seguimiento, comparador, contacto y textos legales
  pie.css              pie, comparador flotante, WhatsApp y chat
  admin.css            panel de administración
js/
  datos.js             categorías, productos, combos, cupones y datos de la tienda
  ilustraciones.js     dibujos que se usan cuando un producto no tiene foto
  escenas.js           escenas dibujadas del inicio (living, rincón y oferta)
img/ambientes/         fotos de ambientes del inicio (no son de productos)
  tienda.js            carrito, favoritos, envíos, cupones y pedidos
  ui.js                íconos, tarjetas de producto y piezas comunes
  paginas/*.js         una página cada uno: inicio, catálogo, producto, carrito, checkout, cuenta e info
  app.js               menú, buscador y navegación (va último)
  admin.js             el panel
```

Los scripts se cargan en ese orden, porque cada uno usa lo que definen los anteriores.

## Cómo editar

- **Productos, precios y fotos:** desde el panel. Para cambiar los datos de ejemplo que trae la tienda, editá `PRODUCTOS_BASE` en `js/datos.js`. Un producto con `fotos: ["img/sofa-1.jpg", ...]` muestra esas fotos en lugar del dibujo.
- **Datos de contacto, WhatsApp y redes:** desde el panel, o `CONFIG_BASE` en `js/datos.js`. El número de WhatsApp de ejemplo no es real: cambialo antes de publicar.
- **Colores y tipografía:** variables en `:root`, en `css/base.css`. El estilo es cálido: fondo crema, madera y marrón oscuro, con títulos en DM Serif Display y textos en Manrope.
- **Portada:** el título y el texto se cambian desde el panel, en Banners. Si subís una foto, reemplaza a la escena dibujada.
- **Textos legales:** `js/paginas/info.js`. Son de ejemplo y hay que revisarlos.

## Ver en local

```
python3 -m http.server 8000
```

y abrir http://localhost:8000

## Fotos de ambientes

Las fotos de `img/ambientes/` son de Unsplash y se usan bajo la [licencia de Unsplash](https://unsplash.com/license), que permite usarlas gratis, también en sitios comerciales, sin pedir permiso. No son fotos de los productos de la tienda.

- `portada-living.jpg`: Spacejoy, https://unsplash.com/photos/c0JoR_-2x3E
- `sobre-living.jpg`: Clay Banks, https://unsplash.com/photos/KjkZqlBayFc
- `ambiente-living.jpg`: Tim Schmidbauer, https://unsplash.com/photos/0_823YYKH0Q
- `ambiente-dormitorio.jpg`: Clay Banks, https://unsplash.com/photos/9MbWyxGzvD0
- `ambiente-cocina.jpg`: João Emanuel, https://unsplash.com/photos/mOeqZq0gwVE

Si una foto no carga, se ve la escena dibujada que está debajo.
