// Videos de apoyo dentro de cada lección.
//
// Son de otros creadores — clases de YouTube que explican bien un punto
// concreto — mientras Juan graba las suyas. Van aparte del video del módulo
// y NO pasan por la fecha de estreno: esa cubre el hueco donde no hay nada, y
// esto ya es algo.
//
// La clave es "slug-del-modulo/id-de-la-leccion". Cada lección admite varios.
//
// Están colocados por lo que dice el TÍTULO real del video, no por el orden en
// que llegaron: dos venían etiquetados al revés y ponerlos donde tocaba era
// más útil que respetar la etiqueta. Cualquiera se mueve cambiando su clave.

export const VIDEOS_LECCIONES: Record<string, string[]> = {
  // ---- 2 · Mentalidad ganadora ----
  // Pestaña "Videos" de ese módulo: obligatorios, en orden.
  'mentalidad-ganadora/videos': [
    // Los cuatro son obligatorios y se ven en este orden. Los títulos y los
    // canales viven en lib/mentalidad-data.ts (VIDEOS_MENTALIDAD).
    'https://youtu.be/YeA52bPMTbY',
    'https://youtu.be/LmZtSFlL9Ks',
    'https://youtu.be/j12fZUEk22g',
    'https://youtu.be/soLf2EV0etI',
  ],

  // ---- 1 · Mentalidad ----
  'mentalidad-pce/que-es-el-modelo-pce-y-por-que-funciona-en-colom': [
    // Juan — "Paso 1: DROPSHIPPING desde 0 (sin producto ganador)". Es lo primero que se ve.
    'https://youtu.be/F4z-zhab1HQ',
    // Matías Cardozo — "Guía Completa de cómo empezar en DROPSHIPPING BRANDED".
    // Es de drop branded, pero todo se aplica igual al catálogo público: va
    // segundo, justo después del de Juan, porque es la mejor puerta de entrada.
    'https://youtu.be/UBFTOuNJ_Qs',
    // Antonia Villa — "Paso a Paso para ganar $10.000 con Ecommerce"
    'https://youtu.be/R7KaudCaym4',
  ],
  'mentalidad-pce/los-3-tipos-de-emprendedores': [
    // Juan Herrera — "$300.000 USD en 30 días con Dropshipping en LATAM"
    'https://youtu.be/_vAgTPB4kNw',
    // "Cómo Emprender y Trabajar al Mismo Tiempo sin Morir en el Intento"
    'https://youtu.be/1q45zibYSfA',
  ],

  // ---- 2 · Producto ganador ----
  'producto-ganador/el-framework-para-elegir-tu-producto-ganador': [
    // "Cómo crear un producto ganador y ganar 1K/día en 30 días en Dropshipping paso a paso"
    'https://youtu.be/sNOmBWDb1Vc',
    // Antonia Villa — "Cómo Encontrar Productos Ganadores para Dropshipping 2026"
    'https://youtu.be/o59LjuQ_KSw',
    // "Las Mejores Plataformas para Encontrar Productos Ganadores de Dropshipping en 2026"
    'https://youtu.be/Ku2ic4WT-Sc',
  ],

  // ---- 3 · Shopify ----
  'setup-shopify/creacion-de-cuenta': [
    // Marc Verdú — "Cómo Hacer Desde Cero una Tienda de Shopify Dropshipping"
    'https://youtu.be/Dh__yIvnEUM',
    // "Cómo Armar una Tienda de Dropshipping en 30 Minutos con SOLO 6 Pasos"
    'https://youtu.be/LFUY5UF-KF4',
  ],
  // El mismo capítulo cubre nombre, logo y dominio, así que va en las dos.
  'setup-shopify/logo': [
    // Antonia Villa — "Cap. 4: Creando el Nombre, Logo y Dominio"
    'https://youtu.be/fGEWwhjpKic',
  ],
  'setup-shopify/dominio': ['https://youtu.be/fGEWwhjpKic'],

  // ---- 4 · Dropi / ADMA ----
  'dropi-adma/que-es-dropi': [
    // Antonia Villa — "Cap. 3: ¿Es posible hacer Dropshipping en LATAM 2026?"
    'https://youtu.be/MGPwyVM5KUk',
  ],

  // ---- 5 · Releasit ----
  'releasit-cod/que-hace-releaseit-cod': [
    // Keiner Chará — "Cómo CONFIGURAR el FORMULARIO de Releasit paso a paso"
    'https://youtu.be/xECGRwwzkq8',
  ],

  // ---- 6 · Cuentas publicitarias ----
  'cuentas-publicitarias/business-manager': [
    // Victor Barba — "Cómo crear el Facebook Business Manager y la cuenta publicitaria"
    'https://youtu.be/6QgWlc2rTwE',
    // Susan Gorbina — "Cómo crear el Facebook Business Manager 2026 · Portafolio comercial"
    'https://youtu.be/CcdGYXw-k6w',
  ],
  // El de Victor Barba llega hasta crear la cuenta publicitaria, que es
  // justo donde se eligen moneda y zona horaria: va también aquí.
  'cuentas-publicitarias/moneda-y-zona-horaria': ['https://youtu.be/6QgWlc2rTwE'],
  'cuentas-publicitarias/tiktok-ads-manager': [
    // Pol Corominas — "Cómo hacer Publicidad en TikTok Ads 2026, paso a paso"
    'https://youtu.be/iKGuVTgzxoU',
    // converzzo — "Tutorial Completo de TikTok Ads para Principiantes (2026)"
    'https://youtu.be/CrPVktOuT-o',
  ],

  // ---- 7 · Pixel ----
  'pixel-tracking/que-es-un-pixel': [
    // Felipe Vergara — "PIXEL de FACEBOOK (Meta): TODO lo que necesitas saber"
    'https://youtu.be/nRci9StzARQ',
  ],
  'pixel-tracking/setup-paso-a-paso': [
    // Carlos Guti — "Cómo instalar el Pixel de Meta en Shopify 2026, paso a paso"
    'https://youtu.be/F_q5NeG4IiI',
    // David Betancourt — "Vincular Pixel de Facebook a Shopify y Releasit 2026"
    'https://youtu.be/V0E5n92iaAw',
  ],

  // ---- 8 · Creativos ----
  // La serie de formatos del canal de Santiago (@santiago423-q): un video por
  // formato, cada uno en la lección que le toca. Del canal solo entra esta
  // serie — el resto es marca personal y no explica cómo producir nada.
  'primer-creativo/formato-1-antes-y-despues': ['https://youtu.be/lkaZWk0eLBA'],
  'primer-creativo/formato-2-doctor-o-tablero': ['https://youtu.be/2ur0m0DPSYM'],
  'primer-creativo/formato-3-b-roll-con-voz-en-off': ['https://youtu.be/WdW3CvguHWw'],
  'primer-creativo/formato-4-ugc-con-b-roll': ['https://youtu.be/ALOXikRH-d0'],
  'primer-creativo/formato-5-animados-con-voz-en-off': ['https://youtu.be/wokK24sSG6k'],
  'primer-creativo/formato-6-ugc-puro': ['https://youtu.be/YNcj9JqibQo'],
  'primer-creativo/formato-7-animados-sin-voz': ['https://youtu.be/OuAVVT2QJrA'],

  'primer-creativo/los-6-angulos-validados-en-colombia': [
    // Iván Caicedo — "La Fórmula de Creativos Ganadores"
    'https://youtu.be/xIf0XBnZZ3g',
    // Brayan Hernández — "Cómo hacer CREATIVOS GANADORES para FB y TikTok"
    'https://youtu.be/CXRDAknGjzg',
  ],
  'primer-creativo/capcut-vs-google-flow-vs-ugc-real': [
    // "Crea videos de anuncios con IA sin cámara y sin actores"
    'https://youtu.be/9ZdrFTcLNas',
    // Juan Trim — "Cómo hacer creativos millonarios para escalar"
    'https://youtu.be/48iAH1LEu2I',
    // Felipe Vergara — "TRUCO para tener ANUNCIOS GANADORES en Meta Ads"
    'https://youtu.be/59I305cbE3Y',
    // Santiago — "¿Cómo hacer creativos + copys con AI?"
    'https://youtu.be/bGwbR2QYfGI',
  ],

  // ---- 8 · Lanzamiento ----
  'lanzamiento/estructura-de-cuenta': [
    // Brayan Hernández — "Esta ESTRUCTURA de ANUNCIOS me hizo facturar +280.000"
    'https://youtu.be/xvWua3o8hXE',
    // Laura Guevara — "Cómo Crear ANUNCIOS en FACEBOOK ADS para Dropshipping 2026"
    'https://youtu.be/Mx_k0K3eKf8',
  ],

  // ---- 9 · Escalado ----
  'escalado/las-6-reglas-de-oro': [
    // "CRO: convierte más visitas en ventas sin subir tu presupuesto de pauta"
    'https://youtu.be/-UXR-wAcYW4',
    // Antonia Villa — "Cap. 9: Cómo hacer campañas de Facebook efectivas"
    'https://youtu.be/QqejXMoUf2k',
    // "Las Métricas Claves para Vivir del Dropshipping con 3 Expertos"
    'https://youtu.be/mbJW3ogL_lA',
  ],
  'escalado/cuando-pausar-un-creativo': [
    // Felipe Vergara — "Cómo OPTIMIZAR tus campañas · Auditoría"
    'https://youtu.be/G6Flvlbc6hQ',
  ],
  'escalado/cuando-escalar-ejemplo-real-lumens': [
    // Felipe Vergara — "La MEJOR FORMA de ESCALAR en Meta Ads"
    'https://youtu.be/lclqlJbHQuE',
    // Caso: "Cómo pasé esta Tienda de 0 a 100 Pedidos Diarios en SOLO 4 Días"
    'https://youtu.be/lSNN0FmPROI',
  ],

  // ---- 10 · Devoluciones ----
  'devoluciones-cs/las-6-palancas-para-reducir-devoluciones': [
    // Iván Caicedo — "Así SUPERAS EL 80% DE EFECTIVIDAD de entregas"
    'https://youtu.be/XLtF3fUrdX8',
  ],
  'producto-ganador/donde-buscar-productos': [
    // Julian Cides — "Cómo encontrar productos con POCA competencia en dropshipping"
    'https://youtu.be/JNJewb7rh3A',
  ],
  'producto-ganador/los-3-tipos-de-productos-que-mejor-convierten-en': [
    // "El producto que más plata me ha dejado y por qué funcionó"
    'https://youtu.be/gOUwJt3Jq6A',
  ],
  'primer-creativo/que-formato-para-que-angulo': [
    // Despliegue y creatividad en ads (video propio, en Drive)
    'https://drive.google.com/file/d/1GS9U-vbfG6gD-2ETGONJayUklEcoTzq_/view',
  ],
  'escalado/el-valle-de-la-muerte-del-creativo': [
    // "Diversidad creativa: el método para que tus anuncios no se quemen"
    'https://youtu.be/oP75THnAHIs',
  ],
};

export function videosDeLeccion(slugModulo: string, idLeccion: string): string[] {
  return VIDEOS_LECCIONES[`${slugModulo}/${idLeccion}`] ?? [];
}
