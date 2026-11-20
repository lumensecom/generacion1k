/**
 * La anatomía de la landing de referencia (Camisilla Ionfit Pro).
 *
 * Cada componente de la página es una entrada aquí: qué hace, por qué está
 * armado así, qué se cambia para otro producto y de qué parte del código sale.
 * Con eso se construye, para cada uno, el prompt que el estudiante pega en
 * Claude o Gemini — con el código real de ese componente adentro como
 * referencia, que es lo que hace que el resultado se parezca a esta landing y
 * no a una plantilla genérica.
 *
 * Los dos archivos viven en lib/landings-referencia/ como .liquid de verdad.
 * Si se edita uno, los marcadores de abajo (`desde` / `hasta`) tienen que
 * seguir existiendo en el texto.
 */

export type Bloque = 'hero' | 'cuerpo';

export interface Codigo {
  hero: string;
  cuerpo: string;
}

export interface Seccion {
  id: string;
  n: number;
  bloque: Bloque;
  nombre: string;
  /** Selector CSS dentro de la landing renderizada. Varios = se unen en una caja. */
  sel: string;
  /** Elemento con position:fixed: se dibuja en coordenadas de ventana. */
  fijo?: boolean;
  queHace: string;
  porQueFunciona: string[];
  adapta: string[];
  /** Dónde empieza y termina el HTML/Liquid de este componente en su archivo. */
  html: { desde: string; hasta?: string; incluirHasta?: boolean };
  /** Liquid de cálculo (precios) que este componente necesita, si lo hay. */
  liquid?: { desde: string; hasta?: string };
  /** Reglas CSS que contengan alguno de estos textos. */
  css?: string[];
  /** O un tramo de CSS entero, entre dos marcadores. */
  cssRango?: { desde: string; hasta?: string };
  /** Tramos del script, entre marcadores de comentario. */
  js?: { desde: string; hasta?: string }[];
}

export const GRUPOS: { id: Bloque; titulo: string; nota: string }[] = [
  {
    id: 'hero',
    titulo: 'Parte superior',
    nota: 'Lo que se ve al abrir la página: galería, titular, packs y botón de compra.',
  },
  {
    id: 'cuerpo',
    titulo: 'Cuerpo de la página',
    nota: 'Todo lo que convence a quien baja: demostración, dolor, prueba, packs y dudas.',
  },
];

const PIE_A_PIE = `<!-- ═══ `; // los marcadores del cuerpo empiezan así

