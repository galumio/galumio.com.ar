import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {distRoot,publicPlan} from '../scripts/public-output.mjs';
import {analyticsSnippet} from '../templates/analytics.mjs';
import {annexLandingUrl} from '../templates/annex.mjs';
import {annexUrl} from '../data/books.mjs';
import {createServer} from '../scripts/serve.mjs';
const withoutComments=html=>html.replace(/<!--[\s\S]*?-->/g,'');
test('Cloudflare se prepara una sola vez fuera de audiolibros, incluidas páginas históricas y 404',()=>{
 for(const file of publicPlan().files.filter(f=>f.endsWith('.html') && !f.startsWith('escuchar/'))){
  const html=fs.readFileSync(path.join(distRoot,file),'utf8');
  assert.equal((html.match(/static.cloudflareinsights.com\/beacon.min.js/g)||[]).length,1,file);
 }
});
test('marcador no carga Cloudflare; token válido activa módulo y rechaza contenido inyectable',()=>{
 assert.ok(!withoutComments(analyticsSnippet('TOKEN_CLOUDFLARE')).includes('<script'));
 const active=analyticsSnippet('0123456789abcdef0123456789abcdef');
 assert.ok(active.startsWith('<script type="module"'));
 assert.ok(active.includes('"spa":false'));
 assert.throws(()=>analyticsSnippet('\"><script>alert(1)</script>'));
});
test('intermedia sirve el visor y el enlace directo sin redirección ni indexación',async()=>{
 const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const base='http://127.0.0.1:'+server.address().port;
  const response=await fetch(base+annexLandingUrl);assert.equal(response.status,200);
  const html=await response.text();
  assert.ok(html.includes('src="'+annexUrl+'" title="Anexo:'));
  assert.ok(html.includes('href="'+annexUrl+'" download'));
  assert.ok(html.includes('name="robots" content="noindex,follow"'));
  assert.doesNotMatch(html,/http-equiv="refresh"|location\.replace|setTimeout/);
  const sitemap=await (await fetch(base+'/sitemap.xml')).text();assert.ok(!sitemap.includes(annexLandingUrl));
  assert.equal((await fetch(base+annexUrl)).status,200);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
