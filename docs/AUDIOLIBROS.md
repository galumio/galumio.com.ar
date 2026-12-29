# Audiolibros de Safari Baby

Las rutas impresas se conservan: `/escuchar`, `/escuchar/cuentos-para-dormir`, `/escuchar/leo-luciernagas`, `/escuchar/milo-deja-el-panal`, `/escuchar/ziggy-dientes` y `/escuchar/cuentos-de-halloween`. El pedido actualizado incorpora `/escuchar/leo-duerme-en-su-cama`. El índice reúne los seis libros. El alojamiento estático puede añadir la barra final; no cambia el slug ni requiere modificar los QR.

`data/audiobooks.mjs` contiene los 21 títulos y sus MP3: diez cuentos para dormir, siete cuentos de Halloween y cuatro libros de un cuento. Todos están disponibles, sin «Próximamente». Los títulos y nombres de archivo fueron confirmados por el propietario. El build copia exclusivamente los audios declarados desde `public/audio/safari-baby/` a `dist/audio/safari-baby/`; `public` no forma parte de la URL.

`templates/listening.mjs` y `assets/css/listening.css` son independientes del catálogo. Las páginas de libros solo incluyen la historia y el pie Galumio Studio: no hay navegación comercial, registro, formularios, scripts, estadísticas ni recursos externos. El índice enlaza únicamente los seis audiolibros. Todos los reproductores usan controles HTML5, `preload="none"` y carecen de autoplay. Los 21 MP3 se copiaron del ZIP actualizado sin editar, incluidos los cuatro archivos anteriores. Milo, Ziggy y Leo duerme en su cama usan bloques de color provisionales porque no hay portadas disponibles en el catálogo.

Las siete páginas tienen `noindex, nofollow` y se excluyen del sitemap. No bloquearlas en robots.txt: el buscador debe poder leer el noindex. Retirar esta restricción únicamente cuando se confirme la decisión editorial.

## Verificación de la actualización — 29 de diciembre de 2026

- `npm.cmd run check`: 88 pruebas aprobadas; construcción y auditoría de dist correctas.
- Chrome local: siete páginas a 320, 390 y 1440 px (21 casos), sin desbordes, imágenes rotas, peticiones externas ni descarga anticipada de MP3. Capturas revisadas.
- Se compararon los 21 archivos locales byte por byte con las entradas del ZIP nuevo: todos coinciden.
- El test del catálogo exige seis libros, 21 archivos únicos, orden correlativo de cuentos y ningún audio pendiente.
- La prueba HTTP cubre las siete rutas exactas sin barra final, los títulos, los 21 reproductores y la ausencia de «Próximamente».
- Para cada MP3 se comprueban MIME `audio/mpeg`, descarga íntegra idéntica al original, HEAD y respuestas 206/416 a rangos.
- Reproducción automática de los 21 MP3 completa en Chrome, a velocidad normal y sin saltos: todos alcanzaron el evento `ended`, sin errores. Es una prueba técnica de reproducción, no una revisión auditiva editorial.
- Prueba en teléfono físico pendiente: las comprobaciones de tamaños móviles son simulación en Chrome de escritorio, no iOS Safari ni Android real.

El PR #11 permanece en borrador para revisión. No se publicó ni se modificó el workflow de despliegue. Antes de fusionar, completar la prueba en un celular real y la revisión editorial. Fusionar a main activa el despliegue existente.