export const SECCIONES: Seccion[] = [
  // ───────────────────────── PARTE SUPERIOR ─────────────────────────
  {
    id: 'barra-anuncios',
    n: 1,
    bloque: 'hero',
    nombre: 'Barra de anuncios',
    sel: '.lmn-ann',
    queHace:
      'Una cinta que se mueve sola arriba de todo con las cuatro objeciones que frenan una compra contra entrega: envío, pago, cambio y discreción.',
    porQueFunciona: [
      'Cada frase responde una objeción, no describe una característica. El visitante lee “pagas al recibir” antes de preguntarse si es seguro.',
      'Solo una palabra clave por frase va en negrita y en el color de acento: el ojo lee los beneficios sin leer las frases.',
      'El grupo de frases se duplica y se anima a -50% para que el bucle no tenga salto.',
      'Cuatro frases. Con más, la cinta se vuelve ruido.',
    ],
    adapta: ['Las cuatro objeciones reales de tu producto y tu país.', 'El plazo del cambio o garantía.'],
    html: { desde: '<!-- BARRA DE ANUNCIOS -->', hasta: '<div class="lmn-wrap">' },
    css: ['.lmn-ann', 'lmnMq'],
  },
  {
    id: 'galeria',
    n: 2,
    bloque: 'hero',
    nombre: 'Galería y sello',
    sel: '.lmn-gal',
    queHace:
      'Carrusel propio con las fotos del producto: flechas, miniaturas, swipe táctil y un sello redondo de garantía sobre la imagen.',
    porQueFunciona: [
      'Toma las fotos directo de product.media de Shopify (hasta 8): nada que pegar a mano.',
      'Swipe táctil sin ninguna librería. En móvil, cada KB de más cuesta ventas.',
      'La primera imagen carga con prioridad alta; el resto, perezosa.',
      'El sello de “30 días” vive sobre la foto, que es el primer sitio donde mira el visitante.',
    ],
    adapta: [
      'Texto y plazo del sello según tu garantía real.',
      'Orden de las fotos: primero el producto en uso, no sobre fondo blanco.',
    ],
    html: { desde: '<!-- GALERÍA -->', hasta: '<!-- TEXTO Y COMPRA -->' },
    css: ['.lmn-gal', '.lmn-main', '.lmn-view', '.lmn-track', '.lmn-slide', '.lmn-ph', '.lmn-seal', '.lmn-arrow', '.lmn-prev', '.lmn-thumb'],
    js: [{ desde: '// 1. CARRUSEL', hasta: '// 2. FECHA' }],
  },
  {
    id: 'titular',
    n: 3,
    bloque: 'hero',
    nombre: 'Titular',
    sel: '.lmn-kick, .lmn-h1',
    queHace: 'Una etiqueta que dice qué es, y un titular de una frase con la palabra clave en el color de acento.',
    porQueFunciona: [
      'El titular promete el resultado (“que no se marque nada”), no describe el producto.',
      'La etiqueta de arriba dice qué es y para quién en pocas palabras.',
      'Solo la parte importante va en <em> con color. Si se resalta todo, no se resalta nada.',
    ],
    adapta: [
      'Usa el mismo hook del anuncio que trajo al visitante, palabra por palabra.',
      'Máximo dos líneas en móvil.',
    ],
    html: { desde: '<p class="lmn-kick">', hasta: '</h1>', incluirHasta: true },
    css: ['.lmn-kick', '.lmn-h1'],
  },
  {
    id: 'beneficios-hero',
    n: 4,
    bloque: 'hero',
    nombre: 'Beneficios rápidos',
    sel: '.lmn-bul',
    queHace: 'Tres viñetas con check que cierran lo que el titular abre.',
    porQueFunciona: [
      'Tres, no cinco: cada una responde una duda distinta (qué hace, qué no se nota, cuándo la uso).',
      'El check lo pinta el CSS con ::before, así el HTML queda limpio y fácil de editar.',
      'Cada viñeta cabe en una línea en móvil.',
    ],
    adapta: ['Los tres beneficios que más se repiten en las reseñas de tu producto.'],
    html: { desde: '<ul class="lmn-bul">', hasta: '</ul>', incluirHasta: true },
    css: ['.lmn-bul'],
  },
  {
    id: 'variantes',
    n: 5,
    bloque: 'hero',
    nombre: 'Talla y color',
    sel: '.lmn-variants, .lmn-guia',
    queHace: 'Selectores en chips que cambian la variante real del formulario, con una guía de tallas que se abre y se cierra.',
    porQueFunciona: [
      'Se generan solos desde product.options_with_values: sirve para cualquier producto con variantes.',
      'Una combinación agotada se tacha y se bloquea según la disponibilidad real.',
      'La guía de tallas se llena con una línea por talla (Talla|Peso|Pecho); si está vacía no aparece.',
      'Cada clic actualiza el input del formulario y la URL (?variant=) para que el checkout tome la variante correcta.',
    ],
    adapta: [
      'Las opciones de tu producto (si no tiene variantes, este bloque ni se imprime).',
      'Las medidas de tu proveedor en la guía.',
    ],
    html: { desde: '<!-- TALLA Y COLOR', hasta: '<div class="lmn-checkout-wrapper">' },
    css: ['.lmn-variants', '.lmn-vlabel', '.lmn-guia', '.lmn-vchip'],
    js: [
      { desde: '// 2B. GUÍA', hasta: '// 3. PACKS' },
      { desde: '// 3B. TALLA', hasta: '// 4. BOTÓN' },
    ],
  },
  {
    id: 'packs-hero',
    n: 6,
    bloque: 'hero',
    nombre: 'Oferta y packs',
    sel: '.lmn-offer-banner, .lmn-bundles',
    queHace:
      'Banner de la oferta y tres tarjetas de pack con precio, precio tachado y precio por unidad. El pack bueno sale primero y marcado.',
    porQueFunciona: [
      'El precio de 1 unidad sale de Shopify; los de 2 y 3 se fijan una sola vez arriba del archivo, en centavos. Un solo sitio para cambiar precios.',
      'Los precios se formatean en Liquid con punto de miles y sin decimales.',
      'El pack recomendado va primero, con borde de acento, etiqueta verde y “solo $X más que 2”: la comparación hace la venta.',
      'Al elegir un pack se actualiza la cantidad del formulario, la barra fija y la oferta del checkout.',
    ],
    adapta: [
      'Nombre de la oferta (aquí “lleva 3, paga 2”) y los tres precios.',
      'El texto de cada pack y qué se regala.',
    ],
    html: { desde: '<div class="lmn-offer-banner">', hasta: '<div id="lmnCheckoutFormTarget">' },
    liquid: { desde: '{%- assign lmn_p2', hasta: '{%- comment -%} M:' },
    css: ['.lmn-bundle', '.lmn-rd', '.is-selected', '.lmn-bi', '.lmn-bp', '.lmn-tag', '.lmn-star', '.lmn-free', '.lmn-offer-banner', '.lmn-note'],
    js: [{ desde: '// 3. PACKS', hasta: '// 3B. TALLA' }],
  },
  {
    id: 'cta-hero',
    n: 7,
    bloque: 'hero',
    nombre: 'Botón principal',
    sel: '#lmnCheckoutFormTarget',
    queHace:
      'Botón de compra grande con dos líneas: la acción y lo que quita el miedo. No agrega al carrito: abre el formulario de contra entrega.',
    porQueFunciona: [
      '“PEDIR Y PAGAR AL RECIBIR” nombra la acción y la forma de pago en cuatro palabras.',
      'El subtexto (“Sin tarjeta · Envío gratis”) está justo donde aparece la duda.',
      'Pulso y brillo animados, desactivados para quien pidió menos movimiento.',
      'Dispara el botón nativo del checkout (oculto con CSS) con reintentos; si no carga, muestra un aviso con salida por WhatsApp.',
    ],
    adapta: ['El texto del botón según tu forma de pago.', 'El número de WhatsApp del aviso.'],
    html: { desde: '<div id="lmnCheckoutFormTarget">', hasta: '</form>' },
    css: ['.lmn-cta', 'lmnPulse', 'lmnShine', '.lmn-aviso', '_rsi'],
    js: [{ desde: '// 4. BOTÓN', hasta: '// 5. BARRA FIJA' }],
  },
  {
    id: 'entrega',
    n: 8,
    bloque: 'hero',
    nombre: 'Entrega y garantía',
    sel: '.lmn-llega, .lmn-gt',
    queHace: 'La fecha de llegada, calculada con días hábiles, y una caja de garantía pegada al botón.',
    porQueFunciona: [
      'La fecha se calcula en el navegador saltando fines de semana: “entre el 14 y el 18 de nov” convence más que “3 a 5 días”.',
      'Si el script falla, queda el texto genérico “3 a 5 días hábiles”. Nunca se ve vacío.',
      'La garantía va pegada al botón porque la duda “¿y si no me queda?” aparece justo antes de comprar.',
    ],
    adapta: ['Los días de entrega de tu transportadora.', 'Tu garantía real, con plazo concreto.'],
    html: { desde: '<p class="lmn-llega"', hasta: 'cuando te llega.</p>\n    </div>', incluirHasta: true },
    css: ['.lmn-llega', '.lmn-gt'],
    js: [{ desde: '// 2. FECHA', hasta: '// 2B. GUÍA' }],
  },
  {
    id: 'barra-fija',
    n: 9,
    bloque: 'hero',
    nombre: 'Barra fija inferior',
    sel: '.lmn-sticky',
    fijo: true,
    queHace:
      'Barra pegada abajo con el precio, el pack elegido y un segundo botón. Aparece solo cuando el botón principal ya salió de pantalla.',
    porQueFunciona: [
      'Se activa con IntersectionObserver sobre el botón principal. Si estuviera siempre visible, dejaría de verse.',
      'Repite precio y pack elegido: quien baja a leer no pierde de vista cuánto paga.',
      'Respeta el área segura del iPhone para no quedar tapada por la barra del sistema.',
    ],
    adapta: ['El texto del botón (igual al principal).', 'La leyenda de pago.'],
    html: { desde: '<!-- BARRA FIJA INFERIOR', hasta: '<style>' },
    css: ['.lmn-sticky', '.lmn-cta-sm'],
    js: [{ desde: '// 5. BARRA FIJA', hasta: '  if (document.readyState' }],
  },

  // ───────────────────────── CUERPO ─────────────────────────
  {
    id: 'videos',
    n: 10,
    bloque: 'cuerpo',
    nombre: 'Videos del producto',
    sel: '#lmLanding > section:nth-of-type(1)',
    queHace: 'Dos videos verticales en bucle, mudos y con autoplay, sobre fondo oscuro.',
    porQueFunciona: [
      'Los videos no se descargan hasta que entran a pantalla (IntersectionObserver + data-src). La página sigue siendo rápida.',
      'Cada video lleva una frase corta debajo. Verlo puesto responde “¿cómo se ve en la vida real?”.',
      'El fondo oscuro separa esta zona de la de compra de arriba y hace que el video destaque.',
    ],
    adapta: ['Los dos videos más claros del producto en uso.', 'El titular de la sección: el resultado que se ve.'],
    html: { desde: `${PIE_A_PIE}1 · VIDEOS`, hasta: `${PIE_A_PIE}2 · ANTES` },
    cssRango: { desde: '/* 1 · VIDEOS */', hasta: '/* 2 · ANTES' },
    js: [{ desde: '// 0. Videos', hasta: '// 0B. Antes' }],
  },
  {
    id: 'antes-despues',
    n: 11,
    bloque: 'cuerpo',
    nombre: 'Antes y después',
    sel: '#lmLanding > section:nth-of-type(2)',
    queHace: 'Comparador deslizable con dos fotos del mismo sujeto, misma luz y mismo encuadre.',
    porQueFunciona: [
      'Es un <input type="range"> invisible sobre la imagen: funciona con dedo y con mouse, sin librerías.',
      '“Mismo hombre, misma luz”: la comparación solo es creíble si el encuadre coincide. Genera las dos imágenes en la misma conversación.',
      'El aviso “imagen ilustrativa” protege contra reclamos y baja la sospecha.',
    ],
    adapta: ['Las dos imágenes (antes/después).', 'Las etiquetas “Sin…” y “Con…” con el nombre de tu producto.'],
    html: { desde: `${PIE_A_PIE}2 · ANTES`, hasta: `${PIE_A_PIE}3 · ` },
    cssRango: { desde: '/* 2 · ANTES', hasta: '/* 3 · ' },
    js: [{ desde: '// 0B. Antes', hasta: '// 1. Packs' }],
  },
  {
    id: 'dolor',
    n: 12,
    bloque: 'cuerpo',
    nombre: '¿Te pasa?',
    sel: '#lmLanding > section:nth-of-type(3)',
    queHace: 'Tres dolores concretos, un giro hacia el producto y el primer botón de la página larga.',
    porQueFunciona: [
      'Los dolores no mencionan el producto: son la vida del cliente hoy.',
      'El giro (“con Ionfit debajo, te vistes una vez y sales”) conecta el dolor con la solución en una frase.',
      'El botón aparece justo cuando el visitante acaba de decir “sí, me pasa”.',
    ],
    adapta: ['Tres dolores con las palabras exactas de tus reseñas y comentarios.', 'El giro, con el nombre de tu producto.'],
    html: { desde: `${PIE_A_PIE}3 · `, hasta: `${PIE_A_PIE}4 · ` },
    cssRango: { desde: '/* 3 · ', hasta: '/* 4 · ' },
    js: [{ desde: '// 2. Releasit', hasta: '})();' }],
  },
  {
    id: 'tira',
    n: 13,
    bloque: 'cuerpo',
    nombre: 'Tira de fotos',
    sel: '#lmLanding > section:nth-of-type(4)',
    queHace: 'Tira de fotos de uso real que se mueve sola y se detiene al tocarla.',
    porQueFunciona: [
      'Responde “¿se va a notar?” mostrando contextos reales: la cena, la boda, el café.',
      'Las fotos se pegan una por línea en una lista; el bucle se duplica para que no haya salto.',
      'Una máscara en los bordes hace que las fotos entren y salgan suave.',
    ],
    adapta: ['Seis fotos del producto en situaciones de la vida de tu cliente.', 'El titular: el miedo que desactivan.'],
    html: { desde: `${PIE_A_PIE}4 · `, hasta: `${PIE_A_PIE}5 · ` },
    liquid: { desde: '{%- comment -%} Tira de fotos', hasta: '{%- assign casa =' },
    cssRango: { desde: '/* 4 · ', hasta: '/* 5 · ' },
  },
  {
    id: 'beneficios',
    n: 14,
    bloque: 'cuerpo',
    nombre: 'Beneficios',
    sel: '#lmLanding > section:nth-of-type(5)',
    queHace: 'Imagen de beneficios, tres beneficios con una línea cada uno, imagen de detalles y botón.',
    porQueFunciona: [
      'Cada beneficio lleva título y una sola línea que lo explica en términos de resultado.',
      'Dos imágenes de apoyo: el “por qué funciona” y los detalles del producto.',
      'La nota pequeña (“efecto visual, no reemplaza el ejercicio”) evita promesas que no se pueden sostener.',
    ],
    adapta: ['Tres beneficios, cada uno atado a algo que se ve.', 'Las dos imágenes de apoyo.'],
    html: { desde: `${PIE_A_PIE}5 · `, hasta: `${PIE_A_PIE}6 · ` },
    cssRango: { desde: '/* 5 · ', hasta: '/* 6 · ' },
  },
  {
    id: 'pasos',
    n: 15,
    bloque: 'cuerpo',
    nombre: 'Cómo se usa',
    sel: '#lmLanding > section:nth-of-type(6)',
    queHace: 'Tres pasos, cada uno con foto, número y una frase.',
    porQueFunciona: [
      'Exactamente tres, aunque el proceso real tenga más. Cuatro ya se lee como instructivo y activa el miedo a que sea complicado.',
      'El titular promete un tiempo concreto (“lista en 30 segundos”).',
      'Fotos verticales 3:4 en una cuadrícula de tres: se leen de un vistazo en móvil.',
    ],
    adapta: ['Tus tres pasos, de “te llega” a “lo usas”.', 'La promesa de tiempo del titular.'],
    html: { desde: `${PIE_A_PIE}6 · `, hasta: `${PIE_A_PIE}7 · ` },
    cssRango: { desde: '/* 6 · ', hasta: '/* 7 · ' },
  },
  {
    id: 'regalo',
    n: 16,
    bloque: 'cuerpo',
    nombre: 'Buen regalo',
    sel: '#lmLanding > section:nth-of-type(7)',
    queHace: 'Tarjeta con foto a todo el ancho y una etiqueta amarilla de “buen regalo”.',
    porQueFunciona: [
      'Abre un segundo comprador: quien compra para otra persona.',
      'Degradado oscuro bajo el texto para que se lea sobre cualquier foto.',
      'Una sola frase: quién lo recibe y quién paga.',
    ],
    adapta: ['A quién se le regala tu producto.', 'Si no aplica como regalo, elimina el bloque.'],
    html: { desde: `${PIE_A_PIE}7 · `, hasta: `${PIE_A_PIE}8 · ` },
    cssRango: { desde: '/* 7 · ', hasta: '/* 8 · ' },
  },
  {
    id: 'packs-cuerpo',
    n: 17,
    bloque: 'cuerpo',
    nombre: 'Elige tu pack',
    sel: '#lmLanding > section:nth-of-type(8)',
    queHace: 'Segunda selección de pack, más abajo, con los mismos precios, un botón, sellos de pago y la garantía.',
    porQueFunciona: [
      'Quien llegó hasta aquí ya está convencido: el selector se repite para que no tenga que volver arriba.',
      'Comparte estado con el formulario: elegir aquí cambia la cantidad que abre el checkout.',
      'Los precios están escritos a mano en este bloque. Si cambian arriba, hay que cambiarlos aquí también.',
      'La garantía de 30 días va con su sello justo debajo del botón.',
    ],
    adapta: ['Los tres packs y sus precios (iguales a los de arriba).', 'La garantía, con plazo y condiciones reales.'],
    html: { desde: `${PIE_A_PIE}8 · `, hasta: `${PIE_A_PIE}9 · ` },
    cssRango: { desde: '/* 8 · ', hasta: '/* 9 · ' },
    js: [{ desde: '// 1. Packs', hasta: '// 2. Releasit' }],
  },
  {
    id: 'faq',
    n: 18,
    bloque: 'cuerpo',
    nombre: 'Preguntas frecuentes',
    sel: '#lmLanding > section:nth-of-type(9)',
    queHace: 'Seis preguntas en acordeón, un botón de WhatsApp y el aviso legal.',
    porQueFunciona: [
      '<details>/<summary> nativos: cero JavaScript y accesibles.',
      'Las preguntas son las objeciones reales: se nota, talla, peso, calor, pago y lavado.',
      'Responde con un “no” honesto a “¿me hace bajar de peso?”. Baja las devoluciones y protege la cuenta publicitaria.',
      'El aviso legal va en letra pequeña, pero va.',
    ],
    adapta: ['Las seis preguntas que más te hacen por WhatsApp.', 'El número de WhatsApp y el aviso legal de tu categoría.'],
    html: { desde: `${PIE_A_PIE}9 · `, hasta: `${PIE_A_PIE}10 · ` },
    cssRango: { desde: '/* 9 · ', hasta: '/* 10 · ' },
  },
  {
    id: 'cierre',
    n: 19,
    bloque: 'cuerpo',
    nombre: 'Cierre',
    sel: '#lmLanding > section:nth-of-type(10)',
    queHace: 'Imagen, el titular del hero repetido y el botón final con tres sellos.',
    porQueFunciona: [
      'Repite la promesa del hero: quien llegó hasta abajo recuerda por qué vino.',
      'Último botón sobre fondo oscuro, como el cierre de una conversación.',
      'Los tres sellos repiten lo que quita el miedo: pago, envío y cambio.',
    ],
    adapta: ['La imagen de cierre: el cliente ya con el resultado.', 'El titular, idéntico al del hero.'],
    html: { desde: `${PIE_A_PIE}10 · `, hasta: '<footer class="lm-pie">' },
    cssRango: { desde: '/* 10 · ', hasta: '.lm-pie{' },
    js: [{ desde: '// 2. Releasit', hasta: '})();' }],
  },
  {
    id: 'pie',
    n: 20,
    bloque: 'cuerpo',
    nombre: 'Pie de página',
    sel: '.lm-pie',
    queHace: 'Enlaces a las políticas, la marca y los medios de pago.',
    porQueFunciona: [
      'Garantía, envíos, privacidad y términos son los enlaces que busca quien desconfía de pagar contra entrega.',
      'El año se imprime con Liquid (“now” | date): nunca queda desactualizado.',
      'Lleva un padding inferior grande para que la barra fija no tape el pie.',
    ],
    adapta: ['El nombre de tu marca.', 'Los medios de pago que de verdad aceptas.'],
    html: { desde: '<footer class="lm-pie">', hasta: '</footer>', incluirHasta: true },
    css: ['.lm-pie'],
  },
];

