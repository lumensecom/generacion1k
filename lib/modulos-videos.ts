// Módulos de consulta hechos de video: Dropkiller y Problemáticas y avatares.
//
// No llevan teoría propia ni test (como "Mentalidad ganadora"): son clases de
// otros creadores, elegidas y puestas en orden, más lo que Juan quiera
// destacar encima. Por eso se declaran aquí y no en modules-content.tsx.
//
// La fila del módulo vive en la base de datos (tabla `modules`); ver
// supabase/migration_010_modulos_dropkiller_avatares.sql. El slug de abajo
// tiene que ser el mismo.

export interface VideoClase {
  /** URL de YouTube. Sin parámetros de tiempo ni de seguimiento. */
  url: string;
  titulo: string;
  /** "Lección 3", por ejemplo, cuando el módulo es un curso con su propio orden. */
  etiqueta?: string;
  canal?: string;
  duracion?: string;
  /** Para qué sirve verlo, en una línea. */
  porQue: string;
}

export interface SeccionVideos {
  titulo: string;
  nota: string;
  videos: VideoClase[];
}

export interface ModuloVideos {
  slug: string;
  etiqueta: string;
  titular: string;
  bajada: string;
  /** Color de acento de la portada. */
  color: string;
  /** Una herramienta con enlace directo y, si hay, su código de descuento. */
  app?: {
    nombre: string;
    url: string;
    texto: string;
    /** Qué encuentra el estudiante dentro. */
    incluye: string[];
    cupon?: { codigo: string; texto: string };
  };
  /** Pasos que ordenan el módulo (opcional). */
  ruta?: { titulo: string; texto: string }[];
  secciones: SeccionVideos[];
}

export const MODULO_DROPKILLER: ModuloVideos = {
  slug: 'dropkiller',
  etiqueta: 'Herramienta · Producto ganador',
  titular: 'Dropkiller: dónde se encuentran los productos que ya venden',
  bajada:
    'La herramienta con la que se investiga el mercado antes de gastar un peso en pauta: qué anuncios llevan meses corriendo, qué tiendas están vendiendo y qué productos suben.',
  color: '#22D3EE',
  app: {
    nombre: 'Dropkiller',
    url: 'https://www.dropkiller.com/',
    texto: 'Abrir Dropkiller',
    incluye: [
      'Biblioteca de anuncios de Meta y TikTok',
      'Radar de tiendas de Shopify',
      'Catálogo de productos de dropshipping',
      'TikTok Shop',
    ],
    cupon: {
      codigo: 'NOVA',
      texto: 'Úsalo al suscribirte para obtener descuento.',
    },
  },
  secciones: [
    {
      titulo: 'La guía completa',
      nota: 'Míralo con la app abierta al lado y sigue cada paso en tu propia cuenta.',
      videos: [
        {
          url: 'https://www.youtube.com/watch?v=ZvDJJlHTWCc',
          titulo: 'Curso de DROPKILLER GRATIS para DROPSHIPPING (guía completa 2027)',
          canal: 'Jeivi_f',
          duracion: '1:09:42',
          porQue: 'El recorrido entero de la herramienta, de la búsqueda al producto elegido.',
        },
      ],
    },
  ],
};

export const MODULO_AVATARES: ModuloVideos = {
  slug: 'problematicas-avatares',
  etiqueta: 'Antes del creativo',
  titular: 'Problemáticas y avatares: a quién le hablas y qué le duele',
  bajada:
    'Un anuncio no vende por estar bien editado: vende porque le habla a una persona concreta sobre un problema que ya siente. Aquí aprendes a encontrarla, a ponerle palabras a su problema y a convertirlo en guiones.',
  color: '#EC4899',
  ruta: [
    { titulo: 'Avatar', texto: 'Quién es y qué quiere de verdad.' },
    { titulo: 'Problemática y mensaje', texto: 'Qué le duele, cómo lo dice y los hooks y guiones que salen de ahí.' },
    { titulo: 'Formato y testeo', texto: 'Cómo se ve el anuncio y cómo probarlo sin quemar presupuesto.' },
  ],

  secciones: [
    {
      titulo: '1 · El avatar',
      nota: 'Empieza aquí: todo lo demás depende de saber a quién le hablas.',
      videos: [
        {
          url: 'https://www.youtube.com/watch?v=o1AD46i1Ubc',
          titulo: 'Cómo encontrar AVATARES que te hagan +$100k/mes en dropshipping',
          canal: 'Julian Cides',
          duracion: '27:47',
          porQue: 'El método para encontrar avatares que valen la pena antes de producir nada.',
        },
      ],
    },
    {
      titulo: '2 · La problemática y el mensaje',
      nota: 'De lo que le duele al cliente a lo que dice tu anuncio en los primeros segundos.',
      videos: [
        {
          url: 'https://www.youtube.com/watch?v=o68FYTSjoRU',
          titulo: 'Cómo encontrar GUIONES de +$100k/mes en dropshipping en 10 minutos (Get hooked + Astra)',
          canal: 'Julian Cides',
          duracion: '28:16',
          porQue: 'Cómo sacar guiones rápido a partir de lo que ya funciona en el mercado.',
        },
        {
          url: 'https://www.youtube.com/watch?v=f3B4hbD41h0',
          titulo: 'Cómo hacer anuncios de +$100k/mes con HOOKS causantes',
          canal: 'Julian Cides',
          duracion: '30:54',
          porQue: 'El hook decide si alguien se queda: cómo escribirlos a partir del problema.',
        },
        {
          url: 'https://www.youtube.com/watch?v=-FgzdSLJCXQ',
          titulo: 'Contraentrega = No saber hacer markerting',
          canal: 'Julian Cides',
          duracion: '9:22',
          porQue: 'Corto y directo, y pega justo con el modelo contra entrega que vendes.',
        },
      ],
    },
    {
      titulo: '3 · Formato y testeo',
      nota: 'Con el avatar y el mensaje claros, falta decidir cómo se ve y cómo se prueba.',
      videos: [
        {
          url: 'https://www.youtube.com/watch?v=3IYWCUDqmIM',
          titulo: 'Este formato de anuncio te hace ir de "rentable" a +$100k/mes en dropshipping moda',
          canal: 'Julian Cides',
          duracion: '18:12',
          porQue: 'Un formato concreto de anuncio, explicado con un caso de moda.',
        },
        {
          url: 'https://www.youtube.com/watch?v=S4sbVdg5c8k',
          titulo: 'Cómo copiar anuncios de otros nichos en dropshipping moda para ganar +$100k/mes',
          canal: 'Julian Cides',
          duracion: '26:58',
          porQue: 'Cómo llevar a tu producto un anuncio que ya funciona en otro nicho.',
        },
        {
          url: 'https://www.youtube.com/watch?v=u9qlxUtOMsk',
          titulo: 'Por qué testear MENOS me hizo ganar +$100k/mes en dropshipping',
          canal: 'Julian Cides',
          duracion: '19:34',
          porQue: 'Para no repartir el presupuesto en veinte pruebas que no enseñan nada.',
        },
      ],
    },
    {
      titulo: 'Avanzado · Anuncios corregidos en vivo',
      nota: 'Largo, para cuando ya tengas anuncios propios y quieras ver cómo se critican.',
      videos: [
        {
          url: 'https://www.youtube.com/watch?v=KpiCdjlIACc',
          titulo: 'Así CORRIJO anuncios EN VIVO para hacer +$100k/mes en Dropshipping (llamada filtrada)',
          canal: 'Julian Cides',
          duracion: '1:41:57',
          porQue: 'Ver cómo se diagnostica un anuncio real: qué se arregla primero y por qué.',
        },
      ],
    },
  ],
};


