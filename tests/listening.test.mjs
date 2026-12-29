import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { audiobooks, audioFiles } from '../data/audiobooks.mjs';
import { distRoot } from '../scripts/public-output.mjs';
import { root } from '../scripts/catalog.mjs';
import { createServer } from '../scripts/serve.mjs';
const qrRoutes=['/escuchar','/escuchar/cuentos-para-dormir','/escuchar/leo-luciernagas','/escuchar/milo-deja-el-panal','/escuchar/ziggy-dientes','/escuchar/leo-duerme-en-su-cama','/escuchar/cuentos-de-halloween'];
test('catálogo completo: seis libros y 21 MP3 distintos, sin cuentos pendientes',()=>{
 assert.deepEqual(audiobooks.map(book=>book.tracks.length),[10,1,1,1,1,7]);
 assert.equal(audioFiles.length,21);
 assert.equal(new Set(audioFiles.map(file=>file.source)).size,21);
 assert.ok(audiobooks.every(book=>book.tracks.every(track=>track.file)));
 assert.deepEqual(fs.readdirSync(path.join(root,'public/audio/safari-baby')).sort(),audioFiles.map(file=>path.basename(file.source)).sort());
 for(const book of audiobooks){
  if(book.tracks.length===1)assert.equal(book.tracks[0].file,book.slug+'.mp3');
  else for(const [i,track] of book.tracks.entries())assert.ok(track.file.startsWith(book.slug+'-'+String(i+1).padStart(2,'0')+'-'));
 }
});
test('QR exactos, privacidad infantil, títulos y disponibilidad',async()=>{
 const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const base='http://127.0.0.1:'+server.address().port;
  const sitemap=fs.readFileSync(path.join(distRoot,'sitemap.xml'),'utf8');
  for(const [i,route] of qrRoutes.entries()){
   const response=await fetch(base+route);assert.equal(response.status,200,route);
   const html=await response.text();
   assert.doesNotMatch(html,/Próximamente/);
   assert.match(html,/<meta name="robots" content="noindex, nofollow">/);
   assert.doesNotMatch(html,/<script|<iframe|<form|autoplay|cloudflareinsights|googletag|facebook|instagram/i);
   assert.ok(!sitemap.includes(route));
   assert.match(html,/<footer>Galumio Studio<\/footer>/);
   if(i===0){for(const book of audiobooks)assert.ok(html.includes('href="/escuchar/'+book.slug+'"'));continue;}
   const book=audiobooks[i-1];
   assert.match(html,/Escúchenlo con volumen bajo, antes de dormir\./);
   assert.doesNotMatch(html,/<a\b/);
   assert.equal((html.match(/<audio controls preload="none"/g)||[]).length,book.tracks.filter(t=>t.file).length);
   for(const track of book.tracks){assert.ok(html.includes(track.title));assert.ok(html.includes('src="/audio/safari-baby/'+track.file+'"'));}
  }
  for(const file of audioFiles){
   const original=fs.readFileSync(path.join(root,file.source));
   const response=await fetch(base+'/'+file.target);assert.equal(response.status,200);assert.equal(response.headers.get('content-type'),'audio/mpeg');
   assert.deepEqual(Buffer.from(await response.arrayBuffer()),original);
   const partial=await fetch(base+'/'+file.target,{headers:{Range:'bytes=100-199'}});assert.equal(partial.status,206);assert.deepEqual(Buffer.from(await partial.arrayBuffer()),original.subarray(100,200));
   const tail=await fetch(base+'/'+file.target,{headers:{Range:'bytes=-128'}});assert.equal(tail.status,206);assert.deepEqual(Buffer.from(await tail.arrayBuffer()),original.subarray(-128));
   assert.equal((await fetch(base+'/'+file.target,{headers:{Range:'bytes=999999999-'}})).status,416);
   const head=await fetch(base+'/'+file.target,{method:'HEAD'});assert.equal(head.headers.get('content-length'),String(original.length));assert.equal((await head.arrayBuffer()).byteLength,0);
  }
 }finally{await new Promise(resolve=>server.close(resolve));}
});
