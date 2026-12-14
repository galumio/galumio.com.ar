# Estadísticas: Cloudflare Web Analytics

Rama `feat/estadisticas`, desde main `60b7bcd`. Gastón aportó el token real y autorizó la integración y publicación después de las pruebas.

## Auditoría

No se encontró integración de Google Analytics, Cloudflare Web Analytics, GoatCounter, Plausible, Matomo, Umami, Clarity ni otro script de estadísticas en las fuentes. La inspección del sitio publicado (/ , /libros/, /ayuda/, /links/) mostró solamente site.js y datos estructurados JSON-LD, sin solicitudes externas. Esto no permite descartar estadísticas privadas del hosting o de una cuenta de proveedor que no sean visibles en el navegador.

## Preparación

`data/analytics.json` centraliza el token público de Web Analytics, ya configurado. `TOKEN_CLOUDFLARE` es el marcador inactivo que se usó durante la preparación. El generador añade el snippet de Cloudflare a todos los HTML públicos, incluidas páginas históricas y 404. Con el marcador, el snippet queda comentado: no se contacta Cloudflare. Al poner el token real y reconstruir, se activa el módulo oficial con `spa: false` (sitio estático). No se agregó banner ni almacenamiento de cookies.

El token de Web Analytics es el identificador público que aparece en el snippet; no es una API key de la cuenta. Nunca pegar una credencial de API en este archivo.

## Anexo

El botón de /ayuda/ pasa por `/descargas/anexo-ayuda/`. La página carga el PDF en el visor nativo del navegador, sin redirección ni temporizador que pueda interrumpir la medición. Ofrece descarga directa y enlace al PDF para navegadores sin visor. El PDF original conserva su URL.

La alternativa más simple sería conservar únicamente el enlace directo al PDF, pero el beacon JavaScript no se ejecuta dentro de un PDF. La intermedia permite usar la métrica **Page views** filtrada por **Path**, no “Visits” (que depende del referer).

Se cuentan accesos a la página, no descargas completadas ni personas únicas. Recargas pueden sumar vistas; bloqueadores o JavaScript desactivado pueden impedir la medición, aunque el contenido y la descarga siguen disponibles. Accesos al PDF directo no pasan por esta medición. La página lleva noindex y queda fuera del sitemap.

## Pasos de Gastón

1. Entrar a Cloudflare → Web Analytics → Add a site.
2. Agregar el hostname `galumio.com.ar` y confirmar Done. No hace falta migrar GitHub Pages ni cambiar DNS.
3. Abrir Manage site y copiar únicamente el valor de `token` del JS snippet. Usar instalación manual (Enable with JS Snippet installation si aparece esa opción); evitar añadir otra copia por inyección automática o un gestor de etiquetas.
4. Reemplazar `TOKEN_CLOUDFLARE` en `data/analytics.json` por ese token de 32 caracteres hexadecimales.
5. Ejecutar `npm.cmd run check`. Revisar que el snippet activo aparezca una sola vez en las páginas. Recién entonces integrar esta rama en main y publicar.
6. Abrir el sitio publicado y el botón del anexo. En Web Analytics, elegir galumio.com.ar, esperar unos minutos y revisar Page views con filtro Path = `/descargas/anexo-ayuda/`.
7. Si no aparecen datos, comprobar bloqueadores y la carga de `static.cloudflareinsights.com/beacon.min.js`. La recepción real no se puede verificar antes de disponer del token.

Documentación oficial consultada:

- https://developers.cloudflare.com/web-analytics/get-started/
- https://developers.cloudflare.com/web-analytics/about/
- https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/
- https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/
- https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/
