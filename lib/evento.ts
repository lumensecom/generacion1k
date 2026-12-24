/**
 * La llamada abierta de Navidad. Todo lo que muestra la tarjeta de regalo sale
 * de aquí: para el próximo evento se cambia solo este archivo.
 */
export const EVENTO = {
  nombre: 'Masterclass de Navidad',
  /** 25 de diciembre de 2026, 12:00 m en Bogotá (UTC-5). */
  inicio: '2026-12-25T17:00:00Z',
  fin: '2026-12-25T18:00:00Z',
  cuando: 'Viernes 25 de diciembre · 12:00 m (hora Colombia)',
  enlace: 'https://meet.jit.si/ECOM-Masterclass25DIC',
  /** El mismo enlace de la prueba de Shopify que usa la presentación de Juan. */
  shopify:
    'https://www.shopify.com/co/prueba-gratis?irclickid=SJBTfXyHcxycRQ8XiUR0jxPdUkuWk1SH-RycRg0&irgwc=1&partner=6157929&affpt=excluded&utm_channel=affiliates&utm_source=6157929-impact&utm_medium=cpa&iradid=1061744',
};

export const FASES = [
  {
    titulo: 'La cabeza',
    detalle: 'El ciclo del emprendedor: por qué casi todos se rinden y cómo no ser uno de ellos.',
  },
  {
    titulo: 'La venta',
    detalle: 'De un problema real a un producto, y cómo anunciarlo para que lo compren.',
  },
  {
    titulo: 'El crecimiento',
    detalle: 'Meta o TikTok, los números para ser rentable y cómo convertirlo en marca.',
  },
];

export const PREPARACION = [
  { id: 'compu', titulo: 'Computador cargado', detalle: 'Con su cargador a la mano. Mejor que el celular: vas a seguir pasos en pantalla.' },
  { id: 'chrome', titulo: 'Google Chrome instalado', detalle: 'Actualizado, y con buen internet.' },
  { id: 'audio', titulo: 'Audífonos y un lugar tranquilo', detalle: 'Entra 5 minutos antes para probar el audio.' },
  { id: 'gmail', titulo: 'Un Gmail nuevo para tu negocio', detalle: 'No uses el personal.' },
  { id: 'shopify', titulo: 'Tu tienda de Shopify', detalle: 'Créala con el botón de la prueba, usando ese Gmail.' },
  { id: 'redes', titulo: 'TikTok y WhatsApp Business', detalle: 'Con las cuentas del negocio.' },
  { id: 'notas', titulo: 'Libreta y 3 ideas de producto', detalle: 'Pensadas desde un problema que hayas visto.' },
];
