# Audiolibros de Safari Baby

Las rutas impresas se conservan: `/escuchar`, `/escuchar/cuentos-para-dormir`, `/escuchar/leo-luciernagas`, `/escuchar/milo-deja-el-panal`, `/escuchar/ziggy-dientes` y `/escuchar/cuentos-de-halloween`. El alojamiento estático puede añadir la barra final; no cambia el slug ni requiere modificar los QR.

`data/audiobooks.mjs` contiene los títulos y la disponibilidad. Los títulos pendientes fueron confirmados por el propietario. Para habilitar un cuento, agregar su MP3 en `public/audio/safari-baby/` y asignar el nombre a `file` en sus datos. El build copia exclusivamente los audios declarados a `dist/audio/safari-baby/`; `public` no forma parte de la URL.

`templates/listening.mjs` y `assets/css/listening.css` son independientes del catálogo. Las páginas de libros solo incluyen la historia y el pie Galumio Studio: no hay navegación comercial, registro, formularios, scripts, estadísticas ni recursos externos. El índice enlaza únicamente los cinco audiolibros. Todos los reproductores usan controles HTML5, `preload="none"` y carecen de autoplay. Los MP3 del ZIP se conservaron sin editar. Milo y Ziggy usan bloques de color provisionales porque no hay portadas disponibles en el catálogo.

Las seis páginas tienen `noindex, nofollow` y se excluyen del sitemap. No bloquearlas en robots.txt: el buscador debe poder leer el noindex. Retirar esta restricción únicamente cuando se confirme la decisión editorial.

## Verificación local — 28 de diciembre de 2026

- `npm.cmd run check`: 87 pruebas aprobadas. Incluye construcción, auditoría de dist, exclusión de estadísticas, protección del despliegue y verificación de rutas.
- Los seis enlaces exactos, sin barra final, responden correctamente siguiendo la redirección estándar a directorios.
- HTTP de los cuatro MP3: MIME `audio/mpeg`, descarga íntegra idéntica al original, HEAD y respuestas 206/416 a rangos. El servidor local incorpora soporte de rangos para probar búsqueda dentro del audio.
- Chrome local: las seis páginas abiertas a 320, 390 y 1440 px (18 casos); sin desbordes horizontales, imágenes rotas, peticiones externas ni descargas de MP3 antes de reproducir. Capturas revisadas visualmente.
- Reproducción automática completa en Chrome, a velocidad normal y sin saltos: Leo 187,435 s; Ellie 173,184 s; Milo 135,808 s; Ziggy 380.309333 s. Los cuatro alcanzaron el evento ended sin error del reproductor. Esta es una prueba técnica de reproducción, no una revisión auditiva editorial.
- Prueba en teléfono físico pendiente: los anchos móviles anteriores son simulación en Chrome de escritorio, no iOS Safari ni Android real.

La rama y el PR son para revisión. No se publicó ni se modificó el workflow de despliegue. Antes de fusionar, completar la prueba en un celular real y la revisión editorial. Fusionar a main activa el despliegue existente.
