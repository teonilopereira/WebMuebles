# WebMuebles

Sitio web de **Morada**, una tienda de muebles y electrodomésticos (nombre de ejemplo, cambialo por el tuyo).

Es un sitio estático: HTML, CSS y JavaScript sin dependencias ni paso de build. Se puede abrir `index.html` directo en el navegador o publicar en cualquier hosting estático (GitHub Pages, Netlify, Vercel).

## Qué tiene

- Un living ilustrado con puntos que muestran cada producto.
- Colecciones por ambiente (living, cocina, comedor, dormitorio, lavadero, climatización).
- Catálogo filtrable por tipo y por ambiente, con orden por precio.
- Banda de electrodomésticos con garantía oficial.
- "Mi lista": el visitante junta productos y copia la consulta para mandarla por WhatsApp o mail. La lista queda guardada en su navegador.
- Sección "Cómo comprar" y formulario de contacto.
- Responsive, con foco visible y respeta "reducir movimiento".

## Cómo editar

- **Productos y precios:** el array `PRODUCTOS` al principio de `app.js`. Cada producto tiene `tipo` (`mueble` o `electro`), `ambiente`, `arte` (la ilustración que usa) y, si querés, `colores`, `tag` y `foto`.
- **Fotos reales:** guardá las fotos en una carpeta `img/` y poné la ruta en `foto` (por ejemplo `foto: "img/sofa.jpg"`). La ficha muestra la foto en lugar de la ilustración.
- **Cuotas:** la constante `CUOTAS` en `app.js`.
- **Colores y tipografías:** variables en `:root`, al principio de `styles.css`.
- **Textos, dirección y horarios:** `index.html`. La dirección y los horarios son de ejemplo.

## Pendiente

- El formulario de contacto todavía no envía mensajes: hay que conectarlo a un servicio (por ejemplo Netlify Forms o Formspree) o a un mail.
- Los precios y productos son de ejemplo.

## Ver en local

```
python3 -m http.server 8000
```

y abrir http://localhost:8000
