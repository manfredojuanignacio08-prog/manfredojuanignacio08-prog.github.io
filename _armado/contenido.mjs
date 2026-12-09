// Contenido del portafolio: lo comparten las dos versiones (A «Placa» y B «Mesa»).
// Todo dato sale de los proyectos, los certificados y lo que Juan Ignacio confirmó.

export const persona = {
  nombre: 'Juan Ignacio Manfredo',
  rol: 'Técnico en informática',
  lugar: 'Buenos Aires',
  busco: 'Busco mi primera experiencia en desarrollo de software, ciberseguridad o datos.',
  linkedin: 'https://www.linkedin.com/in/juan-ignacio-manfredo-0aba21378/',
  github: 'https://github.com/manfredojuanignacio08-prog',
  sitio: 'https://manfredojuanignacio08-prog.github.io/',
};

// estado: terminado | en-curso | proximo
export const estudios = [
  {
    id: 'tecnicatura',
    titulo: 'Técnico en Informática Personal y Profesional',
    corto: 'Técnico en Informática, ILM',
    donde: 'Instituto Leonardo Murialdo, Villa Bosch',
    cuando: '2020 a 2026',
    estado: 'en-curso',
    estadoTexto: 'Último año, egreso en diciembre de 2026',
    detalle: 'Secundaria técnica en informática: hardware, programación, redes y gestión de proyectos.',
  },
  {
    id: 'hacking',
    titulo: 'Experto Universitario en Hacking Ético',
    corto: 'Hacking Ético, UTN-BA',
    donde: 'Universidad Tecnológica Nacional, Facultad Regional Buenos Aires',
    cuando: 'Marzo a noviembre de 2026',
    estado: 'terminado',
    estadoTexto: 'Terminado en noviembre de 2026, 180 horas',
    detalle: 'Curso universitario a distancia de 180 horas, de la Secretaría de Cultura y Extensión Universitaria.',
  },
  {
    id: 'utn',
    titulo: 'Ingreso a la UTN FRBA',
    corto: 'UTN, Facultad Regional Buenos Aires',
    donde: 'Universidad Tecnológica Nacional, Facultad Regional Buenos Aires',
    cuando: 'Desde 2027',
    estado: 'proximo',
    estadoTexto: 'Próximo, desde 2027',
    detalle: 'El paso siguiente: empiezo la universidad en 2027.',
  },
];

export const pasantia = {
  titulo: 'Técnico informático',
  donde: 'Instituto Leonardo Murialdo',
  cuando: 'Marzo a diciembre de 2025',
  meses: 10,
  tareas: [
    'Mantenimiento, diagnóstico y reparación de PCs',
    'Clonación y armado de equipos',
    'Instalación y puesta a punto de Windows, Office y DeepFreeze',
    'Soporte a docentes y alumnos',
    'Configuración de redes',
  ],
};

// cable: web | hard | ia | juego | gestion (tipo principal, el color del cable en A)
export const categorias = [
  { id: 'web', nombre: 'Apps web', cable: 'web' },
  { id: 'hardware', nombre: 'Hardware e IoT', cable: 'hard' },
  { id: 'juegos', nombre: 'Juegos', cable: 'juego' },
  { id: 'ia', nombre: 'Inteligencia artificial', cable: 'ia' },
  { id: 'gestion', nombre: 'Gestión', cable: 'gestion' },
];

