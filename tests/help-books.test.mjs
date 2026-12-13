import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog } from '../scripts/catalog.mjs';
import { distRoot } from '../scripts/public-output.mjs';
import { helpPage } from '../templates/help-books.mjs';
import { books, annexUrl } from '../data/books.mjs';
const read = route=>fs.readFileSync(path.join(distRoot,route,'index.html'),'utf8');
test('ayuda conserva los contactos y no exige datos ni descarga para verlos',()=>{
 const html=read('ayuda');
 for(const value of ['tel:08009990091','tel:135','tel:08003451435','tel:+541152751135','tel:144','tel:911','https://wa.me/5491127716463','https://findahelpline.com','12/12/2026','Este material no reemplaza la atención de un profesional de la salud'])assert.ok(html.includes(value),value);
 assert.doesNotMatch(html,/<form|<input|<script/);
 assert.ok(html.indexOf('tel:911')<html.indexOf('id="anexo"'));
});
test('la descarga solo se ofrece cuando existe el anexo; siempre es gratis y directa',()=>{
 const data=loadCatalog();
 assert.ok(!helpPage(data,false).includes('href="'+annexUrl+'"'));
 assert.match(helpPage(data,false),/disabled aria-describedby="annex-pending"/);
 assert.ok(helpPage(data,true).includes('href="'+annexUrl+'" download'));
});
test('catálogo muestra todos los libros y destinos exactos, con pestañas protegidas',()=>{
 const html=read('libros');
 assert.equal((html.match(/class="reading-card"/g)||[]).length,13);
 for(const book of books)for(const [,url] of book.offers)assert.ok(html.includes('href="'+url+'" target="_blank" rel="noopener"'),url);
 assert.ok(html.includes('/assets/images/catalog/leo-bilingual-bundle.jpg'));
 const links=read('links');
 assert.ok(links.indexOf('href="/ayuda/"')<links.indexOf('href="/libros/"'));
 assert.ok(links.indexOf('href="/libros/"')<links.indexOf('class="planillas-highlight"'));
});
