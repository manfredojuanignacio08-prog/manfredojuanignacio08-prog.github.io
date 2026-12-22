// Contenido de los mapas. Cada rama es [título, [[idea, detalle, 1 si es nueva], …]].
// Con codigo hay también mapa del código (codigo/datos/<id>.js). largo es el nombre completo, si el de la pestaña va acortado.
window.MAPAS = {
  'a-punto': {
    nombre: 'A Punto', sitio: 'https://a-punto-cocina.netlify.app', version: 'versión 25',
    que: 'Cocina de casa: timers, recetario argentino y recetas con lo que hay en la heladera.',
    codigo: 'Cómo está armado el código: una página dividida en partes y una función que habla con la inteligencia artificial.',
    ramas: [
      ['Timers', [
        ['Perilla que gira', 'El tiempo se pone girando la perilla con el dedo, el mouse o las flechas del teclado.', 1],
        ['Varios a la vez', 'Cada timer lleva su nombre y su propia melodía, para saber cuál sonó.'],
        ['Alarma a pantalla completa', 'Se ve y se escucha desde la otra punta de la cocina.'],
        ['Tiempos de siempre', 'Fideos, arroz, huevo duro y otros, con un toque.']
      ]],
      ['Recetario', [
        ['52 recetas argentinas', 'Con foto, porciones que se ajustan y un filtro de recetas económicas.'],
        ['Fotos según el momento', 'De mañana sugiere desayunos y de noche, cenas. También se acuerda del 29, de las fechas patrias y de las fiestas.', 1],
        ['¿Qué cocino hoy?', 'Sortea una receta salada o dulce, con filtros de tiempo, costo y utensilios.', 1],
        ['La foto se agranda al abrir', 'La imagen de la lista pasa a ser la de la receta, sin saltos.', 1],
        ['Una página por receta', 'Así cada plato puede aparecer solo en los buscadores.']
      ]],
      ['Cocinar', [
        ['Paso a paso', 'Un paso por pantalla, con letra grande y su timer. La tarjeta sigue al dedo al pasar de uno a otro.', 1],
        ['Lectura en voz alta', 'Lee cada paso mientras tenés las manos ocupadas.'],
        ['Manos libres', 'Se avanza hablando, sin tocar la pantalla.'],
        ['Conversor de medidas', 'Tazas, cucharadas, gramos y temperatura del horno.']
      ]],
      ['Crear', [
        ['Con lo que tengo', 'Cargás los ingredientes y marcás los que van sí o sí.'],
        ['Tres ideas para elegir', 'De la que elijas se arma la receta completa, con medidas y tiempos.'],
        ['Cualquier plato', 'Si buscás una comida que no está en el recetario, la página arma la receta.'],
        ['A tu medida', 'Vegetariana, sin TACC o sin lactosa, y según el tiempo que haya.']
      ]],
      ['Mi cocina', [
        ['Semana que se arma sola', 'Completa los días que quedaron vacíos en el menú.', 1],
        ['Compartir la semana', 'El menú sale listo para mandar.', 1],
        ['Lista de compras', 'Se llena desde las recetas.'],
        ['Recetas propias', 'Se guardan en el dispositivo, junto con tus utensilios.']
      ]],
      ['Por dentro', [
        ['Una sola página', 'HTML, CSS y JavaScript, sin frameworks ni dependencias.'],
        ['Sin conexión', 'Los timers y el recetario andan sin internet, y se instala como app.'],
        ['Botón Atrás del teléfono', 'Cierra lo que está abierto en vez de salir de la página.', 1],
        ['Tres tamaños de letra', 'Con modo claro y oscuro, y todo manejable desde el teclado.'],
        ['Seguridad', 'Solo corren los guiones propios, y la función de recetas rechaza pedidos de otros sitios.', 1]
      ]]
    ]
  },
  'saldado': {
    nombre: 'Saldado', sitio: 'https://saldado-arg.netlify.app', version: 'versión 18',
    que: 'Dividir la cuenta del bar, el asado o el cumpleaños, y saber quién le paga a quién.',
    codigo: 'Cómo está armado el código: una página sin servidor, con el cálculo aparte y una red neuronal que lee el ticket.',
    ramas: [
      ['Cargar la cuenta', [
        ['Partes iguales', 'El total, cuántos son y listo.'],
        ['Por consumo', 'Cada uno paga lo que pidió. Lo compartido se reparte entre quienes lo compartieron.'],
        ['Leer el ticket', 'Saca los consumos de una foto o del pedido pegado. La foto no sale del dispositivo.', 1],
        ['Los de siempre', 'Recuerda a tu grupo para no escribir los nombres otra vez.', 1]
      ]],
      ['Ajustar', [
        ['Propina y cubierto', 'En porcentaje o en pesos.'],
        ['Descuentos', 'En porcentaje o en pesos, como la promo del banco.'],
        ['Invitados', 'El cumpleañero no paga: su parte la ponen los demás.'],
        ['Redondeo', 'A $100 o a $1.000, para no andar con monedas.']
      ]],
      ['Resultado', [
        ['Quién le paga a quién', 'Arma las transferencias entre los que deben y los que pusieron de más.'],
        ['El detalle de cada uno', 'Qué consumió, cuánto puso y por qué le toca ese monto.'],
        ['Ticket que se imprime', 'El resultado sale como de una impresora de bar, con su sonido.', 1],
        ['Números que giran', 'Los montos cambian dígito por dígito.', 1]
      ]],
      ['Cobrar', [
        ['Marcar como pagada', 'Cada transferencia se tilda, con una barra que muestra cuánto falta.', 1],
        ['Sello de saldado', 'Aparece cuando se marca la última.', 1],
        ['Copiar recordatorio', 'Un mensaje amable para quien todavía debe.', 1],
        ['Copiar alias y monto', 'Por separado, para pegarlos en cualquier billetera.']
      ]],
      ['Compartir', [
        ['Un link con la cuenta adentro', 'La cuenta viaja comprimida en el propio link. Nadie más la guarda.', 1],
        ['Código QR', 'Para que la mesa lo escanee en el momento.', 1],
        ['¿Quién sos?', 'Quien abre el link elige su nombre y ve lo suyo.', 1],
        ['Mensaje para WhatsApp', 'El resumen listo para el grupo.']
      ]],
      ['Por dentro', [
        ['Sin servidor ni registro', 'Las cuentas quedan solo en el navegador de cada persona.'],
        ['Historial', 'Las cuentas anteriores, con las que ya están saldadas a la vista.'],
        ['Sin conexión', 'Funciona sin internet y se instala como app.'],
        ['Seguridad', 'Fuentes propias, y solo corren los guiones de la página.', 1]
      ]]
    ]
  },
  'ambientes': {
    nombre: 'Ambientes', sitio: 'https://ambientes-arg.netlify.app', version: 'versión 4',
    que: 'Comparar hasta cuatro departamentos o casas antes de alquilar o comprar.',
    codigo: 'Cómo está armado el código: un motor que puntúa, un mapa propio y una red neuronal que lee los avisos.',
    ramas: [
      ['Cargar opciones', [
        ['Pegar el aviso', 'Lee el texto de la publicación y completa la ficha.'],
        ['Leer una captura', 'Lo mismo, desde una imagen y sin que salga del dispositivo.'],
        ['Fotos', 'Quedan guardadas solo en tu teléfono o computadora.'],
        ['Ficha con avance', 'Muestra qué dato falta y lleva directo a cargarlo.']
      ]],
      ['Decidir', [
        ['Prioridades de 0 a 5', 'Precio, espacio, ubicación, seguridad, luz, estado y más.'],
        ['Puntaje en vivo', 'De 0 a 10, y cambia mientras movés las prioridades.'],
        ['Lo que no negociás', 'La opción que no cumple queda al final.'],
        ['Mano a mano', 'Dos opciones frente a frente, con planos a escala.']
      ]],
      ['La plata', [
        ['Tope con expensas', 'Suma todo lo mensual y avisa cuál se pasa.'],
        ['Si te alcanza', 'Qué parte de tus ingresos se lleva cada una.'],
        ['Cuánto para entrar', 'Depósito, comisión, garantía y mudanza, o los gastos de escritura.'],
        ['Mes a mes', 'Los ajustes del contrato o una cuota aproximada de crédito.'],
        ['Qué negociar', 'Puntos concretos según lo que encontraste.']
      ]],
      ['Mapa', [
        ['Cada opción en su lugar', 'Se ubica por la dirección, sin claves ni registro.', 1],
        ['A diez minutos a pie', 'Subte, colectivos, supermercado, escuela, plaza y hospital.', 1],
        ['Distancia a tus lugares', 'El trabajo, la facultad o la casa de tu familia.', 1],
        ['Edificios y sombras', 'La cuadra en 3D, con la sombra a cada hora del día.', 1],
        ['Sol por la ventana', 'A qué hora da el sol directo en invierno y en verano.', 1]
      ]],
      ['Visitar', [
        ['Seguimiento', 'Por ver, consultada, visitada, reservada o descartada.'],
        ['Mensaje por WhatsApp', 'Con las preguntas que quedaron pendientes.'],
        ['Lista para la visita', 'Presión del agua, humedad, ruido, gas y electricidad.'],
        ['Links a Google Maps', 'Para ver la cuadra y cómo llegar.', 1]
      ]],
      ['Por dentro', [
        ['Pasar la planilla', 'Se manda por link, sin fotos ni datos de contacto.', 1],
        ['Imprimir o guardar en PDF', 'El resultado o la lista de la visita.'],
        ['Copia de seguridad', 'Para llevar datos y fotos a otro dispositivo.'],
        ['Sin servidor', 'Todo queda en tu navegador, y anda sin conexión.'],
        ['Seguridad', 'Solo corren los guiones propios, y el mapa usa dos servicios gratuitos y nada más.', 1]
      ]]
    ]
  },
  'quantum': {
    nombre: 'Quantum', sitio: 'https://quantum.probalo.workers.dev', version: 'versión 2',
    que: 'Un chat que elige una IA gratis para cada mensaje y te dice por qué. Sin cuenta: los chats quedan en tu navegador.',
    codigo: 'Cómo está armado el código: el navegador guarda los chats y un servidor de Cloudflare elige la IA y cuida los topes.',
    ramas: [
      ['Elegir la IA', [
        ['Modo Auto', 'Mira si el mensaje es código, algo para pensar o charla, y elige la IA para eso.'],
        ['El por qué, a la vista', 'Cada respuesta dice qué IA contestó y por qué la eligió.'],
        ['Siete IAs gratis', 'También se puede elegir una a mano.'],
        ['Tus propias claves', 'Si tenés una clave de otra empresa, sumás sus modelos.']
      ]],
      ['Conversar', [
        ['Respuesta en vivo', 'El texto aparece mientras la IA escribe, y se puede detener.'],
        ['Comparar', 'La misma pregunta a varias IAs, lado a lado.'],
        ['Editar sin perder', 'Al cambiar un mensaje quedan guardadas las dos versiones.'],
        ['Artefactos', 'El código largo se abre en un panel para copiarlo o descargarlo.']
      ]],
      ['Plugins', [
        ['17 incluidos', 'Para estudiar, programar, diseñar y escribir.'],
        ['Desde GitHub', 'Pegás el link de un repositorio y elegís cuáles instalar.'],
        ['Los tuyos', 'Escribís las instrucciones y quedan guardadas.']
      ]],
      ['Ordenar', [
        ['Proyectos', 'Juntan chats y les dan instrucciones en común.'],
        ['Buscar todo', 'Con Ctrl+K se encuentran chats, proyectos y acciones.'],
        ['Copia de seguridad', 'Los chats se exportan y se importan en otro dispositivo.'],
        ['Dos pestañas a la vez', 'Si el mismo chat cambia en las dos, no se pierde nada.']
      ]],
      ['Cuidar', [
        ['Privacidad', 'Los chats no se guardan en el servidor.'],
        ['Cupo diario', '40 mensajes por persona, para que alcance para todas.'],
        ['Respaldo', 'Si una IA falla o está llena, contesta la siguiente.'],
        ['Mayores de 18', 'Se confirma la edad y se aceptan los términos al entrar.']
      ]],
      ['La pantalla', [
        ['El átomo', 'Un dibujo en 3D con un electrón por cada IA.'],
        ['Luz que acompaña', 'La columna toma el color de la IA que responde.'],
        ['Tres vistas', 'Normal, Detallada y Enfoque.'],
        ['Claro y oscuro', 'Sigue al dispositivo o se elige a mano.']
      ]]
    ]
  },
  'trama': {
    nombre: 'Control de Trama', largo: 'Control de Inserción de Trama', sitio: 'https://manfredojuanignacio08-prog.github.io/Linktree_CIT/', boton: 'Ver el proyecto',
    que: 'Reemplaza la cinta de papel perforada de un telar industrial: el dibujo se diseña en el celular.',
    codigo: 'Cómo está armado el código: la app del operario, el servidor con su base y el programa de la placa del telar.',
    ramas: [
      ['Diseñar', [
        ['Editor de cuadrícula', 'Se toca cada celda para armar el dibujo, desde el celular.'],
        ['Repeticiones', 'Una fila se puede repetir sin dibujarla otra vez.'],
        ['Intercalados', 'Para alternar bobinas pasada por pasada.'],
        ['Simulador de color', 'Muestra la tela con los colores de los hilos.']
      ]],
      ['Tejer', [
        ['Marcha, pausa y retroceso', 'Los mismos tres botones del telar, desde la pantalla.'],
        ['Seguimiento de la fila', 'Se ve por dónde va el tejido.'],
        ['Edición bloqueada', 'Mientras el telar teje, el dibujo no se puede cambiar.'],
        ['Solo mirar', 'El control desde la página se puede apagar.']
      ]],
      ['Guardar', [
        ['Biblioteca', 'Todos los dibujos, con búsqueda y filtros.'],
        ['Ficha en PDF', 'El dibujo con sus colores, el hilado y la producción.'],
        ['Estadísticas', 'Cuánto se tejió de cada dibujo.']
      ]],
      ['Entrar', [
        ['Con la huella', 'El lector del celular reemplaza a la contraseña.'],
        ['Por invitación', 'Una persona del taller habilita a la siguiente.'],
        ['Vista del cliente', 'Con una clave ve el avance de su tejido, sin tocar nada.']
      ]],
      ['La placa', [
        ['Un ESP32 en el telar', 'Pregunta al servidor qué hacer y se lo pasa a la máquina.'],
        ['Los botones siguen andando', 'Los relés van en paralelo, así el telar se usa a mano como siempre.'],
        ['Sensor de pasada', 'El programa ya cuenta las pasadas con un sensor inductivo.']
      ]],
      ['El proyecto', [
        ['Modelo 3D', 'El gabinete con sus plaquetas, para girarlo en el navegador.'],
        ['Documentación', 'Diagramas, manual de uso y guía de instalación.'],
        ['Pruebas', 'La lógica de la placa se comprueba también sin la placa.']
      ]]
    ]
  },
  'ecosmart': {
    nombre: 'EcoSmart', sitio: 'https://github.com/manfredojuanignacio08-prog/Proyecto-Final-Reciclaje-y-Recoleccion-Inteligente', boton: 'Ver el repositorio',
    que: 'Un tacho que reconoce el residuo, pone debajo el contenedor que corresponde y mide cuánto se llenó.',
    codigo: 'El sistema completo: qué va conectado a cada pin, el programa de la placa, la API en Python, la base de datos y el tablero web.',
    ramas: [
      ['Reconocer', [
        ['Hay algo', 'Un sensor infrarrojo ve que alguien tiró un residuo y arranca todo.'],
        ['Metal', 'Un sensor inductivo lo confirma si lo ve más de 200 milésimas de segundo.'],
        ['Orgánico', 'La humedad cambia 3 puntos o la temperatura 1 °C dentro de la cámara.'],
        ['Resto', 'Todo lo que no es ni metal ni orgánico.']
      ]],
      ['Clasificar', [
        ['La base se corre', 'Un motor de impresora mueve los tres tachos y deja el correcto debajo.'],
        ['Compuerta', 'Un servo la abre un cuarto de segundo y el residuo cae.'],
        ['Punto cero', 'Al encender busca un tope para saber dónde quedó la base.']
      ]],
      ['Medir', [
        ['Tres balanzas', 'Cada tacho tiene su celda de carga.'],
        ['Antes y después', 'Pesa dos veces y resta: así sabe cuánto entró.'],
        ['Llenado', 'Calcula el porcentaje sobre 1 kilo por tacho.']
      ]],
      ['Avisar', [
        ['Luces', 'Ocho LED cambian de color en cada paso.'],
        ['Sonido', 'Suena si un tacho pasa la mitad de su capacidad.']
      ]],
      ['Tablero web', [
        ['Tachos en vivo', 'El nivel sube apenas cae un residuo.'],
        ['Últimos depósitos', 'Una tabla con la fecha, el material y los gramos.'],
        ['Historial', 'Un gráfico con los gramos de cada día.'],
        ['Se instala', 'Se agrega al celular como una app.']
      ]],
      ['Conectar', [
        ['Por WiFi', 'La placa manda cada depósito a una API en Python.'],
        ['Si falla, reintenta', 'Prueba tres veces. Si no hay caso, lo guarda y lo manda después.'],
        ['Ajustes a distancia', 'Cada 5 segundos relee velocidad, posiciones y límites, sin reiniciar.'],
        ['Sin computadora', 'Otra versión del programa entrega la página desde la misma placa.']
      ]]
    ]
  },
  'jade': {
    nombre: 'Jade Dragon', largo: 'Empires of the Jade Dragon', sitio: 'https://titon767.itch.io/empires-of-the-jade-dragon', boton: 'Ver el juego',
    que: 'Un juego para Windows y Android que mezcla torres y armas automáticas en 16 mundos de la mitología china.',
    codigo: 'Cómo está armado el código: la partida, los menús y las herramientas que dibujan y componen. Como el juego está a la venta, se ven las piezas pero no el código.',
    ramas: [
      ['Defender', [
        ['Torres', 'Se construyen para cuidar el palacio.'],
        ['Tu héroe pelea', 'Se mueve por el mapa y sus armas disparan solas.'],
        ['Oleadas', 'Los presagios cambian las reglas de una oleada.']
      ]],
      ['Los mundos', [
        ['16 mundos', 'Repartidos en tres reinos: la tierra, el inframundo y el Reino Celestial.'],
        ['Pixel art', 'Cada mundo tiene su dibujo y su música.'],
        ['Historia', 'Se cuenta en capítulos mientras jugás.']
      ]],
      ['Héroes y armas', [
        ['7 héroes', 'Cada uno con su habilidad y su historia.'],
        ['16 armas', 'Todas pueden evolucionar.'],
        ['Mejoras permanentes', 'Lo que ganás sirve para la próxima partida.']
      ]],
      ['Los jefes', [
        ['16 jefes', 'Hay que aprender cómo atacan.'],
        ['Tres fases', 'Al 66 % de vida entran en Furia y al 33 % en Corrupción.'],
        ['Enemigos élite', 'Más fuertes que el resto de la oleada.']
      ]],
      ['Formas de jugar', [
        ['Tres dificultades', 'Para empezar tranquilo o buscar el desafío.'],
        ['Modo infinito', 'Hasta donde aguantes.'],
        ['Demo gratis', 'Se juega en el navegador, también en el celular.']
      ]],
      ['Por dentro', [
        ['Python y Pygame', 'El juego entero está hecho con esas dos herramientas.'],
        ['Windows y Android', 'El mismo juego en los dos.'],
        ['A la venta', 'Está publicado en itch.io. Por eso el mapa del código muestra las piezas, pero no el código.']
      ]]
    ]
  },
  'problema': {
    nombre: 'Problema y proyecto', largo: 'Del problema real al proyecto', sitio: 'https://manfredojuanignacio08-prog.github.io/entrevista2/', boton: 'Ver el proyecto',
    que: 'Dos entrevistas a usuarios reales llevadas a proyecto con la misma metodología.',
    ramas: [
      ['Escuchar', [
        ['Dos casos', 'Un taller de chapa y pintura y una fábrica textil.'],
        ['Entrevistas', 'Preguntas por bloques: la persona, su trabajo, sus herramientas y su lugar.'],
        ['En el lugar', 'Se habló con cada persona antes de pensar en una solución.']
      ]],
      ['Entender', [
        ['El síntoma', 'Lo que la persona siente y cuenta con sus palabras.'],
        ['La causa raíz', 'Lo que de verdad provoca el problema.'],
        ['No confundirlos', 'Resolver el síntoma deja el problema donde estaba.']
      ]],
      ['Definir', [
        ['16 requerimientos', 'Lo que el sistema tiene que hacer.'],
        ['Los no funcionales', 'Qué tan rápido, seguro y fácil de usar tiene que ser.']
      ]],
      ['Diseñar', [
        ['Un caso de software', 'Gestión y mensajes para el taller.'],
        ['Un caso con placa y sensores', 'Control del telar para la fábrica.'],
        ['Arquitectura', 'Las piezas de cada solución y cómo se conectan.']
      ]],
      ['Medir', [
        ['8 objetivos', 'Cada uno con resultados que se pueden comprobar.'],
        ['Resultados clave', 'Los números que dicen si el proyecto cumplió.']
      ]],
      ['Contarlo', [
        ['24 diapositivas', 'Una presentación que junta los dos casos.'],
        ['Una página', 'Con todo el recorrido, de la entrevista a los objetivos.'],
        ['Cada caso, aparte', 'También hay una presentación para cada uno.']
      ]]
    ]
  }
};
