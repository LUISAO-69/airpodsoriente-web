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

/* Frase corta de cada tarjeta: qué gana el cliente. No prometer funciones sin confirmarlas. */
window.ORIENTE_BENEFITS = {
  max:'Estilo diadema, en tu color',
  pro3:'Para llevar tu música sin cables',
  serie4:'Inalámbricos, en precio intermedio',
  pro2:'El formato Pro por menos',
  serie3:'Tus primeros inalámbricos',
  'lightning-audio':'Conectas y listo, sin cargarlos',
  watch11:'Tu día, en la muñeca',
  adaptador20:'Uno para la casa, otro para el trabajo',
  magsafe:'Acercas el celular y carga',
  cable17:'Ten siempre uno de repuesto',
  cable15:'Ten siempre uno de repuesto',
  'cable-lightning':'Ten siempre uno de repuesto',
  cargador35:'Más potencia que el de 20 W',
  cargador25:'Cargador y cable en uno',
  battery:'Carga sin buscar un enchufe',
  m15:'Batería extra para el día y los viajes',
  x8:'Un regalo listo en una sola caja',
  v59:'Un regalo listo en una sola caja'
};

/* Etiqueta para ayudar a elegir. Solo datos comprobables (no poner "más vendido" sin cifras). */
window.ORIENTE_BADGES = {
  pro3:'La Pro más reciente',
  serie3:'Inalámbricos de menor precio',
  max:'4 colores'
};

/*
 * Opiniones REALES de clientes, con su permiso. Mientras esté vacío, la sección no aparece.
 * Ejemplo: {name:'Nombre', town:'Rionegro', text:'Lo que escribió el cliente', product:'AirPods Serie 4'}
 */
window.ORIENTE_REVIEWS = [];

window.ORIENTE_DESCRIPTIONS = {
  cargador25:'Sacas el cargador, conectas y listo: trae la referencia de 25 W con cable USB-C a Lightning. Dinos qué iPhone tienes y te confirmamos que le sirve.',
  pro2:'El formato Pro sin pagar el precio de la última generación. Para tu música, tus llamadas y el camino al trabajo.',
  serie3:'Si vas a dejar los cables por primera vez, empieza aquí. Pequeños, livianos de llevar y los inalámbricos de menor precio de la tienda.',
  max:'Para quien prefiere diadema. Elige el color que va contigo: negro, plateado, lila o rosado.',
  'lightning-audio':'Los conectas a la entrada Lightning y suenan. Sin emparejar y sin acordarte de cargarlos.',
  pro3:'La generación Pro más reciente de nuestra tienda. Para quien usa los audífonos todos los días y quiere estrenar lo último del catálogo.',
  serie4:'El punto medio: inalámbricos de la serie 4, por menos que los Pro de tercera generación.',
  watch11:'El diseño de la Serie 11 de nuestra selección de relojes.',
  adaptador20:'Deja uno en la casa y otro en el trabajo, y no vuelvas a cargar con el mismo para todas partes. Potencia anunciada de 20 W.',
  magsafe:'Acercas el celular y se pega para cargar, sin buscar la entrada del cable. Para equipos compatibles: dinos tu modelo y te confirmamos.',
  cable17:'El cable de repuesto que se agradece cuando el otro falla. Referencia para iPhone 17 Pro Max.',
  cable15:'El cable de repuesto que se agradece cuando el otro falla. Para iPhone Serie 15.',
  'cable-lightning':'Conecta tu equipo Lightning a un cargador USB-C. Uno para la casa, otro para el bolso.',
  cargador35:'La opción de mayor potencia anunciada de nuestra tienda: 35 W. Dinos tu modelo y te confirmamos la compatibilidad.',
  battery:'Se pega a tu celular y carga mientras sigues en lo tuyo. Para equipos compatibles; te confirmamos la capacidad antes de comprar.',
  m15:'Para los días largos, los paseos y los viajes: batería portátil anunciada de 10.000 mAh. La referencia exacta M15 / E338 se confirma en tu pedido.',
  x8:'Reloj y accesorios en una sola caja, para resolver el regalo de una vez. Te contamos qué trae y los colores antes de pagar.',
  v59:'Varios accesorios en una sola caja, para resolver el regalo de una vez. Te contamos qué trae y los colores antes de pagar.'
};

/* "Combina bien con": sugerencia de la tienda (no decir "comprados juntos" sin datos de ventas). */
window.ORIENTE_PAIRS = {
  pro3:['cargador25','Tu música lista y tu iPhone con carga.'],
  serie4:['battery','Música y batería para pasar el día afuera.'],
  pro2:['m15','Música y batería para los viajes.'],
  max:['adaptador20','Para tener siempre un enchufe listo.'],
  serie3:['adaptador20','Lo básico para la casa y la calle.'],
  'lightning-audio':['adaptador20','Audio por cable y un adaptador de repuesto.'],
  magsafe:['adaptador20','La base magnética y el adaptador para enchufarla.'],
  'cable-lightning':['adaptador20','Cable y adaptador: el juego completo.'],
  cable15:['cargador35','Cable y cargador: el juego completo.'],
  cable17:['cargador35','Cable y cargador: el juego completo.'],
  cargador35:['cable15','Cargador y cable: el juego completo.'],
  adaptador20:['cable-lightning','Adaptador y cable: el juego completo.'],
  cargador25:['battery','Carga en la casa y carga en la calle.'],
  battery:['magsafe','Carga magnética afuera y en la mesa de noche.'],
  m15:['cable15','La batería y un cable para dejar con ella.'],
  x8:['adaptador20','El regalo y un adaptador para estrenarlo.'],
  v59:['adaptador20','El regalo y un adaptador para estrenarlo.']
};

/* Tabla "Tres audífonos. Uno es el tuyo." El orden y la sugerencia los define la tienda. */
window.ORIENTE_COMPARE = {
  suggested:'serie4',
  rows:[
    {id:'serie3', pitch:'Para empezar', who:'Vas a dejar los cables por primera vez o quieres un par de respaldo.', plus:'El menor precio en inalámbricos'},
    {id:'serie4', pitch:'El punto medio', who:'Los usas a diario y quieres cuidar el presupuesto.', plus:'Serie más nueva, por menos que los Pro 3'},
    {id:'pro3', pitch:'Para estrenar lo último', who:'Prefieres el formato Pro y no quieres quedarte con la duda.', plus:'La Pro más reciente de la tienda'}
  ]
};

/* Momentos del día: cada escena muestra un producto resolviendo algo. */
window.ORIENTE_MOMENTS = [
  {time:'6:40 a. m.', tab:'De camino', id:'serie4', title:'El bus va lleno. Tú vas en tu canción.', text:'Sacas los audífonos del estuche, pones tu lista y el viaje se hace corto. Sin cables enredados en el bolsillo.'},
  {time:'2:15 p. m.', tab:'Por fuera', id:'battery', title:'12 % de batería. Y sigues tranquilo.', text:'Se pega al celular y sigues con el mapa, las fotos y la llamada que faltaba. Sin pedir un enchufe prestado.'},
  {time:'7:30 p. m.', tab:'Tu momento', id:'max', title:'Te los pones y ya es tu rato.', text:'Para cocinar, caminar o no hacer nada. Estilo diadema, en el color que va contigo.'},
  {time:'10:50 p. m.', tab:'A dormir', id:'magsafe', title:'Sueltas el celular y empieza a cargar.', text:'Sin buscar la punta del cable en la oscuridad. Mañana arrancas con batería.'}
];