export const proyectos = [
  {
    slug: 'a-punto',
    nombre: 'A Punto',
    anio: 2026,
    tipo: 'App web',
    cats: ['web', 'ia'],
    cable: 'web',
    corto: 'Timers de cocina y 52 recetas',
    resumen: 'Timers de cocina con alarma y un recetario argentino de 52 recetas con fotos, para cocinar paso a paso con las porciones que necesites.',
    texto: [
      'A Punto junta lo que hace falta para cocinar en casa: timers con alarma y un recetario argentino de 52 recetas con fotos, de los fideos con tuco al locro, para seguir paso a paso con las porciones que necesites.',
      'Los tiempos de siempre están a un toque (fideos, arroz, huevo duro, milanesas al horno) y cada timer suena con su propia melodía. Además arma recetas con lo que tenés en la heladera, lleva una lista de compras, convierte medidas y avisa qué recetas necesitan un utensilio que no tenés.',
      'Es gratis y no pide registrarse.',
    ],
    tiene: ['Timers con alarma y melodía propia', 'Recetario de 52 recetas en 9 categorías', 'Recetas con lo que hay en la heladera', 'Lista de compras y conversor de medidas'],
    tec: ['HTML', 'CSS', 'JavaScript', 'IA'],
    estado: 'Andando en línea',
    host: 'a-punto-cocina.netlify.app',
    url: 'https://a-punto-cocina.netlify.app/',
    links: [
      { texto: 'Abrir A Punto', url: 'https://a-punto-cocina.netlify.app/', principal: true },
      { texto: 'Ver el recetario', url: 'https://a-punto-cocina.netlify.app/recetas/' },
    ],
    img: { src: 'a-punto.jpg', w: 960, h: 600 },
    capturas: [
      { src: 'a-punto.jpg', w: 960, h: 600, alt: 'Inicio de A Punto con los timers' },
      { src: 'a-punto-recetas.jpg', w: 960, h: 600, alt: 'El recetario argentino de A Punto' },
    ],
  },
  {
    slug: 'saldado',
    nombre: 'Saldado',
    anio: 2026,
    tipo: 'App web',
    cats: ['web'],
    cable: 'web',
    corto: 'Dividí la cuenta al centavo',
    resumen: 'Dividí la cuenta del bar, el asado o el cumpleaños: cada uno paga lo suyo, al centavo, y sabés quién le transfiere a quién.',
    texto: [
      'Saldado divide la cuenta del bar, el asado o el cumpleaños. En la cuenta detallada, en cinco pasos, cada uno paga lo suyo, al centavo, con propina, cubierto, descuentos e invitados. En partes iguales alcanza con el total y cuántos son.',
      'Al final dice quién le transfiere a quién y arma el mensaje para mandar por WhatsApp. Las cuentas quedan anotadas en el dispositivo para volver a abrirlas.',
      'Tiene modo oscuro, es gratis y no pide registrarse.',
    ],
    tiene: ['Cuenta detallada o en partes iguales', 'Propina, cubierto, descuentos e invitados', 'Quién le transfiere a quién', 'Mensaje listo para WhatsApp'],
    tec: ['HTML', 'CSS', 'JavaScript'],
    estado: 'Andando en línea',
    host: 'saldado-arg.netlify.app',
    url: 'https://saldado-arg.netlify.app/',
    links: [{ texto: 'Abrir Saldado', url: 'https://saldado-arg.netlify.app/', principal: true }],
    img: { src: 'saldado.jpg', w: 960, h: 600 },
    capturas: [{ src: 'saldado.jpg', w: 960, h: 600, alt: 'Resultado de una cuenta en Saldado' }],
  },
  {
    slug: 'ambientes',
    nombre: 'Ambientes',
    anio: 2026,
    tipo: 'App web',
    cats: ['web'],
    cable: 'web',
    nuevo: true,
    corto: 'Compará deptos antes de firmar',
    resumen: 'Cargá hasta cuatro departamentos o casas, marcá qué te importa más y mirá cuál conviene, cuánto necesitás para entrar y qué negociar.',
    texto: [
      'Ambientes es una planilla para comparar departamentos y casas antes de alquilar o comprar. Cargás hasta cuatro opciones pegando el texto del aviso, leyendo una captura o completando la ficha.',
      'Marcás qué te importa más y te muestra cuál conviene, cuánto necesitás para entrar, cuánto vas a pagar con los ajustes y qué negociar. Las compara punto por punto y dibuja la superficie de cada una a la misma escala.',
      'Para las visitas llevás la lista en el celular, sacás fotos y anotás lo que ves. Se puede instalar, tiene modo oscuro, guarda todo solo en el dispositivo y es gratis, sin registrarse.',
    ],
    tiene: ['Hasta cuatro opciones, de alquiler o compra', 'Carga desde el texto del aviso o una captura', 'Ganador, plata para entrar y qué negociar', 'Lista para las visitas, con fotos'],
    tec: ['HTML', 'CSS', 'JavaScript'],
    estado: 'Andando en línea',
    host: 'ambientes-arg.netlify.app',
    url: 'https://ambientes-arg.netlify.app/',
    links: [{ texto: 'Abrir Ambientes', url: 'https://ambientes-arg.netlify.app/', principal: true }],
    img: { src: 'ambientes.jpg', w: 960, h: 600 },
    capturas: [
      { src: 'ambientes.jpg', w: 960, h: 600, alt: 'Ambientes mostrando qué opción gana, con un ejemplo de tres alquileres' },
      { src: 'ambientes-inicio.jpg', w: 960, h: 600, alt: 'Inicio de Ambientes' },
      { src: 'ambientes-compara.jpg', w: 960, h: 600, alt: 'Comparación punto por punto y superficies a escala' },
      { src: 'ambientes-visitas.jpg', w: 960, h: 600, alt: 'La lista para las visitas' },
    ],
  },
  {
    slug: 'empires-of-the-jade-dragon',
    nombre: 'Empires of the Jade Dragon',
    anio: 2026,
    tipo: 'Juego para Windows y Android',
    cats: ['juegos'],
    cable: 'juego',
    corto: 'Tower defense en 16 mundos',
    resumen: 'Defendé el Imperio de Jade con torres y armas automáticas en 16 mundos de la mitología china: siete héroes, jefes con tres fases y pixel art.',
    texto: [
      'Un juego que mezcla tower defense con armas automáticas: construís torres para cuidar el palacio y al mismo tiempo peleás en el mapa con tu héroe, en 16 mundos de la mitología china repartidos en tres reinos: la tierra, el inframundo y el Reino Celestial.',
      'Tiene 7 héroes con su habilidad y su historia, 16 armas que evolucionan, 16 jefes con tres fases (al 66 % de vida entran en Furia y al 33 % en Corrupción), enemigos élite, presagios que cambian una oleada, mejoras permanentes, modo infinito y tres dificultades. La historia se cuenta en capítulos mientras jugás, con pixel art y música propia para cada mundo.',
      'Se vende en itch.io para Windows y Android, y tiene una demo gratis para jugar en el navegador, también en el celular.',
    ],
    tiene: ['16 mundos y 16 jefes con tres fases', '7 héroes y 16 armas que evolucionan', 'Historia en capítulos y modo infinito', 'Windows, Android y demo en el navegador'],
    tec: ['Python', 'Pygame', 'Pixel art'],
    estado: 'Publicado en itch.io',
    host: 'titon767.itch.io',
    url: 'https://titon767.itch.io/empires-of-the-jade-dragon',
    links: [
      { texto: 'Ver en itch.io', url: 'https://titon767.itch.io/empires-of-the-jade-dragon', principal: true },
      { texto: 'Jugar la demo', url: 'https://titon767.itch.io/empires-of-the-jade-dragon-demo' },
    ],
    img: { src: 'jade-portada.jpg', w: 630, h: 394 },
    capturas: [
      { src: 'jade-portada.jpg', w: 630, h: 394, alt: 'La portada de Empires of the Jade Dragon.' },
      { src: 'jade-2.jpg', w: 1280, h: 720, alt: 'Pelea contra un jefe mientras las torres cuidan el palacio.' },
      { src: 'jade-3.jpg', w: 1280, h: 720, alt: 'Al subir de nivel se elige una mejora entre tres.' },
      { src: 'jade-4.jpg', w: 1280, h: 720, alt: 'El mapa del Reino Celestial, uno de los tres reinos del juego.' },
      { src: 'jade-5.jpg', w: 1280, h: 720, alt: 'En el Templo de los Ancestros, los Méritos mejoran a los héroes para siempre.' },
      { src: 'jade-1.jpg', w: 1280, h: 720, alt: 'La Biblioteca cuenta la historia de cada héroe, demonio y jefe.' },
    ],
  },
  {
    slug: 'control-de-insercion-de-trama',
    nombre: 'Control de Inserción de Trama',
    anio: 2026,
    tipo: 'Proyecto final de la tecnicatura',
    cats: ['hardware', 'web', 'gestion'],
    cable: 'hard',
    corto: 'Del celular al telar',
    resumen: 'Reemplaza la cinta de papel perforada de un telar industrial por una app: el dibujo se diseña en el celular y el telar lo teje. Lideré al equipo de seis y armé el back end.',
    texto: [
      'Un telar industrial de cuatro bobinas se programaba con una cinta de papel perforada. El sistema la reemplaza: el operario diseña el dibujo en una página web pensada para el celular, un servidor en Node.js con Express lo guarda en PostgreSQL y un ESP32 se lo pasa al telar.',
      'La app tiene editor de patrones, biblioteca de dibujos e ingreso con huella. El proyecto suma un modelo 3D del gabinete hecho con Three.js, documentación técnica, manual de uso y la planificación en un Gantt.',
      'Lideré al equipo de seis y armé el back end.',
    ],
    tiene: ['Editor de patrones y biblioteca', 'API en Node.js con Express y PostgreSQL', 'Firmware del ESP32 conectado al telar', 'Modelo 3D del gabinete en Three.js'],
    tec: ['ESP32', 'Node.js', 'Express', 'PostgreSQL', 'Three.js'],
    estado: 'Terminado',
    host: 'Linktree del proyecto',
    url: 'https://manfredojuanignacio08-prog.github.io/Linktree_CIT/',
    links: [
      { texto: 'Ver todos los enlaces', url: 'https://manfredojuanignacio08-prog.github.io/Linktree_CIT/', principal: true },
      { texto: 'Código en GitHub', url: 'https://github.com/manfredojuanignacio08-prog/control_insercion_trama', github: true },
    ],
    img: { src: 'cit-landing.jpg', w: 1200, h: 750 },
    capturas: [
      { src: 'cit-landing.jpg', w: 1200, h: 750, alt: 'La página del proyecto Control de Inserción de Trama' },
      { src: 'cit-modelo-3d.jpg', w: 1200, h: 749, alt: 'El modelo 3D del gabinete' },
    ],
  },
  {
    slug: 'ecosmart',
    nombre: 'EcoSmart',
    anio: 2025,
    tipo: 'Proyecto escolar',
    cats: ['hardware'],
    cable: 'hard',
    corto: 'Tacho que separa residuos',
    resumen: 'Un tacho que reconoce el residuo, lo manda al contenedor correcto (metal, orgánico o resto) y mide cuánto se llenó cada uno, con un tablero web.',
    texto: [
      'Un tacho que reconoce el residuo, lo manda al contenedor correcto (metal, orgánico o resto) y mide cuánto se llenó cada uno. Cuando uno se acerca al límite, avisa con luz y sonido.',
      'Un ESP32 mueve el clasificador con un motor paso a paso y servos, pesa con una celda de carga y prende tiras de LED. Manda los datos por WiFi a una API en Python con Flask y base SQLite, y un tablero web instalable muestra el llenado, el peso y el historial.',
    ],
    tiene: ['Clasifica en metal, orgánico o resto', 'Mide llenado y peso de cada tacho', 'Avisos con luz y sonido', 'Tablero web con historial'],
    tec: ['ESP32', 'Arduino', 'Python', 'Flask', 'SQLite'],
    estado: 'Terminado',
    host: 'Código en GitHub',
    url: 'https://github.com/manfredojuanignacio08-prog/Proyecto-Final-Reciclaje-y-Recoleccion-Inteligente',
    links: [{ texto: 'Ver el código', url: 'https://github.com/manfredojuanignacio08-prog/Proyecto-Final-Reciclaje-y-Recoleccion-Inteligente', principal: true, github: true }],
    img: { src: 'ecosmart.jpg', w: 960, h: 600 },
    capturas: [{ src: 'ecosmart.jpg', w: 960, h: 600, alt: 'La presentación de EcoSmart' }],
  },
  {
    slug: 'quantum',
    nombre: 'Quantum',
    anio: 2025,
    tipo: 'Chatbot',
    cats: ['ia'],
    cable: 'ia',
    corto: 'Chat con modelos abiertos',
    resumen: 'Un chat en Python que conversa con modelos de lenguaje abiertos, como GPT-OSS, a través de la API de Groq. El modelo se elige desde la barra lateral.',
    texto: [
      'Un chat en Python hecho con Streamlit que conversa con modelos de lenguaje abiertos a través de la API de Groq. El modelo se elige desde la barra lateral y la respuesta aparece mientras se escribe.',
      'La conversación queda guardada mientras dura la sesión.',
    ],
    tiene: ['Elegir el modelo desde la barra lateral', 'Respuestas que llegan mientras se escriben', 'Historial de la conversación'],
    tec: ['Python', 'Streamlit', 'Groq'],
    estado: 'Andando en línea',
    host: 'quantumchat.streamlit.app',
    url: 'https://quantumchat.streamlit.app/',
    links: [
      { texto: 'Abrir Quantum', url: 'https://quantumchat.streamlit.app/', principal: true },
      { texto: 'Ver el código', url: 'https://github.com/manfredojuanignacio08-prog/Chatbot', github: true },
    ],
    img: null,
    // fragmento real de main.py, para mostrar en lugar de una captura
    codigo: ['MODELOS = [', '  "openai/gpt-oss-20b",', '  "openai/gpt-oss-120b",', ']', '', 'st.sidebar.selectbox("Elegí el modelo",', '                     options=MODELOS)'],
    capturas: [],
  },
  {
    slug: 'del-problema-real-al-proyecto',
    nombre: 'Del problema real al proyecto',
    anio: 2026,
    tipo: 'Análisis de proyectos',
    cats: ['gestion'],
    cable: 'gestion',
    corto: 'Dos entrevistas, dos proyectos',
    resumen: 'Dos entrevistas a usuarios reales llevadas a proyecto: del síntoma a la causa raíz, los requerimientos, la arquitectura y los objetivos medibles.',
    texto: [
      'Dos entrevistas a usuarios reales, un taller de chapa y pintura y una fábrica textil, llevadas a proyecto con la misma metodología: del síntoma a la causa raíz, los requerimientos funcionales y no funcionales, la arquitectura y los objetivos medibles (OKR).',
      'Quedaron 16 requerimientos funcionales relevados y 8 OKR definidos, con una presentación de 24 diapositivas que junta los dos casos.',
    ],
    tiene: ['Relevamiento con entrevistas', 'Causa raíz y requerimientos', 'Arquitectura propuesta', 'Objetivos medibles (OKR)'],
    tec: ['Relevamiento', 'Requerimientos', 'OKR'],
    estado: 'Publicado',
    host: 'Página del análisis',
    url: 'https://manfredojuanignacio08-prog.github.io/entrevista2/',
    links: [{ texto: 'Abrir la página', url: 'https://manfredojuanignacio08-prog.github.io/entrevista2/', principal: true }],
    img: { src: 'evaluacion.jpg', w: 960, h: 600 },
    capturas: [{ src: 'evaluacion.jpg', w: 960, h: 600, alt: 'La página del análisis' }],
  },
];

