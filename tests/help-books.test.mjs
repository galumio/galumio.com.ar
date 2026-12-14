import { annexLandingUrl } from '../templates/annex.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog, root } from '../scripts/catalog.mjs';
import { createServer } from '../scripts/serve.mjs';
import { distRoot } from '../scripts/public-output.mjs';
import { helpPage } from '../templates/help-books.mjs';
import { books, annexUrl, annexSource } from '../data/books.mjs';
import { helpLines } from '../templates/help-lines.mjs';
const read = route=>fs.readFileSync(path.join(distRoot,route,'index.html'),'utf8');
test('el texto editorial se conserva íntegro al renderizar Markdown',()=>{
 const source=fs.readFileSync(path.join(root,'data/web_ayuda_lineas.md'),'utf8');
 const normalize=text=>text.replace(/\s+/g,' ').replace(/\s+([.,;])/g,'$1').trim();
 const expected=source.replace(/<!--[\s\S]*?-->/g,'').replace(/^\|\s*---.*$/gm,'').replace(/^## /gm,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[|*]/g,' ');
 const actual=helpLines().replace(/<!--[\s\S]*?-->/g,'').replace(/<[^>]+>/g,' ');
 assert.equal(normalize(actual),normalize(expected));
});
test('el anexo se descarga por HTTP como PDF completo y las tapas son copias íntegras',async()=>{
 const html=read('ayuda');assert.ok(html.includes('href="'+annexLandingUrl+'"'));
 const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const response=await fetch('http://127.0.0.1:'+server.address().port+annexUrl);
  assert.equal(response.status,200);assert.equal(response.headers.get('content-type'),'application/pdf');
  assert.deepEqual(Buffer.from(await response.arrayBuffer()),fs.readFileSync(path.join(root,annexSource)));
  for(const book of books.filter(b=>b.image))assert.deepEqual(fs.readFileSync(path.join(distRoot,book.image.display)),fs.readFileSync(path.join(root,book.image.display)));
 }finally{await new Promise(resolve=>server.close(resolve));}
});
test('ayuda conserva los contactos y no exige datos ni descarga para verlos',()=>{
 const html=read('ayuda');
 for(const value of ['tel:08009990091','tel:135','tel:08003451435','tel:+541152751135','tel:144','tel:911','https://wa.me/5491127716463','https://findahelpline.com','12/12/2026','Este material no reemplaza la atención de un profesional de la salud'])assert.ok(html.includes(value),value);
 assert.doesNotMatch(html,/<form|<input/);
 assert.ok(html.indexOf('tel:911')<html.indexOf('id="anexo"'));
});
test('la descarga solo se ofrece cuando existe el anexo; siempre es gratis y directa',()=>{
 const data=loadCatalog();
 assert.ok(!helpPage(data,false).includes('href="'+annexLandingUrl+'"'));
 assert.match(helpPage(data,false),/disabled aria-describedby="annex-pending"/);
 assert.ok(helpPage(data,true).includes('href="'+annexLandingUrl+'"'));
});
test('catálogo muestra todos los libros y destinos exactos, con pestañas protegidas',()=>{
 const html=read('libros');
 assert.equal((html.match(/class="reading-card"/g)||[]).length,13);
 for(const book of books)for(const [,url] of book.offers)assert.ok(html.includes('href="'+url+'" target="_blank" rel="noopener"'),url);
 assert.equal((html.match(/class="reading-placeholder"/g)||[]).length,5);
 for(const book of books.filter(b=>b.image))assert.ok(html.includes(book.image.display));
 const links=read('links').split('aria-label="Destinos de Galumio">')[1];
 assert.ok(links.indexOf('href="/ayuda/"')<links.indexOf('href="/libros/"'));
 assert.ok(links.indexOf('href="/libros/"')<links.indexOf('class="planillas-highlight"'));
});
