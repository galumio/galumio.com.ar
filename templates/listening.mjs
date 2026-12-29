import { audiobooks, audioBase } from '../data/audiobooks.mjs';
import { esc } from './site.mjs';
function cover(book, products) {
  const image = products.find(product => product.id === book.product)?.image;
  return image ? `<img class="cover" src="${esc(image.display)}" alt="Portada de ${esc(book.title)}" width="${image.width}" height="${image.height}" decoding="async">` : `<div class="cover color-cover ${book.tone}" aria-hidden="true"><span>Safari Baby</span><span>✦</span></div>`;
}
function document(title, body) {
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${esc(title)} · Safari Baby</title><meta name="description" content="Historias de Safari Baby para escuchar juntos."><link rel="stylesheet" href="/assets/css/listening.css"></head><body><main>${body}</main><footer>Galumio Studio</footer></body></html>`;
}
export function listeningIndex(products) {
  return document('Audiolibros', `<header><p class="eyebrow">Safari Baby</p><h1>Un ratito para escuchar</h1><p>Cuentos para compartir, con calma.</p></header><ul class="books">${audiobooks.map(book => `<li><a class="book" href="/escuchar/${book.slug}">${cover(book, products)}<div><h2>${esc(book.title)}</h2><p>${book.tracks.some(track => track.file) ? `${book.tracks.filter(track => track.file).length} ${book.tracks.filter(track => track.file).length === 1 ? 'cuento disponible' : 'cuentos disponibles'}` : 'Próximamente'}</p></div></a></li>`).join('')}</ul>`);
}
export function listeningBook(book, products) {
  return document(book.title, `<header class="book-header">${cover(book, products)}<div><p class="eyebrow">Una historia de Safari Baby</p><h1>${esc(book.title)}</h1></div></header><p class="adult-note">Escúchenlo con volumen bajo, antes de dormir.</p><ol class="tracks">${book.tracks.map((track, i) => `<li><h2 id="cuento-${i + 1}">${book.tracks.length > 1 ? `<span class="number">${String(i + 1).padStart(2, '0')} · </span>` : ''}${esc(track.title)}</h2>${track.file ? `<audio controls preload="none" aria-labelledby="cuento-${i + 1}" src="${audioBase}${track.file}">Tu navegador no admite audio HTML5.</audio>` : '<p class="soon">Próximamente</p>'}</li>`).join('')}</ol>`);
}
