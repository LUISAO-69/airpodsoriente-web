/*
 * Catálogo de AirPods Oriente.
 * Para cambiar un precio, edita "price". Para marcar agotado: soldOut: true.
 * price: null = "Precio por confirmar".
 */
window.ORIENTE_PRODUCTS = [
  {id:'pro2', name:'AirPods Pro 2 · Segunda generación', category:'Audio', seasonal:false, price:75000, image:'/products/studio-pro2.webp', imageNote:'Imagen de referencia · Presentación de estudio'},
  {id:'serie3', name:'AirPods · Serie 3', category:'Audio', seasonal:false, price:49000, image:'/products/studio-serie3.webp'},
  {id:'max', name:'AirPods Max · Imantados', category:'Audio', seasonal:false, price:130000, image:'/products/studio-max-negro.webp',
    colors:['Negro','Plateado','Lila','Rosado'],
    colorImages:{Rosado:'/products/studio-max-rosado.webp', Lila:'/products/studio-max-lila.webp', Negro:'/products/studio-max-negro.webp', Plateado:'/products/studio-max-plateado.webp'}},
  {id:'lightning-audio', name:'Manos libres Lightning', category:'Audio', seasonal:false, price:29000, image:'/products/studio-lightning-audio.webp'},
  {id:'pro3', name:'AirPods Pro · Tercera generación', category:'Audio', seasonal:false, price:110000, image:'/products/studio-pro3.webp'},
  {id:'serie4', name:'AirPods · Serie 4', category:'Audio', seasonal:false, price:79000, image:'/products/studio-serie4.webp', imageNote:'Imagen de referencia · Presentación de estudio'},
  {id:'watch11', name:'Watch Serie 11', category:'Relojes', seasonal:false, price:null, image:'/products/studio-watch11.webp', soldOut:true},
  {id:'adaptador20', name:'Adaptador de corriente · 20 W', category:'Carga', seasonal:false, price:25000, image:'/products/studio-adaptador20.webp'},
  {id:'magsafe', name:'Cargador magnético MagSafe', category:'Carga', seasonal:false, price:49000, image:'/products/studio-magsafe.webp'},
  {id:'cable17', name:'Cable para iPhone 17 Pro Max', category:'Cables', seasonal:false, price:30000, image:'/products/studio-cable17.webp'},
  {id:'cable15', name:'Cable para iPhone · Serie 15', category:'Cables', seasonal:false, price:25000, image:'/products/studio-cable15.webp'},
  {id:'cable-lightning', name:'Cable Lightning a USB-C', category:'Cables', seasonal:false, price:25000, image:'/products/studio-cable-lightning.webp'},
  {id:'cargador35', name:'Cargador para iPhone · 35 W', category:'Carga', seasonal:false, price:49000, image:'/products/studio-cargador35.webp'},
  {id:'battery', name:'Batería magnética · Battery Pack', category:'Baterías', seasonal:false, price:79000, image:'/products/studio-battery.webp'},
  {id:'m15', name:'Powerbank M15 / E338 · 10.000 mAh', category:'Baterías', seasonal:false, price:80000, image:'/products/studio-m15.webp'},
  {id:'x8', name:'Smartwatch X8 Combo', category:'Diciembre', seasonal:true, price:89900, image:'/products/studio-x8.webp'},
  {id:'v59', name:'Combo V59', category:'Diciembre', seasonal:true, price:79900, image:'/products/studio-v59.webp'},
  {id:'cargador25', name:'Cargador para iPhone · 25 W · Lightning', category:'Carga', seasonal:false, price:45000, image:'/products/studio-cargador25-lightning-v2.webp', imageNote:'Imagen de referencia · Presentación de estudio'}
];

window.ORIENTE_DESCRIPTIONS = {
  cargador25:'Cargador de la referencia 25 W con cable USB-C a Lightning. Confirma potencia, compatibilidad y accesorios incluidos antes de comprar.',
  pro2:'La referencia Pro de segunda generación de nuestra selección de audio.',
  serie3:'Un formato compacto para acompañar tu música y tus conversaciones.',
  max:'Audio en formato diadema, en la versión imantada de nuestro catálogo.',
  'lightning-audio':'Audífonos con cable y entrada Lightning. Para quienes prefieren una conexión directa.',
  pro3:'La referencia Pro de tercera generación de nuestra colección de audio.',
  serie4:'La serie 4 de nuestra selección de audífonos inalámbricos.',
  watch11:'El diseño de la Serie 11 de nuestra selección de relojes.',
  adaptador20:'Adaptador anunciado con potencia de 20 W. Confirma el protocolo y la compatibilidad de tu equipo.',
  magsafe:'Carga magnética para equipos compatibles. Consulta los requisitos para tu modelo.',
  cable17:'Cable de la referencia para iPhone 17 Pro Max. Confirma conectores y compatibilidad antes de elegir.',
  cable15:'Cable para iPhone Serie 15. Confirma los conectores que necesitas.',
  'cable-lightning':'Conexión Lightning a USB-C para equipos compatibles.',
  cargador35:'Cargador anunciado con potencia de 35 W. Consulta compatibilidad y presentación.',
  battery:'Una alternativa de batería magnética para llevar contigo. Confirma compatibilidad y capacidad de esta versión.',
  m15:'Batería portátil anunciada de 10.000 mAh. La referencia exacta M15 / E338 se confirma con la cotización.',
  x8:'Un combo de nuestra selección especial de diciembre. Consulta el contenido, los colores y la disponibilidad.',
  v59:'Una opción de regalo de temporada. Confirma los accesorios incluidos y los colores disponibles.'
};
