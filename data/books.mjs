// Enlaces suministrados por Gastón el 12/12/2026. Sin precios inferidos.
const payhip = code => 'https://payhip.com/b/' + code;
const amazon = code => 'https://www.amazon.com/dp/' + code;
export const store = 'https://payhip.com/GalumioStudio';
export const books = [
  { title:'Me cuesta que me mires', section:'Autoayuda', description:'Una guía de la serie «Lo que no le contás a nadie».', offers:[['Payhip',payhip('Dybzq')],['Kindle',amazon('B0HVDJKGTR')]] },
  { title:'Decir que no sin culpa', section:'Autoayuda', description:'Una guía de la serie «Lo que no le contás a nadie».', offers:[['Payhip',payhip('hCPR3')],['Kindle',amazon('B0HV985W89')]] },
  { title:'When You Look at Me (EN)', section:'Autoayuda', description:'Una lectura de autoayuda en inglés.', offers:[['Payhip',payhip('z1N6M')]] },
  { title:'Saying No Without Guilt (EN)', section:'Autoayuda', description:'Una guía en inglés sobre decir que no sin culpa.', offers:[['Payhip',payhip('7r20I')]] },
  { title:'Milo deja el pañal', section:'Safari Baby: cuentos', description:'Un cuento para acompañar el momento de dejar el pañal.', offers:[['Payhip · libro',payhip('FtgvM')],['Payhip · libro + juegos',payhip('2WUTC')],['Tapa blanda',amazon('B0HVCT6N98')]] },
  { title:'Milo Says Bye-Bye to Diapers (EN)', section:'Safari Baby: cuentos', description:'El cuento de Milo para dejar el pañal, en inglés.', offers:[['Payhip',payhip('Y9T5P')],['Paperback',amazon('B0HVSMNBKG')]] },
  { title:'Safari Baby: 10 cuentos para dormir', section:'Safari Baby: cuentos', description:'Diez cuentos de Safari Baby para la hora de dormir.', imageId:'safari-baby-cuentos-para-dormir-es', offers:[['Hotmart','https://pay.hotmart.com/B108695914W']] },
  // TODO: Safari Baby Halloween ES: reemplazar tienda por enlace directo.
  { title:'Safari Baby Halloween (ES)', section:'Safari Baby: cuentos', description:'Una aventura de Halloween en español.', imageId:'safari-baby-halloween-es', offers:[['Ver en Payhip',store]] },
  // TODO: Safari Baby Halloween EN: reemplazar tienda por enlace directo.
  { title:'Safari Baby Halloween (EN)', section:'Safari Baby: cuentos', description:'Una aventura de Halloween en inglés.', imageId:'safari-baby-halloween-en', offers:[['Ver en Payhip',store]] },
  // TODO: Safari Baby Bedtime Stories EN: reemplazar tienda por enlace directo.
  { title:'Safari Baby: Bedtime Stories (EN)', section:'Safari Baby: cuentos', description:'Cuentos de Safari Baby para dormir, en inglés.', imageId:'safari-baby-bedtime-stories', offers:[['Ver en Payhip',store]] },
  // TODO: Safari Baby: Leo · Bundle bilingüe: reemplazar tienda por enlace directo.
  { title:'Safari Baby: Leo · Bundle bilingüe', section:'Safari Baby: cuentos', description:'Una lectura de Safari Baby en español e inglés.', imageId:'leo-bundle-bilingue', offers:[['Ver en Payhip',store]] },
  { title:'Safari Baby: Libro de actividades', section:'Libros de actividades', description:'Actividades de Safari Baby en español.', offers:[['Amazon',amazon('B0HTQW59WH')]] },
  { title:'Safari Baby Activity Book (EN)', section:'Libros de actividades', description:'Actividades de Safari Baby en inglés.', imageId:'safari-baby-activity-book', offers:[['Amazon',amazon('B0HTQXB9RL')]] }
];
export const annexSource = 'public/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf';
export const annexUrl = '/descargas/Anexo_Cuando_no_sabes_como_pedir_ayuda.pdf';
