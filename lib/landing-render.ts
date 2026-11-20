import 'server-only';
import { Liquid } from 'liquidjs';
import hero from '@/lib/landings-referencia/ionfit-hero.liquid';
import cuerpo from '@/lib/landings-referencia/ionfit-cuerpo.liquid';
import { SECCIONES, type Codigo } from '@/lib/landing-anatomia';

/**
 * Pinta la landing de referencia tal cual, sin imágenes.
 *
 * No se reescribe nada a mano: el Liquid de Juan se ejecuta con un motor de
 * Liquid de verdad y un producto de ejemplo, así que los precios, los packs, las
 * variantes y las fechas salen del mismo código que corre en Shopify. Las
 * fotos y los videos se cambian por marcadores neutros: lo que se estudia aquí
 * es la estructura, no el material.
 *
 * El resultado es un documento completo que se muestra dentro de un iframe
 * aislado (sandbox, sin acceso a la página del portal). Lleva además una capa
 * que numera cada componente y avisa al portal cuál tocó el estudiante.
 */

export const CODIGO_LANDING: Codigo = { hero, cuerpo };

const motor = new Liquid({ strictVariables: false, strictFilters: false });

// Shopify divide enteros entre enteros y devuelve un entero; liquidjs devuelve
// decimales. Sin esto, los precios salen como "$99.9.900".
motor.registerFilter('divided_by', (a: unknown, b: unknown) => {
  const x = Number(a);
  const y = Number(b);
  const r = x / y;
  return Number.isInteger(x) && Number.isInteger(y) ? Math.floor(r) : r;
});

