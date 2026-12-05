// Píldoras técnicas: clases cortas de Inforce Consulting (José Huila) sobre
// anuncios, creativos y escala. Son públicas en aprende.josehuila.com; aquí se
// ordenan en el mismo orden que ese sitio y se reproducen dentro del portal.
//
// Van aparte de los módulos porque no se estudian en secuencia: se abren
// cuando el trabajo lo pide (antes de grabar un creativo, cuando el CPA se
// dispara, antes de escalar). Por eso cada una dice para qué momento sirve.
//
// Las dos de testimonios (Cristian y Steven) no se incluyen: están ocultas en
// el sitio de origen.

export const FUENTE_PILDORAS = {
  nombre: 'Inforce Consulting · José Huila',
  url: 'https://aprende.josehuila.com/',
};

export interface Pildora {
  num: string;
  titulo: string;
  /** Una línea: qué se lleva quien la ve. Opcional en los videos de YouTube. */
  resumen?: string;
  aprenderas?: string[];
  /** Para qué momento del negocio sirve. */
  cuando: string;
  video: string;
  /** Solo en los videos de YouTube. */
  canal?: string;
  duracion?: string;
}

export interface ModuloPildoras {
  id: string;
  numero: string;
  titulo: string;
  nota: string;
  /** De quién es el material, si no es el de la fuente principal. */
  fuente?: string;
  pildoras: Pildora[];
}

