# WebMuebles

Sitio web de **Morada**, una tienda de muebles y electrodomésticos (nombre de ejemplo, cambialo por el tuyo).

Es un sitio estático: HTML, CSS y JavaScript sin dependencias ni paso de build. Se puede abrir `index.html` directo en el navegador o publicar en cualquier hosting estático (GitHub Pages, Netlify, Vercel).

## Qué tiene

- Un living y cocina ilustrados con puntos que muestran cada producto.
- Catálogo filtrable por tipo (muebles o electrodomésticos) y por ambiente.
- "Mi lista": el visitante junta productos y copia la consulta para mandarla por WhatsApp o mail. La lista queda guardada en su navegador.
- Sección "Cómo comprar" y formulario de contacto.
- Responsive, con foco visible y respeta "reducir movimiento".

## Cómo editar

- **Productos y precios:** el array `PRODUCTOS` al principio de `app.js`. Cada producto tiene `tipo` (`mueble` o `electro`), `ambiente` y `arte` (la ilustración que usa).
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