export const cursos = [
  { img: 'ciber', w: 640, h: 434, tema: 'seg', temaNombre: 'Ciberseguridad', titulo: 'Introducción a Ciberseguridad', quien: 'Cisco Networking Academy', cuando: 'Marzo de 2026', anio: 2026 },
  { img: 'datos', w: 640, h: 400, tema: 'datos', temaNombre: 'Datos', titulo: 'Introducción a la Ciencia de Datos', quien: 'Santander Open Academy, con IE University', cuando: 'Marzo de 2026', horas: 6, anio: 2026 },
  { img: 'seguridad', w: 640, h: 400, tema: 'seg', temaNombre: 'Ciberseguridad', titulo: 'Seguridad digital para tu día a día', quien: 'Santander Open Academy', cuando: 'Marzo de 2026', horas: 8, anio: 2026 },
  { img: 'ia', w: 640, h: 471, tema: 'datos', temaNombre: 'Inteligencia artificial', titulo: 'Inteligencia Artificial con Python', quien: 'Talento Tech, Ministerio de Educación de la Ciudad de Buenos Aires', cuando: 'Noviembre de 2025', horas: 40, anio: 2025 },
  { img: 'agiles', w: 640, h: 498, tema: 'gestion', temaNombre: 'Gestión', titulo: 'Gestión de Proyectos con Metodologías Ágiles y Enfoques Lean', quien: 'Fundación Telefónica Movistar', cuando: 'Abril de 2025', horas: 40, anio: 2025 },
  { img: 'kotlin', w: 640, h: 471, tema: 'prog', temaNombre: 'Programación', titulo: 'Desarrollo de Aplicaciones Móviles con Kotlin', quien: 'Aprendé Programando, Ciudad de Buenos Aires', cuando: 'Julio de 2024', anio: 2024 },
  { img: 'redes', w: 640, h: 434, tema: 'redes', temaNombre: 'Redes', titulo: 'Networking Basics', quien: 'Cisco Networking Academy', cuando: 'Abril de 2024', anio: 2024 },
  { img: 'ja', w: 640, h: 419, tema: 'prog', temaNombre: 'Programación', titulo: 'Yo puedo programar', quien: 'Junior Achievement Argentina y Microsoft', cuando: 'Mayo de 2023', horas: 16, anio: 2023 },
];

