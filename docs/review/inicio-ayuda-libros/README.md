# Inicio, navegación y enlaces de libros

Rama `feat/inicio-ayuda-libros`, creada desde main `7fd6be3`. Publicación autorizada en el pedido del 13/12/2026. Trabajo aislado: no se modificó la rama de Alzheimer.

- Menú global de escritorio y móvil: Libros antes de Libros en Amazon; Ayuda también disponible. Navegación global de páginas históricas actualizada.
- Inicio generado en `dist/index.html`: tarjetas Libros y guías y ¿Necesitás ayuda? debajo del encabezado. Reutilizan el estilo de /links; Ayuda muestra la tapa del anexo.
- /libros: seis enlaces directos Payhip suministrados por el propietario. Se conservan Hotmart ES y Amazon EN. La entrada bilingüe corresponde ahora a Bedtime Stories, según la identificación actual del propietario.
- Sitemap generado: /ayuda/ y /libros/ aparecen una vez cada una. También se agregaron a la copia histórica de sitemap.xml en la raíz.
- Los TODO de enlaces Payhip quedaron resueltos. Permanecen los recuadros de las cinco tapas aún no aportadas; las notas de revisiones anteriores son históricas.

Validación: `npm.cmd run check`, 83 pruebas aprobadas, cero fallos. El build genera 38 páginas, sitemap, robots y 404; se validan 87 archivos públicos.

Capturas de /, /links/, /ayuda/ y /libros/ a 375 y 1440 px; menú móvil abierto en las cuatro páginas. Sin desbordamientos horizontales, errores JavaScript ni imágenes rotas. Resultados en visual-check.json y salida completa en check-output.txt.
