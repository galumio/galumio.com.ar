// Enlaces suministrados por Gastón el 12/12/2026. Sin precios inferidos.
const payhip = code => 'https://payhip.com/b/' + code;
const amazon = code => 'https://www.amazon.com/dp/' + code;
export const store = 'https://payhip.com/GalumioStudio';
export const books = [
  { title:'Me cuesta que me mires', image:{display:'/assets/tapas/guia1-me-cuesta-que-me-mires.jpg',width:900,height:1274}, section:'Autoayuda', description:'Una guía de la serie «Lo que no le contás a nadie».', offers:[['Payhip',payhip('Dybzq')],['Kindle',amazon('B0HVDJKGTR')]] },
  { title:'Decir que no sin culpa', image:{display:'/assets/tapas/guia2-decir-que-no-sin-culpa.jpg',width:900,height:1274}, section:'Autoayuda', description:'Una guía de la serie «Lo que no le contás a nadie».', offers:[['Payhip',payhip('hCPR3')],['Kindle',amazon('B0HV985W89')]] },
  { title:'When You Look at Me (EN)', image:{display:'/assets/tapas/guide1-when-you-look-at-me.jpg',width:900,height:1278}, section:'Autoayuda', description:'Una lectura de autoayuda en inglés.', offers:[['Payhip',payhip('z1N6M')]] },
  { title:'Saying No Without Guilt (EN)', image:{display:'/assets/tapas/guide2-saying-no-without-guilt.jpg',width:900,height:1278}, section:'Autoayuda', description:'Una guía en inglés sobre decir que no sin culpa.', offers:[['Payhip',payhip('7r20I')]] },
  { title:'Milo deja el pañal', image:{display:'/assets/tapas/milo-deja-el-panal.jpg',width:900,height:900}, section:'Safari Baby: cuentos', description:'Un cuento para acompañar el momento de dejar el pañal.', offers:[['Payhip · libro',payhip('FtgvM')],['Payhip · libro + juegos',payhip('2WUTC')],['Tapa blanda',amazon('B0HVCT6N98')]] },
  { title:'Milo Says Bye-Bye to Diapers (EN)', image:{display:'/assets/tapas/milo-bye-bye-diapers.jpg',width:900,height:900}, section:'Safari Baby: cuentos', description:'El cuento de Milo para dejar el pañal, en inglés.', offers:[['Payhip',payhip('Y9T5P')],['Paperback',amazon('B0HVSMNBKG')]] },
  { title:'Safari Baby: 10 cuentos para dormir', section:'Safari Baby: cuentos', description:'Diez cuentos de Safari Baby para la hora de dormir.', offers:[['Hotmart','https://pay.hotmart.com/B108695914W']] },
  // TODO: Safari Baby Halloween ES: reemplazar tienda por enlace directo.
  { title:'Safari Baby Halloween (ES)', section:'Safari Baby: cuentos', description:'Una aventura de Halloween en español.', offers:[['Ver en Payhip',store]] },
  // TODO: Safari Baby Halloween EN: reemplazar tienda por enlace directo.
  { title:'Safari Baby Halloween (EN)', section:'Safari Baby: cuentos', description:'Una aventura de Halloween en inglés.', offers:[['Ver en Payhip',store]] },
  // TODO: Safari Baby Bedtime Stories EN: reemplazar tienda por enlace directo.
  { title:'Safari Baby: Bedtime Stories (EN)', section:'Safari Baby: cuentos', description:'Cuentos de Safari Baby para dormir, en inglés.', offers:[['Ver en Payhip',store]] },
  // TODO: Safari Baby: Leo · Bundle bilingüe: reemplazar tienda por enlace directo.
  { title:'Safari Baby: Leo · Bundle bilingüe', section:'Safari Baby: cuentos', description:'Una lectura de Safari Baby en español e inglés.', offers:[['Ver en Payhip',store]] },
  { title:'Safari Baby: Libro de actividades', image:{display:'/assets/tapas/safari-baby-actividades.jpg',width:680,height:880}, section:'Libros de actividades', description:'Actividades de Safari Baby en español.', offers:[['Amazon',amazon('B0HTQW59WH')]] },
  { title:'Safari Baby Activity Book (EN)', image:{display:'/assets/tapas/safari-baby-activity-book.jpg',width:680,height:880}, section:'Libros de actividades', description:'Actividades de Safari Baby en inglés.', offers:[['Amazon',amazon('B0HTQXB9RL')]] }
];
export const annexSource = 'public/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf';
export const annexUrl = '/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf';
export const annexImage = {display:'/assets/tapas/Anexo_Cuando_no_sabes_como_pedir_ayuda_tapa.jpg',width:1600,height:2272};
