import fs from 'node:fs';
import { esc } from './site.mjs';

// Renderiza el formato del texto editorial sin cambiar sus palabras.
export function helpLines() {
  const source=fs.readFileSync(new URL('../data/web_ayuda_lineas.md',import.meta.url),'utf8');
  const inline=text=>esc(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>').replace(/^\*([^*]+)\*$/,'<em>$1</em>');
  const blocks=source.trim().split(/\r?\n\s*\r?\n/);
  return '<section class="help-lines" aria-labelledby="help-urgent">'+blocks.map(block=>{
    if(block.startsWith('<!--'))return block;
    if(block.startsWith('## '))return '<h2 id="help-urgent">'+inline(block.slice(3))+'</h2>';
    if(block.startsWith('|')){
      const rows=block.split(/\r?\n/).map(row=>row.split('|').slice(1,-1).map(cell=>cell.trim()));
      return '<table><thead><tr>'+rows[0].map(cell=>'<th scope="col">'+inline(cell)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(2).map(row=>'<tr>'+row.map((cell,i)=>i===0?'<th scope="row">'+inline(cell)+'</th>':'<td>'+inline(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    }
    return '<p>'+inline(block)+'</p>';
  }).join('\n')+'</section>';
}
