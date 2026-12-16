'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Tag } from 'lucide-react';
import { toast } from 'sonner';
import { VideoPlayer } from '@/components/portal/VideoPlayer';
import { idYoutube } from '@/lib/mentalidad-data';
import type { ModuloVideos as Config } from '@/lib/modulos-videos';
import { cn } from '@/lib/utils';

/**
 * Un módulo de consulta hecho de video, con su herramienta destacada si la
 * tiene. Lo que el estudiante marca como visto se queda en su navegador: es una
 * ayuda para no perder la cuenta, no un registro de progreso.
 */
export function ModuloVideos({ config }: { config: Config }) {
  const clave = `g1k.modulo.${config.slug}.vistos`;
  const [vistos, setVistos] = useState<string[]>([]);

  useEffect(() => {
    try {
      const g = localStorage.getItem(clave);
      if (g) setVistos(JSON.parse(g));
    } catch {
      /* sin almacenamiento */
    }
  }, [clave]);

  function marcar(id: string) {
    setVistos((actual) => {
      const nuevo = actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id];
      try {
        localStorage.setItem(clave, JSON.stringify(nuevo));
      } catch {
        /* sin almacenamiento */
      }
      return nuevo;
    });
  }

  const todos = config.secciones.flatMap((s) => s.videos);
  const hechos = todos.filter((v) => vistos.includes(idYoutube(v.url) ?? v.url)).length;
  let numero = 0;

  return (
    <div className="space-y-10">
      {/* Portada */}
      <section
        className="relative overflow-hidden rounded-3xl border bg-bg-card px-7 py-10 shadow-card sm:px-12 sm:py-14"
        style={{ borderColor: `${config.color}40` }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(80% 100% at 0% 0%, ${config.color}26, transparent 62%), radial-gradient(60% 80% at 100% 100%, rgba(124,58,237,0.14), transparent 62%)`,
          }}
        />
        <div className="relative">
          <span
            className="inline-flex items-center rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em]"
            style={{ borderColor: `${config.color}55`, backgroundColor: `${config.color}14`, color: config.color }}
          >
            {config.etiqueta}
          </span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[44px]">
            {config.titular}
          </h2>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-text-secondary">{config.bajada}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            <div>
              <p className="font-display text-[32px] font-extrabold leading-none tracking-tight">
                {hechos}
                <span className="text-text-muted"> / {todos.length}</span>
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-text-muted">
                Videos vistos
              </p>
            </div>
            <div className="min-w-[200px] flex-1">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-[width] duration-500"
                  style={{ width: `${todos.length ? (hechos / todos.length) * 100 : 0}%`, backgroundColor: config.color }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {config.app && <Herramienta app={config.app} color={config.color} />}

      {config.ruta && (
        <ol className="grid gap-3 sm:grid-cols-3">
          {config.ruta.map((p, i) => (
            <li key={p.titulo} className="rounded-xl border border-border bg-bg-card p-4 shadow-card">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-bold text-white"
                style={{ backgroundColor: config.color }}
              >
                {i + 1}
              </span>
              <p className="mt-3 text-[14px] font-bold">{p.titulo}</p>
              <p className="mt-1 text-[12.5px] leading-snug text-text-muted">{p.texto}</p>
            </li>
          ))}
        </ol>
      )}

      {/* Videos */}
      <div className="space-y-12">
        {config.secciones.map((s) => (
          <section key={s.titulo}>
            <header className="mb-5 border-b border-border pb-4">
              <h3 className="font-display text-[20px] font-extrabold tracking-[-0.02em]">{s.titulo}</h3>
              <p className="mt-1 text-[13.5px] text-text-muted">{s.nota}</p>
            </header>

            <div className="space-y-10">
              {s.videos.map((v) => {
                numero += 1;
                const id = idYoutube(v.url) ?? v.url;
                const visto = vistos.includes(id);
                return (
                  <article key={id} className="space-y-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-display text-[15px] font-extrabold',
                          visto
                            ? 'border-brand-success/50 bg-brand-success/15 text-brand-success'
                            : 'border-border-strong bg-bg-raised text-text-secondary'
                        )}
                      >
                        {visto ? <Check className="h-5 w-5" /> : numero}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-text-muted">
                          {[v.etiqueta, v.canal, v.duracion].filter(Boolean).join(' · ')}
                        </p>
                        <h4 className="mt-1 font-display text-[17px] font-extrabold leading-snug tracking-tight sm:text-[19px]">
                          {v.titulo}
                        </h4>
                        <p className="mt-1.5 text-[13.5px] leading-snug text-text-secondary">{v.porQue}</p>
                      </div>
                    </div>

                    <VideoPlayer url={v.url} titulo={v.titulo} />

                    <button
                      type="button"
                      onClick={() => marcar(id)}
                      aria-pressed={visto}
                      className={cn(
                        'flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[13px] font-bold transition-colors',
                        visto
                          ? 'border-brand-success/40 bg-brand-success/10 text-brand-success'
                          : 'border-border-strong bg-bg-raised text-text-secondary hover:text-white'
                      )}
                    >
                      <Check className="h-4 w-4" />
                      {visto ? 'Visto' : 'Marcar como visto'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/** La herramienta destacada: enlace directo y, si lo hay, el código de descuento. */
function Herramienta({ app, color }: { app: NonNullable<Config['app']>; color: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar(texto: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      toast.error('No se pudo copiar. Escríbelo a mano.');
    }
  }

  return (
    <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-2xl border border-border bg-bg-card p-6 shadow-card sm:p-7">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-text-muted">
          La herramienta
        </span>
        <h3 className="mt-2 font-display text-[24px] font-extrabold tracking-[-0.025em]">{app.nombre}</h3>

        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {app.incluye.map((x) => (
            <li key={x} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-text-secondary">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color }} />
              {x}
            </li>
          ))}
        </ul>

        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[14px] font-extrabold text-black transition-opacity hover:opacity-90"
          style={{ backgroundColor: color }}
        >
          {app.texto} <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {app.cupon && (
        <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-brand-yellow/50 bg-brand-yellow/[0.06] p-6 sm:p-7">
          {/* Las dos muescas del cupón. */}
          <span aria-hidden className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-bg-primary" />
          <span aria-hidden className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-bg-primary" />

          <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-brand-yellow">
            <Tag className="h-3.5 w-3.5" /> Código de descuento
          </span>
          <p className="mt-3 font-display text-[44px] font-extrabold leading-none tracking-[0.06em] text-white">
            {app.cupon.codigo}
          </p>
          <p className="mt-3 text-[13.5px] leading-snug text-text-secondary">{app.cupon.texto}</p>
          <button
            type="button"
            onClick={() => copiar(app.cupon!.codigo)}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-2.5 text-[13px] font-bold text-brand-yellow transition-colors hover:bg-brand-yellow/20"
          >
            {copiado ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiado ? 'Copiado' : 'Copiar código'}
          </button>
        </div>
      )}
    </section>
  );
}