export const MODULOS_PILDORAS: ModuloPildoras[] = [
  {
    id: 'estrategia',
    numero: '01',
    titulo: 'Estrategia esencial',
    nota: 'Cómo piensa una operación que escala: narrativa, funnel, creativos y equipo.',
    pildoras: [
      {
        num: '18',
        titulo: 'Todo es una narrativa: por qué la gente te compra por tu contenido y no por tu estructura de campañas',
        resumen: 'Cada compra es una cadena de creencias. El contenido las construye; la configuración de campañas no.',
        aprenderas: [
          'Por qué cada compra es una cadena de creencias',
          'Cómo una serie de formatos (animado con IA, UGC, doctor, testimonial y oferta) convence a más parte del mercado',
          'Cómo la página web, el orgánico y la marca suman o restan a la decisión de compra',
        ],
        cuando: 'Antes de planear tu primer lote de creativos.',
        video: 'https://www.loom.com/share/4fea77d8b3ec43688a8a09c7d680096f',
      },
      {
        num: '10',
        titulo: 'Cómo hacer un despliegue creativo: la estrategia para cubrir todo el funnel con diversidad creativa',
        resumen: 'Repetir el mismo formato te limita a un segmento pequeño. La diversidad por etapa multiplica el alcance.',
        aprenderas: [
          'Por qué la falta de diversidad creativa es el techo invisible de muchos ecommerce',
          'Cómo armar un banco de creativos validados para TOFU, MOFU y BOFU',
          'Cómo documentar y producir creativos semana a semana con estándar de calidad',
        ],
        cuando: 'Cuando tu primer creativo ya vende y toca construir un sistema.',
        video: 'https://www.loom.com/share/0a083eb64ba1406cb28e6d5d6265a5b6',
      },
      {
        num: '07',
        titulo: 'TOFU, MOFU y BOFU: cómo distribuir tus creativos según la conciencia del mercado',
        resumen: 'No todos los compradores están en la misma etapa: cada uno necesita un mensaje distinto.',
        aprenderas: [
          'Qué es TOFU, MOFU y BOFU y por qué cambia tu enfoque creativo',
          'Cómo escribir mensajes para prospectos fríos, tibios y calientes',
          'Cómo estructurar la cuenta de Meta con este modelo',
        ],
        cuando: 'Al estructurar tus campañas y decidir qué creativo va a quién.',
        video: 'https://www.loom.com/share/a4e36faef1f547e284441aa131177176',
      },
      {
        num: '08',
        titulo: 'Cómo unas buenas redes sociales bajan tu costo por compra y te ayudan a escalar',
        resumen: 'Las redes son un punto de contacto más: suben la confianza, la conversión y el ticket, y bajan devoluciones.',
        aprenderas: [
          'Por qué las redes son un punto de contacto clave y no solo "tener marca"',
          'Cómo la confianza baja tu costo por compra y sube el ticket',
          'El papel de las redes en reducir devoluciones y aumentar la recompra',
        ],
        cuando: 'Cuando el CPA se encarece y el tráfico llega pero desconfía.',
        video: 'https://www.loom.com/share/73506574110d4b3bb1cf37064400bd54',
      },
      {
        num: '16',
        titulo: 'Cómo tener un CPA estable y controlado con diversidad creativa',
        resumen: 'Tu ganancia está en el CPA. Cuatro problemas lo disparan, y la diversidad creativa lo estabiliza.',
        aprenderas: [
          'Los cuatro problemas que disparan e inestabilizan tu CPA',
          'Por qué repetir el mismo concepto fatiga al público y sube el costo por compra',
          'Cómo la diversidad creativa estabiliza el CPA y desbloquea públicos nuevos',
        ],
        cuando: 'Cuando el costo por compra es una montaña rusa.',
        video: 'https://www.loom.com/share/7ef1c3323faa47a881457d336728433b',
      },
      {
        num: '15',
        titulo: 'Cómo un equipo multiplica tu fuerza creativa y tus ventas (y te libera de operar el negocio)',
        resumen: 'Tu fuerza creativa es volumen por calidad. Un equipo especializado la multiplica y te saca de la operación.',
        aprenderas: [
          'Qué es la fuerza creativa y cómo un equipo la multiplica',
          'Por qué multiplicar tu fuerza laboral multiplica tus ventas',
          'Cómo pasar de ser el motor operativo a dirigir el crecimiento',
        ],
        cuando: 'Cuando ya facturas y tu tiempo es el cuello de botella.',
        video: 'https://www.loom.com/share/d7561e40d4454a909e0e4c87086b3c1d',
      },
    ],
  },
  {
    id: 'anuncios',
    numero: '02',
    titulo: 'El sistema de anuncios',
    nota: 'Qué hace que un anuncio venda y cómo producirlos en volumen sin bajar la vara.',
    pildoras: [
      {
        num: '14',
        titulo: 'El estándar de calidad en anuncios: cómo replicar a tu referente igual de bien (o mejor)',
        resumen: 'El volumen sin calidad te hace perder tiempo y plata. Cada anuncio tiene que ser mínimo excelente.',
        aprenderas: [
          'Por qué el volumen sin calidad no sirve',
          'Cómo tomar un referente y replicarlo manteniendo o superando su estándar',
          'El caso Rise vs Fungi: qué es replicar bien en la práctica',
        ],
        cuando: 'Antes de grabar o encargar tus primeros anuncios.',
        video: 'https://www.loom.com/share/73a5de1bdd85471a988af6c0c09bbde5',
      },
      {
        num: '09',
        titulo: 'Cómo hacer videos UGC con IA: el proceso completo para crear anuncios que se sienten reales',
        resumen: 'UGC de alta calidad con herramientas de IA, a una fracción del costo de un creador real.',
        aprenderas: [
          'Las herramientas de IA para producir UGC a escala',
          'Cómo escribir guiones que suenan naturales y convierten',
          'Cómo editar y empaquetar el video para que pase como contenido real',
        ],
        cuando: 'Cuando vas a producir tus videos y no tienes creadores.',
        video: 'https://www.loom.com/share/6e8bbd1416af424fb1309760d83715f3',
      },
      {
        num: '01',
        titulo: 'Tus anuncios no son tan buenos como crees, y eso te está costando plata',
        resumen: 'Hay una diferencia enorme entre anuncios que venden y anuncios que escalan.',
        aprenderas: [
          'Por qué un anuncio que "funciona" puede estar frenando tu crecimiento',
          'La diferencia entre un creativo que convierte y uno que escala',
          'Las señales de que tus anuncios tienen problemas de fondo',
        ],
        cuando: 'Cuando vendes algo, pero no logras subir el presupuesto.',
        video: 'https://www.loom.com/share/33a6a0d030fb4a5a80783103416980e6',
      },
      {
        num: '02',
        titulo: 'Deja de inventar: las empresas que más venden copian lo que ya funciona',
        resumen: 'Las marcas que más escalan no inventan formatos: leen el mercado y adaptan lo que ya probó.',
        aprenderas: [
          'Cómo usar la Biblioteca de anuncios de Meta para estudiar a tu competencia',
          'El modelo de referencia creativa que usan las marcas grandes',
          'Por qué "ser original" es el error más caro en publicidad pagada',
        ],
        cuando: 'Al empezar a investigar qué anuncio hacer.',
        video: 'https://www.loom.com/share/34f1864ad4424d8889610c6f8f73cb20',
      },
      {
        num: '03',
        titulo: 'Un diseño bonito no vende, pero un formato correcto sí',
        resumen: 'Un creativo estéticamente agradable no es lo mismo que uno estructurado para convertir.',
        aprenderas: [
          'Los tres elementos que todo creativo de conversión debe tener',
          'Por qué un diseño bonito puede bajar tu CTR',
          'Cómo auditar un creativo antes de pausarlo o escalarlo',
        ],
        cuando: 'Antes de aprobar un creativo que "se ve bien".',
        video: 'https://www.loom.com/share/1a3f0a9762f647cc814a5087f7cf0444',
      },
      {
        num: '04',
        titulo: 'La psicología de los anuncios feos: el anuncio que más ventas genera en Facebook y TikTok Ads',
        resumen: 'Los creativos que parecen contenido orgánico rompen los estándares de buena publicidad, y son los que más venden.',
        aprenderas: [
          'La psicología detrás de los anuncios que parecen contenido orgánico',
          'Por qué el exceso de producción puede matar tu conversión',
          'Los cuatro tipos de "anuncio feo" que más convierten en Meta y TikTok',
        ],
        cuando: 'Cuando tus anuncios se ven muy producidos y no convierten.',
        video: 'https://www.loom.com/share/d889d49efb994cd89ecade781ae05c1a',
      },
      {
        num: '05',
        titulo: 'Cómo el volumen de anuncios te permite escalar tu ecommerce',
        resumen: 'No escala un anuncio perfecto: escala un sistema de producción constante.',
        aprenderas: [
          'Por qué necesitas de 10 a 20 creativos activos para escalar',
          'Cómo estructurar un ciclo de producción semanal',
          'La regla 80/20 aplicada a creativos: qué probar y qué escalar',
        ],
        cuando: 'Cuando ya tienes un ganador y quieres subir la inversión.',
        video: 'https://www.loom.com/share/135a03cd215d4ae78e5443e3c15f214e',
      },
      {
        num: '06',
        titulo: 'No pierdas plata replicando estrategias de forma incorrecta',
        resumen: 'Lo que funciona para otro ecommerce no funciona igual para ti: importan producto, audiencia y etapa.',
        aprenderas: [
          'Las variables que hacen que una estrategia funcione o falle en tu caso',
          'Cómo analizar un caso de éxito ajeno y extraer lo transferible',
          'El checklist para validar una estrategia antes de invertir en ella',
        ],
        cuando: 'Antes de copiar la estrategia de alguien que viste en YouTube.',
        video: 'https://www.loom.com/share/6d581d13782b429b840a572c756e21e3',
      },
    ],
  },
  {
    id: 'casos',
    numero: '03',
    titulo: 'Casos de estudio',
    nota: 'Dos marcas reales desarmadas por dentro: qué hacen y qué les falta.',
    pildoras: [
      {
        num: '11',
        titulo: 'Caso Lummia: análisis completo del sistema de marketing y el despliegue creativo que la llevó a escalar',
        resumen: 'Cómo se ve una operación creativa que sí escala, de punta a punta.',
        aprenderas: [
          'Cómo estructuran su despliegue creativo',
          'Qué formatos y ángulos usan en cada etapa del funnel',
          'Qué puedes replicar de su sistema en tu propio ecommerce',
        ],
        cuando: 'Después de ver "Despliegue creativo" y "TOFU, MOFU y BOFU".',
        video: 'https://www.youtube.com/watch?v=zkPmLMqYOtI',
      },
      {
        num: '17',
        titulo: 'Caso Rosleben: cómo la marca puede aumentar su facturación con niveles de conciencia y diversidad creativa',
        resumen: 'Un diagnóstico: público en niveles de conciencia bajos y contenido casi todo BOFU.',
        aprenderas: [
          'Cómo diagnosticar el nivel de conciencia del público de una marca',
          'Por qué un buen hook ataca el dolor del cliente y no a la persona del video',
          'Cómo cubrir el funnel con educativos (TOFU), prueba social (MOFU) y demos (BOFU)',
        ],
        cuando: 'Cuando quieras aprender a auditar tu propia marca.',
        video: 'https://www.loom.com/share/3edea4ac77834ee5be069d0a82bf25c9',
      },
    ],
  },
  {
    id: 'jeivi',
    numero: '04',
    titulo: 'Producto ganador y escala · Jeivi_f',
    nota: 'Las quince mejores clases de su canal: cómo busca producto, cómo hace páginas y anuncios con IA y cómo escala.',
    fuente: 'Canal de YouTube Jeivi_f',
    pildoras: [
      {
        num: 'j01',
        titulo: '4 años en dropshipping: así elijo un PRODUCTO GANADOR (clase en vivo)',
        cuando: 'Para ver cómo elige producto alguien con años en esto, en vivo.',
        video: 'https://www.youtube.com/watch?v=GFYK4LmbkIw',
        canal: 'Jeivi_f',
        duracion: '53:31',
      },
      {
        num: 'j02',
        titulo: 'Como encontrar PRODUCTOS GANADORES para dropshipping en el 2027',
        cuando: 'Al empezar tu búsqueda de producto.',
        video: 'https://www.youtube.com/watch?v=kos_nRNXpRU',
        canal: 'Jeivi_f',
        duracion: '29:02',
      },
      {
        num: 'j03',
        titulo: 'Cómo encontrar PRODUCTOS GANADORES para dropshipping COD en 2026 | Paso a paso',
        cuando: 'Si vendes contra entrega: el paso a paso para llegar a tu producto.',
        video: 'https://www.youtube.com/watch?v=yTWqmR46vPE',
        canal: 'Jeivi_f',
        duracion: '21:32',
      },
      {
        num: 'j04',
        titulo: 'como espiar tienda para encontrar PRODUCTOS GANADORES en DROPSHIPPING en el 2027',
        cuando: 'Cuando quieras ver qué productos están moviendo las tiendas de otros.',
        video: 'https://www.youtube.com/watch?v=7GxDxP8PpuQ',
        canal: 'Jeivi_f',
        duracion: '18:49',
      },
      {
        num: 'j05',
        titulo: 'Cómo encontrar productos ganadores ANTES que tu competencia (método 2026)',
        cuando: 'Para llegar a un producto antes de que se sature.',
        video: 'https://www.youtube.com/watch?v=uYAcP56lXdA',
        canal: 'Jeivi_f',
        duracion: '14:43',
      },
      {
        num: 'j06',
        titulo: '3 formas de encontrar productos ganadores gratis en 2026 (sin invertir UN PESO)',
        cuando: 'Mientras aún no quieras pagar herramientas de búsqueda.',
        video: 'https://www.youtube.com/watch?v=PY7sFAKQAOQ',
        canal: 'Jeivi_f',
        duracion: '17:10',
      },
      {
        num: 'j07',
        titulo: 'Como hacer paginas con IA para dropshipping (2027)',
        cuando: 'Al armar la página de tu producto con IA.',
        video: 'https://www.youtube.com/watch?v=YF037lrSKsU',
        canal: 'Jeivi_f',
        duracion: '18:10',
      },
      {
        num: 'j08',
        titulo: 'Niveles de conciencia y embudo de ventas para dropshipping 2026 explicado fácil',
        cuando: 'Para entender a qué nivel de conciencia le estás hablando.',
        video: 'https://www.youtube.com/watch?v=oOYsGL6P7hc',
        canal: 'Jeivi_f',
        duracion: '17:47',
      },
      {
        num: 'j09',
        titulo: 'Cómo hacer anuncios para PRODUCTOS con IA 2026 (Claude + ChatGPT)',
        cuando: 'Al producir los anuncios de tu producto con IA.',
        video: 'https://www.youtube.com/watch?v=E81wJB3SiaM',
        canal: 'Jeivi_f',
        duracion: '20:07',
      },
      {
        num: 'j10',
        titulo: 'Cómo nunca quedarte sin creativos en 2026 | Mi método 2026',
        cuando: 'Cuando se te acaben las ideas de creativos.',
        video: 'https://www.youtube.com/watch?v=koulVsm2sM8',
        canal: 'Jeivi_f',
        duracion: '13:16',
      },
      {
        num: 'j11',
        titulo: 'Cómo ESCALAR un producto de dropshipping 2027',
        cuando: 'Cuando tu producto ya vende y toca subir la inversión.',
        video: 'https://www.youtube.com/watch?v=HF7JBaS859Q',
        canal: 'Jeivi_f',
        duracion: '23:58',
      },
      {
        num: 'j12',
        titulo: 'Perdí $30.000 en 3 meses por un error que casi todos los dropshippers cometen',
        cuando: 'Antes de gastar tu primer presupuesto, para no repetir un error caro.',
        video: 'https://www.youtube.com/watch?v=gIj-hOTIQcM',
        canal: 'Jeivi_f',
        duracion: '49:19',
      },
      {
        num: 'j13',
        titulo: 'Estos ERRORES te van a quebrar en el dropshipping (los viví todos)',
        cuando: 'Un repaso corto de errores que acaban con una tienda.',
        video: 'https://www.youtube.com/watch?v=rmxsMCH_EQE',
        canal: 'Jeivi_f',
        duracion: '7:17',
      },
      {
        num: 'j14',
        titulo: 'Lo que nadie habla del dropshipping en LATAM (Clase Grabada de Mastermind Prana)',
        cuando: 'Para entender cómo se juega este negocio en LATAM.',
        video: 'https://www.youtube.com/watch?v=y-OWDawyb2c',
        canal: 'Jeivi_f',
        duracion: '41:15',
      },
      {
        num: 'j15',
        titulo: 'Esto es lo que te separa de tener éxito en el DROPSHIPPING en el 2027',
        cuando: 'Cuando sientas que algo te separa de los resultados.',
        video: 'https://www.youtube.com/watch?v=n_h6nCl2WQA',
        canal: 'Jeivi_f',
        duracion: '12:12',
      },
    ],
  },
];

export const TOTAL_PILDORAS = MODULOS_PILDORAS.reduce((n, m) => n + m.pildoras.length, 0);
