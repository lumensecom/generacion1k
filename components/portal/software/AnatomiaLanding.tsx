'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  Layers,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import {
  CAMPOS,
  DATOS_VACIOS,
  GRUPOS,
  SECCIONES,
  promptCompleto,
  promptSeccion,
  referenciaDe,
  type Codigo,
  type DatosProducto,
} from '@/lib/landing-anatomia';
import { cn } from '@/lib/utils';

/**
 * La landing de referencia, pintada sin fotos, con cada componente señalado.
 *
 * Izquierda: la landing real corriendo dentro de un teléfono. Derecha: lo que
 * el estudiante hace con ella — tocar cualquier parte y recibir el prompt para
 * que Claude o Gemini escriban ese mismo componente para su producto.
 *
 * El teléfono y el panel se hablan por postMessage. La landing vive en un
 * iframe con sandbox, sin acceso a nada del portal: lo único que sale de ahí es
 * "tocaron el componente X".
 */

const COMPLETA = 'completa' as const;
type Seleccion = typeof COMPLETA | string;

const CLAVE_DATOS = 'g1k.landing.datos';

export function AnatomiaLanding({ srcDoc, codigo }: { srcDoc: string; codigo: Codigo }) {
  const marco = useRef<HTMLIFrameElement>(null);
  const [sel, setSel] = useState<Seleccion>(COMPLETA);
  const [anatomia, setAnatomia] = useState(true);
  const [datos, setDatos] = useState<DatosProducto>(DATOS_VACIOS);

  // Lo que el estudiante escribió se queda en su navegador: es una comodidad,
  // no un dato. Si el almacenamiento falla, todo sigue funcionando.
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE_DATOS);
      if (guardado) setDatos({ ...DATOS_VACIOS, ...JSON.parse(guardado) });
    } catch {
      /* sin almacenamiento */
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos));
    } catch {
      /* sin almacenamiento */
    }
  }, [datos]);

  const enviar = useCallback((msg: Record<string, unknown>) => {
    marco.current?.contentWindow?.postMessage({ src: 'panel', ...msg }, '*');
  }, []);

  // El teléfono avisa cuando está listo y cuando tocan un componente.
  useEffect(() => {
    function alMensaje(e: MessageEvent) {
      if (e.source !== marco.current?.contentWindow) return;
      const d = e.data;
      if (!d || d.src !== 'landing') return;
      if (d.t === 'pick' && typeof d.id === 'string') setSel(d.id);
    }
    window.addEventListener('message', alMensaje);
    return () => window.removeEventListener('message', alMensaje);
  }, []);

  // Cada cambio de modo o de selección se refleja en el teléfono.
  useEffect(() => {
    enviar({ t: 'modo', anatomia });
  }, [anatomia, enviar]);
  useEffect(() => {
    enviar({ t: 'select', id: sel === COMPLETA ? null : sel });
  }, [sel, enviar]);

  const seccion = SECCIONES.find((s) => s.id === sel) ?? null;

  const prompt = useMemo(
    () => (seccion ? promptSeccion(seccion, datos, codigo) : promptCompleto(datos, codigo)),
    [seccion, datos, codigo]
  );

  function elegir(id: Seleccion) {
    setSel(id);
    if (!anatomia) setAnatomia(true);
  }

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-10">
        {/* ───────── El teléfono ───────── */}
        <div className="lg:sticky lg:top-[72px] lg:self-start">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="inline-flex rounded-lg border border-border bg-bg-card p-1">
              <Modo activo={anatomia} onClick={() => setAnatomia(true)} icono={Layers}>
                Anatomía
              </Modo>
              <Modo activo={!anatomia} onClick={() => setAnatomia(false)} icono={MousePointerClick}>
                Probar
              </Modo>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Sin imágenes · 20 componentes
            </span>
          </div>

          <div className="mx-auto w-full max-w-[420px] rounded-[44px] border border-border-strong bg-[#0B0B10] p-[10px] shadow-raised">
            <div
              className="relative overflow-hidden rounded-[34px] bg-white"
              style={{ height: 'min(780px, calc(100vh - 190px))', minHeight: 520 }}
            >
              <iframe
                ref={marco}
                title="Landing de referencia"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                onLoad={() => {
                  enviar({ t: 'modo', anatomia });
                  enviar({ t: 'select', id: sel === COMPLETA ? null : sel });
                }}
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <p className="mt-4 text-center text-[12.5px] leading-relaxed text-text-muted">
            {anatomia
              ? 'Toca cualquier parte de la landing: te sale el prompt para generarla.'
              : 'Modo prueba: la landing responde como en una tienda real.'}
          </p>
        </div>

        {/* ───────── El panel ───────── */}
        <div className="min-w-0">
          <Selector sel={sel} onElegir={elegir} />

          <div className="mt-6 space-y-5">
            {seccion ? <CabeceraSeccion id={seccion.id} /> : <CabeceraCompleta />}

            <FormularioProducto datos={datos} onCambio={setDatos} />

            <PanelPrompt
              texto={prompt}
              titulo={seccion ? `Prompt · ${seccion.nombre}` : 'Prompt · Landing completa'}
            />

            {seccion && <CodigoReferencia id={seccion.id} codigo={codigo} />}
          </div>
        </div>
      </div>

      <CodigoCompleto codigo={codigo} />
    </div>
  );
}

