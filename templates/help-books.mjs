import { esc } from './site.mjs';
import { books, annexUrl } from '../data/books.mjs';

function cover(book, data) {
  const image = data.products.find(p=>p.id===book.imageId)?.image;
  return image ? `<img src="${image.display}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">` : `<div class="reading-placeholder"><span>${esc(book.title)}</span><small>Portada pendiente</small></div>`;
}
function card(book, data) {
  return `<article class="reading-card"><div class="reading-cover">${cover(book,data)}</div><div class="reading-copy"><h3>${esc(book.title)}</h3><p>${esc(book.description)}</p><div class="reading-actions">${book.offers.map(([label,url])=>`<a class="button secondary" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}<span class="sr-only"> (abre otra pestaña)</span></a>`).join('')}</div></div></article>`;
}
export function booksPage(data) {
  return `<div class="shell reading-page"><p class="eyebrow">Galumio Studio</p><h1>Libros y guías</h1><p class="lead">Lecturas para acompañarte, cuentos para compartir y actividades para imaginar.</p><nav class="reading-nav" aria-label="Secciones del catálogo"><a href="#autoayuda">Autoayuda</a><a href="#cuentos">Safari Baby: cuentos</a><a href="#actividades">Libros de actividades</a></nav>${[['Autoayuda','autoayuda'],['Safari Baby: cuentos','cuentos'],['Libros de actividades','actividades']].map(([section,id])=>`<section class="reading-section" aria-labelledby="${id}"><h2 id="${id}">${section}</h2><div class="reading-grid">${books.filter(b=>b.section===section).map(b=>card(b,data)).join('')}</div></section>`).join('')}<p><a class="text-link" href="/ayuda/">¿Necesitás ayuda?</a></p></div>`;
}
export function helpPage(data, hasAnnex) {
  return `<div class="shell reading-page help-page"><h1>¿Necesitás ayuda?</h1><section class="help-lines" aria-label="Líneas de ayuda"><p class="help-date">Fecha de verificación: <time datetime="2026-12-12">12/12/2026</time></p><ul>
<li>Línea Nacional de Salud Mental: <a href="tel:08009990091">0800-999-0091</a> (gratis, 24 h, todo el país)</li>
<li>Centro de Asistencia al Suicida: <a href="tel:135">135</a> (CABA y GBA) · <a href="tel:08003451435">0800 345 1435</a> (todo el país) · <a href="tel:+541152751135">(011) 5275-1135</a></li>
<li>Línea 144 (violencia de género): <a href="tel:144">144</a> · WhatsApp <a href="https://wa.me/5491127716463">+54 9 11 2771-6463</a></li>
<li>Emergencias: <a href="tel:911">911</a></li>
<li>Si estás en otro país: <a href="https://findahelpline.com">findahelpline.com</a></li>
</ul></section><section class="reading-section" aria-labelledby="anexo"><h2 id="anexo">Cuando no sabés cómo pedir ayuda</h2><div class="annex-card"><div class="reading-cover">${cover({title:'Cuando no sabés cómo pedir ayuda'},data)}</div><div><p class="eyebrow">Anexo gratis</p>${hasAnnex ? `<a class="button primary" href="${annexUrl}" download>Descargar el anexo gratis</a>` : '<button class="button primary" type="button" disabled aria-describedby="annex-pending">Descargar el anexo gratis</button><p id="annex-pending">El anexo estará disponible próximamente.</p>'}</div></div></section><section class="reading-section" aria-labelledby="serie"><p class="eyebrow">Dos guías para acompañarte</p><h2 id="serie">Lo que no le contás a nadie</h2><div class="reading-grid help-guides">${books.slice(0,2).map(b=>card(b,data)).join('')}</div><p><a class="text-link" href="/libros/">Ver todos los libros y guías</a></p></section><p class="help-notice">Este material no reemplaza la atención de un profesional de la salud</p></div>`;
}