const marcador = (tono: string, w = 800, h = 800) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tono}"/><stop offset="1" stop-color="#CBD5E1"/></linearGradient></defs>` +
      `<rect width="${w}" height="${h}" fill="url(#g)"/>` +
      `<g fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(${w / 2 - w * 0.09} ${h / 2 - w * 0.09}) scale(${(w * 0.18) / 24})">` +
      `<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.6"/><path d="m21 15-4.5-4.5L5 21"/></g></svg>`
  )}`;

motor.registerFilter('image_url', () => marcador('#E2E8F0'));
motor.registerFilter('placeholder_svg_tag', (_: unknown, clase: string) => `<img class="${clase}" alt="" src="${marcador('#E2E8F0')}">`);

const PRODUCTO = {
  title: 'Camisilla Ionfit Pro',
  price: 9990000,
  compare_at_price: 13990000,
  has_only_default_variant: false,
  // Cuatro "fotos" para que el carrusel muestre sus flechas y sus miniaturas.
  media: [{ alt: '' }, { alt: '' }, { alt: '' }, { alt: '' }],
  options_with_values: [
    { name: 'Talla', values: ['M', 'L', 'XL', 'XXL'] },
    { name: 'Color', values: ['negro', 'blanco', 'gris'] },
  ],
  selected_or_first_available_variant: { id: 1001, options: ['L', 'negro'] },
  variants: [
    { id: 1001, options: ['L', 'negro'], available: true },
    { id: 1002, options: ['L', 'blanco'], available: true },
    { id: 1003, options: ['L', 'gris'], available: true },
    { id: 1004, options: ['M', 'negro'], available: true },
    { id: 1005, options: ['XL', 'negro'], available: true },
    { id: 1006, options: ['XXL', 'negro'], available: false },
  ],
};

/** Cambia toda foto remota por el marcador y deja los videos sin fuente real. */
function sinMedios(html: string): string {
  return html
    .replace(/(<img\b[^>]*?\bsrc=")(https?:[^"]+)(")/gi, (_m, a, _src, c) => `${a}${marcador('#E2E8F0', 800, 1000)}${c}`)
    .replace(/(\bdata-src=")(https?:[^"]+)(")/gi, '$1about:blank$3');
}

const CAPA = `
(function(){
  var MAP = __MAPA__;
  var anat = true, selId = null, hoverId = null;

  var capa = document.createElement('div');
  capa.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2147483000;pointer-events:none';
  document.body.appendChild(capa);

  var css = document.createElement('style');
  css.textContent =
    '.__b{position:absolute;box-sizing:border-box;border:2px solid rgba(168,85,247,.9);background:rgba(168,85,247,.06);border-radius:8px;transition:background .15s,border-color .15s}' +
    '.__b.fx{position:fixed}' +
    '.__b.h{background:rgba(168,85,247,.16);border-color:#c084fc}' +
    '.__b.s{background:rgba(236,72,153,.15);border:3px solid #EC4899}' +
    '.__n{position:absolute;left:-2px;top:-2px;display:flex;align-items:center;gap:6px;height:22px;min-width:22px;padding:0 7px;border-radius:7px 0 7px 0;background:#7C3AED;color:#fff;font:800 11px/1 Manrope,system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.35)}' +
    '.__b.s .__n{background:#EC4899}' +
    '.__n span{display:none;font-weight:700}' +
    '.__b.h .__n span,.__b.s .__n span{display:inline}';
  document.head.appendChild(css);

  var boxes = MAP.map(function(m){
    var b = document.createElement('div');
    var n = document.createElement('div');
    n.className = '__n';
    n.appendChild(document.createTextNode(String(m.n)));
    var s = document.createElement('span');
    s.textContent = '· ' + m.nombre;
    n.appendChild(s);
    b.appendChild(n);
    capa.appendChild(b);
    return { m: m, b: b, r: null };
  });

  function medir(m){
    var lista = document.querySelectorAll(m.sel), r = null;
    for (var i = 0; i < lista.length; i++) {
      var q = lista[i].getBoundingClientRect();
      if (q.width < 2 || q.height < 2) continue;
      var l = q.left + (m.fijo ? 0 : window.pageXOffset), t = q.top + (m.fijo ? 0 : window.pageYOffset);
      if (!r) r = { l: l, t: t, r: l + q.width, b: t + q.height };
      else { r.l = Math.min(r.l, l); r.t = Math.min(r.t, t); r.r = Math.max(r.r, l + q.width); r.b = Math.max(r.b, t + q.height); }
    }
    return r;
  }

  function pintar(){
    capa.style.display = anat ? 'block' : 'none';
    if (!anat) return;
    boxes.forEach(function(o){
      var r = medir(o.m);
      if (!r || (o.m.fijo && selId !== o.m.id)) { o.b.style.display = 'none'; o.r = null; return; }
      o.r = r;
      o.b.style.display = 'block';
      o.b.style.left = r.l + 'px'; o.b.style.top = r.t + 'px';
      o.b.style.width = (r.r - r.l) + 'px'; o.b.style.height = (r.b - r.t) + 'px';
      o.b.className = '__b' + (o.m.fijo ? ' fx' : '') + (selId === o.m.id ? ' s' : (hoverId === o.m.id ? ' h' : ''));
    });
  }

  // La caja más pequeña que contiene el punto: así gana el componente, no la sección que lo envuelve.
  function bajo(x, y){
    var mejor = null, area = Infinity;
    boxes.forEach(function(o){
      if (!o.r) return;
      var q = o.b.getBoundingClientRect();
      if (x >= q.left && x <= q.right && y >= q.top && y <= q.bottom) {
        var a = q.width * q.height;
        if (a < area) { area = a; mejor = o.m.id; }
      }
    });
    return mejor;
  }

  function sticky(on){
    var s = document.getElementById('lmnStickyBar');
    if (s) s.classList.toggle('is-visible', !!on);
  }

  function ir(id){
    var o = boxes.filter(function(x){ return x.m.id === id; })[0];
    if (!o || o.m.fijo) return;
    var r = medir(o.m);
    if (r) window.scrollTo({ top: Math.max(0, r.t - 20), behavior: 'smooth' });
  }

  document.addEventListener('mousemove', function(e){
    if (!anat) return;
    var id = bajo(e.clientX, e.clientY);
    if (id !== hoverId) { hoverId = id; document.documentElement.style.cursor = id ? 'pointer' : ''; pintar(); }
  }, true);

  document.addEventListener('click', function(e){
    if (!anat) return;
    var id = bajo(e.clientX, e.clientY);
    if (!id) return;
    e.preventDefault(); e.stopPropagation();
    selId = id; sticky(id === 'barra-fija'); pintar();
    parent.postMessage({ src: 'landing', t: 'pick', id: id }, '*');
  }, true);

  window.addEventListener('message', function(e){
    var d = e.data;
    if (!d || d.src !== 'panel') return;
    if (d.t === 'modo') {
      anat = !!d.anatomia;
      if (!anat) { selId = null; hoverId = null; sticky(false); document.documentElement.style.cursor = ''; }
      pintar();
    }
    if (d.t === 'select') {
      selId = d.id || null;
      sticky(selId === 'barra-fija');
      pintar();
      if (selId) ir(selId);
    }
  });

  var raf = 0;
  function pronto(){ if (raf) return; raf = requestAnimationFrame(function(){ raf = 0; pintar(); }); }
  window.addEventListener('resize', pronto);
  window.addEventListener('scroll', pronto, { passive: true });
  window.addEventListener('load', pronto);
  if (window.ResizeObserver) new ResizeObserver(pronto).observe(document.body);
  setInterval(pintar, 500);
  pintar();
  parent.postMessage({ src: 'landing', t: 'ready' }, '*');
})();
`;

let cache: Promise<string> | null = null;

export function landingRenderizada(): Promise<string> {
  cache ??= (async () => {
    const [a, b] = await Promise.all([
      motor.parseAndRender(hero, { product: PRODUCTO }),
      motor.parseAndRender(cuerpo, { product: PRODUCTO }),
    ]);

    const mapa = JSON.stringify(
      SECCIONES.map((s) => ({ id: s.id, n: s.n, nombre: s.nombre, sel: s.sel, fijo: !!s.fijo }))
    ).replace(/</g, '\\u003c');

    return `<!doctype html>
<html lang="es"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Landing de referencia</title>
<style>
html,body{margin:0;background:#fff}
body{overflow-x:hidden}
.lm-vid{display:flex;align-items:center;justify-content:center}
.lm-vid::before{content:"";width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.14) url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>')}") center/26px no-repeat;border:1px solid rgba(255,255,255,.25)}
</style>
</head><body>
${sinMedios(a)}
${sinMedios(b)}
<script>${CAPA.replace('__MAPA__', () => mapa)}</script>
</body></html>`;
  })();
  return cache;
}
