const tracks = (titles, files = []) => titles.map((title, i) => ({ title, file: files[i] || null }));
export const audioBase = '/audio/safari-baby/';
export const audiobooks = [
  { slug: 'cuentos-para-dormir', title: 'Cuentos para dormir', product: 'safari-baby-cuentos-para-dormir-es', tone: 'night', tracks: tracks([
    'Leo y el sol dormilón', 'Ellie y las gotas de lluvia', 'Gigi cuenta las estrellas', 'La raya perdida de Ziggy', 'Toby y el viento susurrador', 'Milo no puede dejar de saltar', 'La noche en que la luna se perdió', 'La manta de hojas', 'El árbol de la canción de cuna', 'Buenas noches, Valle Safari Baby'
  ], ["cuentos-para-dormir-01-leo-y-el-sol-dormilon.mp3","cuentos-para-dormir-02-ellie-y-las-gotas-de-lluvia.mp3","cuentos-para-dormir-03-gigi-cuenta-las-estrellas.mp3","cuentos-para-dormir-04-la-raya-perdida-de-ziggy.mp3","cuentos-para-dormir-05-toby-y-el-viento-susurrador.mp3","cuentos-para-dormir-06-milo-no-puede-dejar-de-saltar.mp3","cuentos-para-dormir-07-la-noche-en-que-la-luna-se-perdio.mp3","cuentos-para-dormir-08-la-manta-de-hojas.mp3","cuentos-para-dormir-09-el-arbol-de-la-cancion-de-cuna.mp3","cuentos-para-dormir-10-buenas-noches-valle-safari-baby.mp3"]) },
  { slug: 'leo-luciernagas', title: 'Leo y el camino de las luciérnagas', product: 'leo-luciernagas-es', tone: 'forest', tracks: tracks(['Leo y el camino de las luciérnagas'], ['leo-luciernagas.mp3']) },
  { slug: 'milo-deja-el-panal', title: 'Milo deja el pañal', tone: 'peach', tracks: tracks(['Milo deja el pañal'], ['milo-deja-el-panal.mp3']) },
  { slug: 'ziggy-dientes', title: 'Ziggy no se quiere lavar los dientes', tone: 'sky', tracks: tracks(['Ziggy no se quiere lavar los dientes'], ['ziggy-dientes.mp3']) },
  { slug: 'leo-duerme-en-su-cama', title: 'Leo duerme en su cama', tone: 'night', tracks: tracks(['Leo duerme en su cama'], ['leo-duerme-en-su-cama.mp3']) },
  { slug: 'cuentos-de-halloween', title: 'Cuentos de Halloween', product: 'safari-baby-halloween-es', tone: 'plum', tracks: tracks([
    'Leo y el pequeño fantasma amistoso', 'Ellie y la calabaza luminosa', 'Gigi y el disfraz de luz de luna', 'Ziggy y el desfile de sombras', 'Toby y el sonido misterioso', 'Milo y el último dulce', 'Noche de Halloween en el Valle Safari Baby'
  ], ["cuentos-de-halloween-01-leo-y-el-pequeno-fantasma-amistoso.mp3","cuentos-de-halloween-02-ellie-y-la-calabaza-luminosa.mp3","cuentos-de-halloween-03-gigi-y-el-disfraz-de-luz-de-luna.mp3","cuentos-de-halloween-04-ziggy-y-el-desfile-de-sombras.mp3","cuentos-de-halloween-05-toby-y-el-sonido-misterioso.mp3","cuentos-de-halloween-06-milo-y-el-ultimo-dulce.mp3","cuentos-de-halloween-07-noche-de-halloween-en-el-valle-safari-baby.mp3"]) }
];
export const listeningRoutes = ['/escuchar/', ...audiobooks.map(book => `/escuchar/${book.slug}/`)];
export const audioFiles = audiobooks.flatMap(book => book.tracks.filter(track => track.file).map(track => ({ source: 'public' + audioBase + track.file, target: audioBase.slice(1) + track.file })));