// tipo: estudio | trabajo | proyecto | curso | proximo
export const recorrido = [
  { anio: 2020, resumen: 'Empiezo la técnica', items: [
    { tipo: 'estudio', html: 'Empiezo la <b>Tecnicatura en Informática Personal y Profesional</b> en el Instituto Leonardo Murialdo, Villa Bosch.' },
  ] },
  { tramo: '2021 y 2022: segundo y tercer año de la técnica.' },
  { anio: 2023, resumen: 'Primer curso de programación', items: [
    { tipo: 'curso', html: '<b>Yo puedo programar</b>, de Junior Achievement Argentina y Microsoft, 16 horas.' },
  ] },
  { anio: 2024, resumen: 'Redes y apps móviles', items: [
    { tipo: 'curso', html: '<b>Networking Basics</b> (Cisco Networking Academy) y <b>Desarrollo de Aplicaciones Móviles con Kotlin</b> (Aprendé Programando).' },
  ] },
  { anio: 2025, resumen: 'Pasantía, EcoSmart y Quantum', items: [
    { tipo: 'trabajo', html: '<b>Pasantía de técnico informático</b> en el Instituto Leonardo Murialdo, de marzo a diciembre: mantenimiento, diagnóstico, reparación, clonación y armado de PCs; instalación y puesta a punto de Windows, Office y DeepFreeze; soporte a docentes y alumnos y configuración de redes.' },
    { tipo: 'proyecto', slugs: ['ecosmart', 'quantum'], html: '<b>EcoSmart</b>, un tacho de reciclaje inteligente con ESP32, y <b>Quantum</b>, un chatbot en Python.' },
    { tipo: 'curso', html: '<b>Inteligencia Artificial con Python</b> (Talento Tech, 40 horas) y <b>Gestión de Proyectos con Metodologías Ágiles y Enfoques Lean</b> (Fundación Telefónica Movistar, 40 horas).' },
  ] },
  { anio: 2026, resumen: 'Seis proyectos y Hacking Ético', items: [
    { tipo: 'estudio', html: '<b>Experto Universitario en Hacking Ético</b> en la UTN-BA, de marzo a noviembre, y último año de la tecnicatura.' },
    { tipo: 'proyecto', slugs: ['control-de-insercion-de-trama'], html: '<b>Control de Inserción de Trama</b>, el proyecto final: líder del equipo de seis y back end.' },
    { tipo: 'proyecto', slugs: ['a-punto', 'saldado', 'ambientes'], html: '<b>A Punto</b>, <b>Saldado</b> y <b>Ambientes</b>, tres apps web para todos los días.' },
    { tipo: 'proyecto', slugs: ['empires-of-the-jade-dragon', 'del-problema-real-al-proyecto'], html: '<b>Empires of the Jade Dragon</b>, un juego publicado en itch.io, y <b>Del problema real al proyecto</b>, un análisis a partir de dos entrevistas.' },
    { tipo: 'curso', html: '<b>Introducción a Ciberseguridad</b> (Cisco), <b>Introducción a la Ciencia de Datos</b> y <b>Seguridad digital para tu día a día</b> (Santander Open Academy).' },
  ] },
  { anio: 2027, proximo: true, resumen: 'Universidad', items: [
    { tipo: 'proximo', html: '<b>Ingreso a la Universidad Tecnológica Nacional</b>, Facultad Regional Buenos Aires.' },
  ] },
];

