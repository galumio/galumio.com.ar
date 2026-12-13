# Ayuda y libros: revisión del 12/12/2026

Rama `feat/ayuda-y-libros`, creada desde `origin/main` en `aa2d67e`. Sin integración ni despliegue.

- `/ayuda/`: contactos en texto y enlaces tel:, texto y fecha suministrados por Gastón conservados; sin formularios, JavaScript ni animaciones. Anexo y dos guías debajo.
- `/libros/`: 13 entradas en Autoayuda, Safari Baby: cuentos y Libros de actividades. Tiendas en pestaña nueva con `rel="noopener"`.
- `/links/`: únicamente dos tarjetas insertadas antes de las existentes. Inicio sin modificaciones.
- Las tapas existentes se reutilizan. El bilingüe se identifica con el bundle de Leo que ya consta en el repo; no se habilitan sus antiguas ofertas ni su ficha oculta.
- El texto «Fecha de verificación: 12/12/2026» corresponde al material suministrado por el propietario; no representa una llamada o verificación telefónica realizada durante este trabajo.

## TODO para Gastón

- [ ] Agregar `public/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf`. El build lo copiará a `/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf` y activará el botón con `download`. Mientras falte, el botón queda deshabilitado con aviso visible y sin enlace roto.
- [ ] Agregar y conectar la tapa del anexo «Cuando no sabés cómo pedir ayuda».
- [ ] Agregar las tapas de Me cuesta que me mires; Decir que no sin culpa; When You Look at Me (EN); Saying No Without Guilt (EN); Milo deja el pañal; Milo Says Bye-Bye to Diapers (EN); Safari Baby: Libro de actividades (ES). Se muestran recuadros con sus títulos.
- [ ] Enlace directo Payhip: Safari Baby Halloween ES.
- [ ] Enlace directo Payhip: Safari Baby Halloween EN.
- [ ] Enlace directo Payhip: Safari Baby Bedtime Stories EN.
- [ ] Enlace directo Payhip: Safari Baby: Leo · Bundle bilingüe.
- [ ] Comprobar manualmente Payhip: sus ocho URLs distintas respondieron 403 a la consulta HTTP automática. Se conservaron exactamente los enlaces suministrados. No se puede concluir que estén rotos.

## Validación

`npm.cmd run check`: 78 pruebas aprobadas, 0 fallidas. Salida completa en [check-output.txt](check-output.txt).

```text
Catálogo válido: 19 productos, 6 proyectos.
Generadas en dist/ 38 páginas, sitemap, robots y 404. CNAME conservado.
dist/ válido: 38 páginas, 404 y 78 archivos públicos permitidos.
```

Las cuatro rutas `/`, `/links/`, `/ayuda/`, `/libros/` se revisaron en Chrome a 375 y 1440 px: HTTP 200, sin desbordamiento horizontal, sin imágenes rotas ni errores JS. Todos los destinos internos son auditados por `validate:dist` y las pruebas de rutas. Los seis enlaces Amazon y Hotmart devolvieron HTTP 200; esto no acredita por sí solo disponibilidad comercial. Resultados en [visual-check.json](visual-check.json) y [external-links.json](external-links.json).

Capturas de las páginas nuevas:

| Página | 375 px | 1440 px |
|---|---|---|
| Ayuda | [Móvil](ayuda-375.png) | [Escritorio](ayuda-1440.png) |
| Libros | [Móvil](libros-375.png) | [Escritorio](libros-1440.png) |

También se conservan las capturas de Inicio y Links en ambos tamaños.

Revisión local: `http://127.0.0.1:4186/ayuda/` y `http://127.0.0.1:4186/libros/`. Para reiniciar desde este checkout: ejecutar `npm.cmd run build`, establecer `PORT=4186` y ejecutar `node scripts/serve.mjs`.
