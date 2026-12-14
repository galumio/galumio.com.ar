import fs from 'node:fs';

export function analyticsSnippet(token) {
  if(token !== 'TOKEN_CLOUDFLARE' && !/^[a-f0-9]{32}$/i.test(token))throw new Error('Token de Cloudflare inválido: usar el token del snippet de Web Analytics.');
  const snippet=`<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({token,spa:false})}'></script>`;
  // El marcador prepara todas las páginas sin contactar Cloudflare en la revisión local.
  return token==='TOKEN_CLOUDFLARE' ? `<!-- Cloudflare Web Analytics pendiente de token real\n${snippet}\n-->` : snippet;
}
export function addAnalytics(html) {
  const {cloudflareToken}=JSON.parse(fs.readFileSync(new URL('../data/analytics.json',import.meta.url),'utf8'));
  return html.replace('</body>',analyticsSnippet(cloudflareToken)+'\n</body>');
}