export const MODULO_TIKTOK: ModuloVideos = {
  slug: 'contingencias-tiktok-ads',
  etiqueta: 'Curso · 7 lecciones',
  titular: 'Contingencias de TikTok Ads: ten una cuenta de respaldo lista',
  bajada:
    'Si te restringen la cuenta de anuncios, no pierdes semanas. Aquí se arma, lección por lección, la cuenta de respaldo: del correo al saldo recargado.',
  color: '#F43F5E',
  ruta: [
    { titulo: 'Preparar', texto: 'Presentación, correo y cuenta de contenido orgánico.' },
    { titulo: 'Registrar', texto: 'Empresa y registro en TikTok Ads.' },
    { titulo: 'Conectar y recargar', texto: 'Shopify y saldo, para poder pautar.' },
  ],
  secciones: [
    {
      titulo: 'Las 7 lecciones, en orden',
      nota: 'Síguelas en este orden: cada una parte de lo que dejó lista la anterior.',
      videos: [
        {
          url: 'https://www.youtube.com/watch?v=9IG5JBKT4Uo',
          titulo: 'Presentación al módulo',
          etiqueta: 'Lección 1',
          porQue: 'Qué vas a hacer en este módulo y por qué hace falta tener cuentas de respaldo.',
        },
        {
          url: 'https://www.youtube.com/watch?v=oDUYmhw8_Ng',
          titulo: 'Creación de la cuenta de Gmail',
          etiqueta: 'Lección 2',
          porQue: 'El correo con el que se abre la cuenta de respaldo.',
        },
        {
          url: 'https://www.youtube.com/watch?v=IYbUQkOLkyM',
          titulo: 'Cuenta de contenido orgánico',
          etiqueta: 'Lección 3',
          porQue: 'La cuenta orgánica que acompaña a la de anuncios.',
        },
        {
          url: 'https://www.youtube.com/watch?v=9szc9ANpEjY',
          titulo: 'Búsqueda de empresa',
          etiqueta: 'Lección 4',
          porQue: 'Cómo conseguir la empresa con la que se registra la cuenta.',
        },
        {
          url: 'https://www.youtube.com/watch?v=vl5t76mOu_Q',
          titulo: 'Registro en TikTok Ads',
          etiqueta: 'Lección 5',
          porQue: 'El registro de la cuenta de anuncios, paso a paso.',
        },
        {
          url: 'https://www.youtube.com/watch?v=mWiCiYdo0jA',
          titulo: 'Shopify TikTok Ads',
          etiqueta: 'Lección 6',
          porQue: 'Cómo se conecta la cuenta de TikTok Ads con tu tienda de Shopify.',
        },
        {
          url: 'https://www.youtube.com/watch?v=Qvjf_kqUTEY',
          titulo: 'Recarga de saldo',
          etiqueta: 'Lección 7',
          porQue: 'Cómo recargar saldo para empezar a pautar.',
        },
      ],
    },
  ],
};

export const MODULOS_VIDEOS: Record<string, ModuloVideos> = {
  [MODULO_DROPKILLER.slug]: MODULO_DROPKILLER,
  [MODULO_AVATARES.slug]: MODULO_AVATARES,
  [MODULO_TIKTOK.slug]: MODULO_TIKTOK,
};
