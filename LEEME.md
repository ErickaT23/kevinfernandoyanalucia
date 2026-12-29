# Boda Kevin & Ana Lucía · Two Design

Hecha a partir de Nácar de Orquídeas, en verde olivo. La carpeta está completa: invitación, admin y panel. No depende de otra.

- Fecha: sábado 23 de enero de 2027 · Ceremonia 4:30 p.m. · Recepción 7:00 p.m.
- Evento en Firebase: `kevinyanalucia2027`
- Clave del panel de los novios: `ka-2301` (es la misma que arma el botón Generar)
- Clave del admin: la de siempre de Two Design

## Para publicar
1. Sube esta carpeta a Cloudflare Workers & Pages.
2. En `index.html`, cambia `img/og.jpg` por la dirección completa (ej. `https://TU-SITIO/img/og.jpg`). Es la foto que sale en WhatsApp.
3. Entra a `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`, escribe el enlace del sitio y sube la lista de invitados.
4. Panel → Clave de los novios → Generar → Guardar.
5. Prueba una confirmación y un deseo con `?id=` de un invitado de prueba.

## Direcciones
- Invitado: `https://TU-SITIO/?id=1`
- Panel: `https://TU-SITIO/panel?k=ka-2301`
- Muestra con datos de ejemplo: `https://TU-SITIO/#demo`
- Video para TikTok: `https://TU-SITIO/?video=1`

Sin `?id=`, los deseos se guardan de verdad y la confirmación pide abrir el enlace personal.

## Qué se puede cambiar
- Canción: `cancion.mp3`, junto a `index.html`.
- Fotos: `img/pareja.webp` (bienvenida), `img/raspa.webp` (raspa y descubre), `img/foto-1.webp` a `foto-8.webp` (galería).
- Galería: `foto-N-bn.webp` es la que se ve en la cuadrícula y `foto-N.webp` la grande a color. Si cambias una, cambia las dos.
- Itinerario: viene apagado. Se enciende en Admin → Invitación → secciones, cuando haya más horarios.
- Datos bancarios: el botón aparece solo si se escribe un número de cuenta en el admin.
