# Ayuda y libros: revisión del 13/12/2026

Rama `feat/ayuda-y-libros`, creada desde `origin/main` en `aa2d67e`. Sin integración ni despliegue.

- `/ayuda/`: contactos en texto y enlaces tel:, texto y fecha suministrados por Gastón conservados; sin formularios, JavaScript ni animaciones. Anexo y dos guías debajo.
- `/libros/`: 13 entradas en Autoayuda, Safari Baby: cuentos y Libros de actividades. Tiendas en pestaña nueva con `rel="noopener"`.
- `/links/`: únicamente dos tarjetas insertadas antes de las existentes. Inicio sin modificaciones.
- Texto de ayuda copiado íntegro desde `web_ayuda_lineas.md`, sin reescritura, con enlaces telefónicos activos y tabla adaptable a móvil. La fecha de verificación forma parte del texto aportado por Gastón.
- PDF habilitado con descarga directa y tapa. Ocho tapas de libros más la tapa del anexo copiadas sin alterar sus bytes.
- Payhip confirmado como funcional por Gastón el 13/12/2026. El 403 automático no es un pendiente ni un enlace roto.

## Archivos incorporados

- Texto fuente: `data/web_ayuda_lineas.md`.
- PDF fuente: `public/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf`.
- PDF servido: `/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf` (copiado a `dist/descargas/` por el build).
- Nueve JPG: `assets/tapas/`, publicados bajo `/assets/tapas/`. Se conservaron los nombres originales.

## TODO para Gastón

- [ ] Tapas de Safari Baby: 10 cuentos para dormir; Halloween ES; Halloween EN; Bedtime Stories EN; Leo · Bundle bilingüe. Quedan recuadros con título según el pedido actualizado.
- [ ] Enlace directo Payhip: Safari Baby Halloween ES.
- [ ] Enlace directo Payhip: Safari Baby Halloween EN.
- [ ] Enlace directo Payhip: Safari Baby Bedtime Stories EN.
- [ ] Enlace directo Payhip: Safari Baby: Leo · Bundle bilingüe.

## Validación

`npm.cmd run check`: 80 pruebas aprobadas, 0 fallidas. Salida completa en [check-output.txt](check-output.txt).

```text
Catálogo válido: 19 productos, 6 proyectos.
Generadas en dist/ 38 páginas, sitemap, robots y 404. CNAME conservado.
dist/ válido: 38 páginas, 404 y 87 archivos públicos permitidos.
```

Las cuatro rutas `/`, `/links/`, `/ayuda/`, `/libros/` se revisaron en Chrome a 375 y 1440 px: HTTP 200, sin desbordamiento horizontal, sin imágenes rotas ni errores JS. Todos los destinos internos son auditados por `validate:dist` y las pruebas de rutas. Los seis enlaces Amazon y Hotmart devolvieron HTTP 200; esto no acredita por sí solo disponibilidad comercial. Resultados en [visual-check.json](visual-check.json) y [external-links.json](external-links.json).

Capturas de las páginas nuevas:

| Página | 375 px | 1440 px |
|---|---|---|
| Ayuda | [Móvil](ayuda-375.png) | [Escritorio](ayuda-1440.png) |
| Libros | [Móvil](libros-375.png) | [Escritorio](libros-1440.png) |

También se conservan las capturas de Inicio y Links en ambos tamaños.

Revisión local: `http://127.0.0.1:4186/ayuda/` y `http://127.0.0.1:4186/libros/`. Para reiniciar desde este checkout: ejecutar `npm.cmd run build`, establecer `PORT=4186` y ejecutar `node scripts/serve.mjs`.