// ───────────────────────── Piezas ─────────────────────────

function Modo({
  activo,
  onClick,
  icono: Icono,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  icono: typeof Layers;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={cn(
        'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-bold transition-colors',
        activo ? 'bg-bg-raised text-white shadow-card' : 'text-text-muted hover:text-white'
      )}
    >
      <Icono className="h-3.5 w-3.5" /> {children}
    </button>
  );
}

function Selector({ sel, onElegir }: { sel: Seleccion; onElegir: (id: Seleccion) => void }) {
  return (
    <div className="surface p-4 sm:p-5">
      <button
        type="button"
        onClick={() => onElegir(COMPLETA)}
        aria-pressed={sel === COMPLETA}
        className={cn(
          'flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors',
          sel === COMPLETA
            ? 'border-brand-purple/60 bg-brand-purple/10'
            : 'border-border bg-bg-secondary hover:border-border-strong'
        )}
      >
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-purple text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[14.5px] font-extrabold tracking-tight">
            La landing completa
          </span>
          <span className="block text-[12.5px] text-text-muted">
            Un solo prompt que arma los dos bloques para tu producto.
          </span>
        </span>
      </button>

      <div className="mt-5 space-y-5">
        {GRUPOS.map((g) => (
          <div key={g.id}>
            <div className="mb-2.5 flex items-baseline justify-between gap-3">
              <h3 className="whitespace-nowrap font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-text-secondary">
                {g.titulo}
              </h3>
              <span className="hidden truncate text-[11.5px] text-text-muted sm:block">{g.nota}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SECCIONES.filter((s) => s.bloque === g.id).map((s) => {
                const activa = sel === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onElegir(s.id)}
                    aria-pressed={activa}
                    className={cn(
                      'flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors',
                      activa
                        ? 'border-brand-pink/60 bg-brand-pink/10 text-white'
                        : 'border-border bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-white'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-[18px] min-w-[18px] items-center justify-center rounded px-1 font-mono text-[10px] font-bold',
                        activa ? 'bg-brand-pink text-white' : 'bg-white/[0.07] text-text-muted'
                      )}
                    >
                      {s.n}
                    </span>
                    {s.nombre}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CabeceraSeccion({ id }: { id: string }) {
  const s = SECCIONES.find((x) => x.id === id);
  if (!s) return null;
  const grupo = GRUPOS.find((g) => g.id === s.bloque);

  return (
    <div className="surface p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-brand-pink px-1.5 font-mono text-[11px] font-bold text-white">
          {s.n}
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-text-muted">
          {grupo?.titulo}
        </span>
      </div>
      <h2 className="mt-3 font-display text-[24px] font-extrabold leading-tight tracking-[-0.025em]">
        {s.nombre}
      </h2>
      <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-text-secondary">{s.queHace}</p>

      <div className="mt-6 grid gap-6 border-t border-border pt-5 md:grid-cols-[1.35fr_1fr]">
        <div>
          <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-brand-success">
            Por qué funciona
          </h3>
          <ul className="mt-3 space-y-2.5">
            {s.porQueFunciona.map((x) => (
              <li key={x} className="flex gap-2.5 text-[13.5px] leading-snug text-text-secondary">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-success" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-brand-yellow">
            Qué cambias en tu producto
          </h3>
          <ul className="mt-3 space-y-2.5">
            {s.adapta.map((x) => (
              <li key={x} className="flex gap-2.5 text-[13.5px] leading-snug text-text-secondary">
                <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-yellow" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CabeceraCompleta() {
  const pasos = [
    ['Cuéntale tu producto', 'Llena los campos de abajo. Con más detalle, mejor copy.'],
    ['Copia el prompt', 'Y ábrelo en Claude o en Gemini, en un chat nuevo.'],
    ['Adjunta tus fotos', 'Para que lea el color, el material y el contexto real.'],
    ['Pega los dos bloques', 'En Shopify: el primero arriba del formulario, el segundo debajo.'],
  ];
  return (
    <div className="surface p-6">
      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-brand-purpleLight">
        Landing completa
      </span>
      <h2 className="mt-3 font-display text-[24px] font-extrabold leading-tight tracking-[-0.025em]">
        Veinte componentes, dos bloques, un prompt
      </h2>
      <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-text-secondary">
        Esta es la landing que está vendiendo hoy. El prompt lleva su código completo adentro: la IA
        no inventa la estructura, solo la rellena con tu producto. Si prefieres ir pieza por pieza,
        toca un componente en el teléfono.
      </p>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2">
        {pasos.map(([t, d], i) => (
          <li key={t} className="flex gap-3 rounded-lg border border-border bg-bg-secondary p-3.5">
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-white/[0.07] font-mono text-[11px] font-bold text-text-secondary">
              {i + 1}
            </span>
            <span>
              <span className="block text-[13.5px] font-bold">{t}</span>
              <span className="block text-[12.5px] leading-snug text-text-muted">{d}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FormularioProducto({
  datos,
  onCambio,
}: {
  datos: DatosProducto;
  onCambio: (d: DatosProducto) => void;
}) {
  const [abierto, setAbierto] = useState(true);
  const llenos = CAMPOS.filter((c) => datos[c.id].trim()).length;

  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <span>
          <span className="block font-display text-[15px] font-extrabold tracking-tight">
            Tu producto
          </span>
          <span className="block text-[12.5px] text-text-muted">
            {llenos === 0
              ? 'Opcional, pero cambia por completo lo que te devuelve la IA.'
              : `${llenos} de ${CAMPOS.length} campos llenos · se guardan en este navegador`}
          </span>
        </span>
        <ChevronDown
          className={cn('h-4 w-4 flex-shrink-0 text-text-muted transition-transform', abierto && 'rotate-180')}
        />
      </button>

      {abierto && (
        <div className="grid gap-4 border-t border-border p-5 sm:grid-cols-2">
          {CAMPOS.map((c) => {
            const comun =
              'mt-1.5 w-full rounded-lg border border-border bg-bg-secondary px-3 py-2.5 text-[13.5px] text-white placeholder:text-text-muted/60 focus:border-brand-purple/70 focus:outline-none';
            return (
              <label key={c.id} className={cn('block', c.largo && 'sm:col-span-2')}>
                <span className="block text-[12.5px] font-bold">{c.etiqueta}</span>
                <span className="block text-[11.5px] leading-snug text-text-muted">{c.ayuda}</span>
                {c.largo ? (
                  <textarea
                    value={datos[c.id]}
                    onChange={(e) => onCambio({ ...datos, [c.id]: e.target.value })}
                    placeholder={`Ej: ${c.ejemplo}`}
                    rows={2}
                    className={cn(comun, 'resize-y')}
                  />
                ) : (
                  <input
                    value={datos[c.id]}
                    onChange={(e) => onCambio({ ...datos, [c.id]: e.target.value })}
                    placeholder={`Ej: ${c.ejemplo}`}
                    className={comun}
                  />
                )}
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

function PanelPrompt({ texto, titulo }: { texto: string; titulo: string }) {
  const [copiado, setCopiado] = useState(false);
  const palabras = useMemo(() => texto.split(/\s+/).filter(Boolean).length, [texto]);

  async function alCopiar() {
    if (await copiar(texto)) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } else {
      toast.error('No se pudo copiar. Selecciona el texto a mano.');
    }
  }

  // Se copia primero y se abre la IA después: la ventana nueva ya encuentra el
  // prompt en el portapapeles. window.open va dentro del clic para que el
  // navegador no lo bloquee como ventana emergente.
  function abrirEn(nombre: string, url: string) {
    void copiar(texto);
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success(`Prompt copiado. Pégalo en ${nombre}.`);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-purple/40 bg-bg-card shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <h3 className="flex items-center gap-2 font-display text-[15px] font-extrabold tracking-tight">
            <Sparkles className="h-4 w-4 text-brand-purpleLight" /> {titulo}
          </h3>
          <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-text-muted">
            {palabras.toLocaleString('es-CO')} palabras · listo para pegar
          </p>
        </div>
        <button
          type="button"
          onClick={alCopiar}
          className="flex items-center gap-2 rounded-lg bg-brand-yellow px-4 py-2.5 text-[13px] font-extrabold text-black transition-colors hover:bg-brand-yellowHover"
        >
          {copiado ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copiado ? 'Copiado' : 'Copiar prompt'}
        </button>
      </div>

      <pre className="max-h-[360px] overflow-auto whitespace-pre-wrap break-words bg-[#0B0B10] px-5 py-4 font-mono text-[11.5px] leading-[1.7] text-[#C9D1D9]">
        {texto}
      </pre>

      <div className="flex flex-wrap items-center gap-2 border-t border-border bg-bg-secondary px-5 py-3.5">
        <span className="mr-1 text-[12px] text-text-muted">Úsalo con</span>
        <button
          type="button"
          onClick={() => abrirEn('Claude', 'https://claude.ai/new')}
          className="flex items-center gap-1.5 rounded-lg border border-border-strong bg-bg-raised px-3 py-2 text-[12.5px] font-bold transition-colors hover:border-brand-purpleLight/60"
        >
          Claude <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
        </button>
        <button
          type="button"
          onClick={() => abrirEn('Gemini', 'https://gemini.google.com/app')}
          className="flex items-center gap-1.5 rounded-lg border border-border-strong bg-bg-raised px-3 py-2 text-[12.5px] font-bold transition-colors hover:border-brand-purpleLight/60"
        >
          Gemini <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
        </button>
        <span className="text-[11.5px] text-text-muted">Copia y abre un chat nuevo. Pega con Ctrl/Cmd + V.</span>
      </div>
    </div>
  );
}

function CodigoReferencia({ id, codigo }: { id: string; codigo: Codigo }) {
  const [abierto, setAbierto] = useState(false);
  const s = SECCIONES.find((x) => x.id === id);
  const ref = useMemo(() => (s ? referenciaDe(s, codigo) : null), [s, codigo]);
  if (!s || !ref) return null;

  const piezas = [
    { etiqueta: 'HTML / Liquid', lang: 'liquid', texto: [ref.liquid, ref.html].filter(Boolean).join('\n\n') },
    { etiqueta: 'CSS', lang: 'css', texto: ref.css },
    { etiqueta: 'JavaScript', lang: 'javascript', texto: ref.js },
  ].filter((p) => p.texto);

  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <span className="flex items-center gap-2.5">
          <Code2 className="h-4 w-4 text-brand-cyan" />
          <span>
            <span className="block font-display text-[15px] font-extrabold tracking-tight">
              El código de este componente
            </span>
            <span className="block text-[12.5px] text-text-muted">
              Exactamente lo que va dentro del prompt como referencia.
            </span>
          </span>
        </span>
        <ChevronDown
          className={cn('h-4 w-4 flex-shrink-0 text-text-muted transition-transform', abierto && 'rotate-180')}
        />
      </button>
      {abierto && (
        <div className="space-y-px border-t border-border bg-border">
          {piezas.map((p) => (
            <BloqueCodigo key={p.etiqueta} etiqueta={p.etiqueta} texto={p.texto} alto="max-h-[320px]" />
          ))}
        </div>
      )}
    </div>
  );
}

function BloqueCodigo({ etiqueta, texto, alto }: { etiqueta: string; texto: string; alto: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <div className="bg-[#0B0B10]">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">{etiqueta}</span>
        <button
          type="button"
          onClick={async () => {
            if (await copiar(texto)) {
              setCopiado(true);
              setTimeout(() => setCopiado(false), 2000);
            }
          }}
          className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-text-muted transition-colors hover:text-white"
        >
          {copiado ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copiado ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className={cn('overflow-auto px-4 py-3.5 font-mono text-[11.5px] leading-[1.65] text-[#C9D1D9]', alto)}>
        <code>{texto}</code>
      </pre>
    </div>
  );
}

function CodigoCompleto({ codigo }: { codigo: Codigo }) {
  const archivos = [
    {
      id: 'ionfit-hero',
      nombre: 'Bloque 1 · Parte superior',
      donde: 'Va arriba del formulario de pedido',
      texto: codigo.hero,
    },
    {
      id: 'ionfit-cuerpo',
      nombre: 'Bloque 2 · Cuerpo de la página',
      donde: 'Va debajo del formulario de pedido',
      texto: codigo.cuerpo,
    },
  ];
  const [abierto, setAbierto] = useState<string | null>(null);

  return (
    <section className="mt-14">
      <div className="mb-5">
        <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-brand-cyan">
          <Code2 className="h-3.5 w-3.5" /> Código real
        </span>
        <h2 className="mt-3 font-display text-[24px] font-extrabold tracking-[-0.025em]">
          Los dos archivos completos
        </h2>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-text-secondary">
          No es una plantilla: es el código que está corriendo en la tienda. Cópialo para estudiarlo,
          o úsalo como referencia en el prompt de la landing completa.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {archivos.map((a) => {
          const lineas = a.texto.split('\n').length;
          const ver = abierto === a.id;
          return (
            <div key={a.id} className={cn('surface overflow-hidden', ver && 'md:col-span-2')}>
              <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="font-display text-[15.5px] font-extrabold tracking-tight">{a.nombre}</h3>
                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wider text-text-muted">
                    {a.donde} · liquid · {lineas} líneas
                  </p>
                </div>
                <div className="flex flex-shrink-0 gap-2">
                  <AccionArchivo
                    icono={Copy}
                    etiqueta="Copiar"
                    onClick={async () => {
                      if (await copiar(a.texto)) toast.success('Código copiado.');
                      else toast.error('No se pudo copiar.');
                    }}
                  />
                  <AccionArchivo
                    icono={Download}
                    etiqueta="Bajar"
                    onClick={() => {
                      const url = URL.createObjectURL(new Blob([a.texto], { type: 'text/plain' }));
                      const el = document.createElement('a');
                      el.href = url;
                      el.download = `${a.id}.liquid`;
                      el.click();
                      URL.revokeObjectURL(url);
                    }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAbierto(ver ? null : a.id)}
                aria-expanded={ver}
                className="flex w-full items-center gap-2 border-t border-border px-5 py-3 text-[13px] font-bold text-brand-cyan transition-colors hover:text-white"
              >
                <ChevronDown className={cn('h-4 w-4 transition-transform', ver && 'rotate-180')} />
                {ver ? 'Ocultar el código' : 'Ver el código completo'}
              </button>
              {ver && (
                <pre className="max-h-[560px] overflow-auto border-t border-border bg-[#0B0B10] px-4 py-4 font-mono text-[11.5px] leading-[1.65] text-[#C9D1D9]">
                  <code>{a.texto}</code>
                </pre>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AccionArchivo({
  icono: Icono,
  etiqueta,
  onClick,
}: {
  icono: typeof Copy;
  etiqueta: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-lg border border-border bg-bg-secondary px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-text-secondary transition-colors hover:border-border-strong hover:text-white"
    >
      <Icono className="h-3 w-3" /> {etiqueta}
    </button>
  );
}