export const saberes = [
  { titulo: 'Hardware', texto: 'Armado, diagnóstico y reparación de PCs. ESP32 y Arduino, firmware y sensores.' },
  { titulo: 'Software', texto: 'HTML, CSS, JavaScript y Python. Back end con Node.js y Express, bases de datos PostgreSQL.' },
  { titulo: 'Redes y seguridad', texto: 'Redes con Cisco Packet Tracer, Windows y su puesta a punto. Hacking ético en la UTN.' },
  { titulo: 'Equipo', texto: 'Liderar un proyecto con Scrum y Kanban y planificarlo en un Gantt. Explicar con paciencia: di clases particulares de matemática.' },
];

export const idiomas = 'Español nativo e inglés B1.';

// totales que se muestran en Inicio (se calculan, no se escriben a mano)
export const totales = {
  anios: 2026 - 2020,
  proyectos: proyectos.length,
  cursos: cursos.length,
  mesesPasantia: pasantia.meses,
};

// lo que se juntó hasta cada año (para el recorrido)
export function acumulado(anio) {
  return {
    proyectos: proyectos.filter((p) => p.anio <= anio).length,
    cursos: cursos.filter((c) => c.anio <= anio).length,
    meses: anio >= 2025 ? pasantia.meses : 0,
  };
}