// ───────────────────────── Extracción del código ─────────────────────────

function limpiar(t: string): string {
  return t
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function cortar(src: string, desde: string, hasta?: string, incluirHasta = false): string {
  const i = src.indexOf(desde);
  if (i < 0) return '';
  let f = src.length;
  if (hasta) {
    const j = src.indexOf(hasta, i + desde.length);
    if (j >= 0) f = incluirHasta ? j + hasta.length : j;
  }
  return limpiar(src.slice(i, f));
}

function cssDe(src: string, s: Seccion): string {
  const base = (src.match(/^:root\{.*$/m) ?? src.match(/^\.lm\{--ac.*$/m))?.[0] ?? '';

  if (s.cssRango) {
    const comun = s.bloque === 'cuerpo' ? cortar(src, '.lm{--ac', '/* 1 · VIDEOS */') : '';
    const rango = cortar(src, s.cssRango.desde, s.cssRango.hasta);
    return limpiar([comun, rango].filter(Boolean).join('\n'));
  }

  const estilo = cortar(src, '<style>', '</style>');
  const lineas = estilo.split('\n');
  const casa = (l: string) => !!s.css?.some((p) => l.includes(p));
  const reglas: string[] = [];

  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i];
    // Un @media de varias líneas se toma entero o no se toma: sus reglas
    // sueltas, sin la condición que las envuelve, no significan nada.
    if (l.trimStart().startsWith('@media') && !l.trimEnd().endsWith('}}') && !l.trimEnd().endsWith('}')) {
      let j = i + 1;
      while (j < lineas.length && lineas[j].trim() !== '}') j++;
      const bloque = lineas.slice(i, j + 1);
      if (bloque.some(casa)) reglas.push(...bloque);
      i = j;
    } else if (casa(l)) {
      reglas.push(l);
    }
  }
  return limpiar([base, ...reglas].filter(Boolean).join('\n'));
}

export interface Referencia {
  html: string;
  liquid: string;
  css: string;
  js: string;
}

export function referenciaDe(s: Seccion, codigo: Codigo): Referencia {
  const src = codigo[s.bloque];
  return {
    html: cortar(src, s.html.desde, s.html.hasta, s.html.incluirHasta),
    liquid: s.liquid ? cortar(src, s.liquid.desde, s.liquid.hasta) : '',
    css: cssDe(src, s),
    js: (s.js ?? []).map((r) => cortar(src, r.desde, r.hasta)).filter(Boolean).join('\n\n'),
  };
}

// ───────────────────────── Datos del producto ─────────────────────────

export interface DatosProducto {
  producto: string;
  precios: string;
  angulo: string;
  publico: string;
  colores: string;
  pais: string;
}

export const DATOS_VACIOS: DatosProducto = {
  producto: '',
  precios: '',
  angulo: '',
  publico: '',
  colores: '',
  pais: 'Colombia',
};

export const CAMPOS: {
  id: keyof DatosProducto;
  etiqueta: string;
  ayuda: string;
  ejemplo: string;
  largo?: boolean;
}[] = [
  {
    id: 'producto',
    etiqueta: 'Producto',
    ayuda: 'Qué es, para qué sirve, materiales, medidas. Lo que sabrías contarle a un amigo.',
    ejemplo: 'Cepillo eléctrico multiusos con 9 cabezales, mango extensible a 125 cm, batería de 90 min',
    largo: true,
  },
  {
    id: 'precios',
    etiqueta: 'Precios y ofertas',
    ayuda: 'Precio normal, precio tachado y la oferta de packs si la tienes.',
    ejemplo: '1 und $119.900 (antes $199.900) · 2 und $199.900 · 3 und $259.900',
  },
  {
    id: 'angulo',
    etiqueta: 'Ángulo de venta',
    ayuda: 'El problema que resuelve, no lo que el producto es.',
    ejemplo: 'Limpiar sin agacharse ni tallar: para quien termina el aseo con dolor de espalda',
    largo: true,
  },
  {
    id: 'publico',
    etiqueta: 'Público',
    ayuda: 'Quién compra, de dónde y cómo paga.',
    ejemplo: 'Mujeres de 30 a 60 años en Colombia que compran por WhatsApp y pagan contra entrega',
    largo: true,
  },
  {
    id: 'colores',
    etiqueta: 'Colores de la marca',
    ayuda: 'Tres bastan: uno oscuro, uno de acento solo para botones y uno suave de fondo.',
    ejemplo: 'Oscuro #0F172A · Acento #F97316 · Fondo suave #F8FAFC',
  },
  {
    id: 'pais',
    etiqueta: 'País y moneda',
    ayuda: 'Define el tono del copy y el formato de los precios.',
    ejemplo: 'Colombia (COP, sin decimales)',
  },
];

const dato = (v: string, marcador: string) => (v.trim() ? v.trim() : `[${marcador}]`);

// ───────────────────────── Prompts ─────────────────────────

const REGLAS_COPY = `- Español neutro de ${'{{PAIS}}'}, tuteo, sin "usted".
- El ahorro se muestra en dinero, no en porcentaje: "ahorras $40.000" pesa más que "36% off".
- Los dolores no mencionan el producto: son la vida del cliente hoy.
- Cada característica lleva su beneficio pegado.
- Nada de promesas médicas, cifras que no se puedan sostener, ni contadores regresivos falsos.
- Si algo no es verdad para mi producto, no lo inventes: déjalo como [MARCADOR] y avísame al final.`;

const REGLAS_TECNICAS = (bloque: Bloque) => `- Todo el CSS usa el prefijo "${bloque === 'hero' ? 'lmn-' : 'lm-'}" para no chocar con el tema de Shopify. Las variables de color van en una sola línea al inicio.
- Mobile-first. Se ve en pantallas de 360 a 430 px de ancho; en escritorio, centrado.
- Liquid real para lo dinámico (product.title, product.price, product.media, product.options_with_values…). Nada de datos escritos a mano si Shopify los tiene.
- Sin librerías externas. Solo la fuente de Google Fonts. El JavaScript va en un IIFE.
- Donde yo deba subir una imagen o un video, deja el marcador [URL_IMAGEN_…] / [URL_VIDEO_…]. No inventes URLs de CDN.`;

function cabecera(d: DatosProducto): string {
  return `MI PRODUCTO
- Producto: ${dato(d.producto, 'PRODUCTO')}
- Precios y ofertas: ${dato(d.precios, 'PRECIOS')}
- Ángulo de venta: ${dato(d.angulo, 'ÁNGULO')}
- Público: ${dato(d.publico, 'PÚBLICO')}
- Colores: ${dato(d.colores, 'COLORES')}
- País y moneda: ${dato(d.pais, 'PAÍS')}`;
}

const bloqueCodigo = (lang: string, titulo: string, texto: string) =>
  texto ? `${titulo}\n\`\`\`${lang}\n${texto}\n\`\`\`` : '';

export function promptSeccion(s: Seccion, d: DatosProducto, codigo: Codigo): string {
  const ref = referenciaDe(s, codigo);
  const copy = REGLAS_COPY.replace('{{PAIS}}', dato(d.pais, 'PAÍS'));

  return `Actúa como desarrollador Shopify senior, especializado en landings de producto para venta contra entrega en Latinoamérica.

TU TAREA
Escribe solo el componente "${s.nombre}" de la landing de MI producto. Abajo tienes el código real de ese mismo componente en una landing que ya convierte. No lo rediseñes: conserva su estructura, sus clases, su lógica y su nivel de detalle, y reescribe el contenido para mi producto.

${cabecera(d)}

QUÉ TIENE QUE LOGRAR ESTE COMPONENTE
${s.queHace}

POR QUÉ ESTÁ ARMADO ASÍ (no lo rompas)
${s.porQueFunciona.map((x) => `- ${x}`).join('\n')}

QUÉ CAMBIAS PARA MI PRODUCTO
${s.adapta.map((x) => `- ${x}`).join('\n')}

REGLAS TÉCNICAS
${REGLAS_TECNICAS(s.bloque)}

REGLAS DE COPY
${copy}

CÓDIGO DE REFERENCIA (de la landing "Camisilla Ionfit Pro")

${[
  bloqueCodigo('liquid', 'Liquid / HTML', [ref.liquid, ref.html].filter(Boolean).join('\n\n')),
  bloqueCodigo('css', 'CSS', ref.css),
  bloqueCodigo('javascript', 'JavaScript', ref.js),
]
  .filter(Boolean)
  .join('\n\n')}

SALIDA
Devuelve únicamente el código de este componente, listo para pegar en mi bloque de Shopify: HTML/Liquid, y debajo su CSS y su JavaScript si los lleva, en bloques de código separados. Sin explicaciones antes. Al final, en una lista corta, dime qué datos me faltaron (los [MARCADORES]) y qué imágenes tengo que preparar.`;
}

export function promptCompleto(d: DatosProducto, codigo: Codigo): string {
  const copy = REGLAS_COPY.replace('{{PAIS}}', dato(d.pais, 'PAÍS'));

  return `Actúa como desarrollador Shopify senior, especializado en landings de producto para venta contra entrega en Latinoamérica.

TU TAREA
Te paso el código completo de una landing que ya convierte (camisilla de compresión para hombre, Colombia, pago contra entrega). Son DOS bloques de Liquid/HTML que se pegan en la página de producto de Shopify: el BLOQUE 1 (parte superior: galería, titular, packs, botón) y el BLOQUE 2 (cuerpo: videos, antes/después, dolor, prueba, packs, preguntas y cierre).

Escribe esos dos bloques para MI producto. No rediseñes: conserva el orden de las secciones, las clases, la lógica de los packs, la barra fija, el comparador, la tira, el acordeón y los scripts. Cambia el contenido, los colores y los precios.

${cabecera(d)}

QUÉ CONSERVAS (es lo que hace que convierta)
- El orden de las secciones: hero → videos → antes/después → ¿te pasa? → prueba de uso → beneficios → pasos → regalo → packs → preguntas → cierre.
- El pack recomendado primero y marcado, con el ahorro en dinero y "solo $X más que el pack anterior".
- Los botones no son un carrito: abren el formulario de contra entrega.
- La barra fija inferior que aparece cuando el botón principal sale de pantalla.
- Tres dolores, tres beneficios, tres pasos. Seis preguntas. Siempre en esas cantidades.

QUÉ CAMBIAS
- Todo el copy, con las palabras de mi público.
- Los colores: reemplaza las variables de color de cada bloque por los míos.
- Los precios y la oferta de packs (si mi oferta no es "lleva 3, paga 2", adapta nombres y textos; la lógica de packs se mantiene).
- Las secciones que no apliquen a mi producto (por ejemplo "regalo" o "antes/después"): elimínalas por completo.
- Los marcadores de imágenes y videos: déjalos como [URL_IMAGEN_…] / [URL_VIDEO_…].

REGLAS TÉCNICAS
${REGLAS_TECNICAS('hero')}

REGLAS DE COPY
${copy}

═══════════════════════════════════════
BLOQUE 1 · CÓDIGO DE REFERENCIA
═══════════════════════════════════════
\`\`\`liquid
${limpiar(codigo.hero)}
\`\`\`

═══════════════════════════════════════
BLOQUE 2 · CÓDIGO DE REFERENCIA
═══════════════════════════════════════
\`\`\`liquid
${limpiar(codigo.cuerpo)}
\`\`\`

SALIDA
Devuelve exactamente dos bloques de código, el BLOQUE 1 y el BLOQUE 2 completos, sin explicaciones entre ellos. Al final, en una lista corta, dime qué datos me faltaron (los [MARCADORES]), qué imágenes y videos tengo que preparar, y en qué orden.

Si te adjunto fotos de mi producto, léelas para sacar el color real, el material y el contexto de uso, y ajusta el copy a lo que realmente se ve.`;
}
