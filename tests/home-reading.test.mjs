import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {distRoot, publicPlan} from '../scripts/public-output.mjs';
import {books, annexImage} from '../data/books.mjs';
const read=route=>fs.readFileSync(path.join(distRoot,route.slice(1),'index.html'),'utf8');
test('navegación global ofrece Libros y Ayuda fuera de audiolibros, con orden correcto',()=>{
 for(const route of publicPlan().routes.filter(route=>!route.startsWith('/escuchar/'))){
  const html=read(route);
  const menus=[...html.matchAll(/<nav\b[^>]*(?:class="site-nav"|aria-label="Navegación móvil"|class="studio-navigation")[^>]*>([\s\S]*?)<\/nav>/g)];
  assert.ok(menus.length,route);
  for(const [,menu] of menus){
   assert.ok(menu.includes('href="/libros/">Libros</a>'),route);
   assert.ok(menu.includes('href="/ayuda/">Ayuda</a>'),route);
   if(menu.includes('Libros en Amazon'))assert.ok(menu.indexOf('>Libros</a>')<menu.indexOf('Libros en Amazon'),route);
  }
 }
});
test('Inicio destaca ambas rutas antes del hero y usa la tapa del anexo',()=>{
 const html=read('/');const cards=html.split('aria-label="Libros y ayuda">')[1].split('</nav>')[0];
 assert.ok(cards.indexOf('href="/libros/"')<cards.indexOf('href="/ayuda/"'));
 assert.ok(cards.includes(annexImage.display));
 assert.ok(html.indexOf('class="shell home-shortcuts"')<html.indexOf('class="shell landing-hero"'));
 const sitemap=fs.readFileSync(path.join(distRoot,'sitemap.xml'),'utf8');
 for(const route of ['/ayuda/','/libros/'])assert.equal(sitemap.split('<loc>https://galumio.com.ar'+route+'</loc>').length-1,1);
});
test('Safari Baby tiene los seis enlaces directos autorizados y conserva sus otras tiendas',()=>{
 const html=read('/libros/');
 for(const code of ['HJGdE','KVDu2','AVaLC','463o5','gRrV4','cLazk'])assert.ok(html.includes('href="https://payhip.com/b/'+code+'" target="_blank" rel="noopener"'));
 assert.ok(!html.includes('https://payhip.com/GalumioStudio'));
 const bilingual=books.find(b=>b.title==='Safari Baby Bedtime Stories, edición bilingüe');
 assert.equal(bilingual.offers[0][1],'https://payhip.com/b/AVaLC');
 assert.ok(html.includes('https://pay.hotmart.com/B108695914W'));
 assert.ok(html.includes('https://www.amazon.com/dp/B0HTQXB9RL'));
});
