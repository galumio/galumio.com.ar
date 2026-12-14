import { annexUrl } from '../data/books.mjs';

export const annexLandingUrl='/descargas/anexo-ayuda/';
export function annexPage() {
  return `<section class="shell annex-page"><h1>Cuando no sabés cómo pedir ayuda</h1><p>Leé el anexo gratis acá o guardalo para después.</p><p><a class="button primary" href="${annexUrl}" download>Descargar el PDF gratis</a> <a class="button quiet" href="/ayuda/">Volver a las líneas de ayuda</a></p><p>Si el visor no aparece, <a class="text-link" href="${annexUrl}">abrí el PDF directamente</a>.</p><iframe class="annex-viewer" src="${annexUrl}" title="Anexo: Cuando no sabés cómo pedir ayuda"></iframe><p class="fine-print">Este material no reemplaza la atención de un profesional de la salud</p></section>`;
}
