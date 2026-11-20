'use client';

import { useEffect, useState } from 'react';
import {
  Compass,
  PlayCircle,
  BookOpen,
  PenLine,
  Clock,
  Quote,
  ArrowRight,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { VideoPlayer } from '@/components/portal/VideoPlayer';
import { cn } from '@/lib/utils';
import { PRINCIPIOS, LIBROS, ACTIVIDADES, VIDEOS_MENTALIDAD, idYoutube } from '@/lib/mentalidad-data';

/**
 * El módulo de mentalidad, con su propia cara.
 *
 * No usa las cuatro pestañas del resto (Teoría / Video / Práctica / Test)
 * porque no se consume igual: los demás módulos se leen una vez y se
 * ejecutan; a este se vuelve el día que algo sale mal. Por eso son cuatro
 * entradas visitables en cualquier orden, y ninguna bloquea a otra.
 *
 * El oro y la serif solo viven aquí. Es el único sitio del portal donde el
 * contenido no es una instrucción, y el cambio de tipografía avisa de eso
 * antes de leer una palabra.
 */

const CLAVE_VISTOS = 'g1k.mentalidad.vistos';

const PESTANAS = [
  { id: 'videos', label: 'Videos', icon: PlayCircle },
  { id: 'principios', label: 'Principios', icon: Compass },
  { id: 'libros', label: 'Libros', icon: BookOpen },
  { id: 'actividades', label: 'Actividades', icon: PenLine },
] as const;

type Pestana = (typeof PESTANAS)[number]['id'];

export function MentalidadGanadora({ videos }: { videos: string[] }) {
  const [tab, setTab] = useState<Pestana>('videos');
  const [vistos, setVistos] = useState<string[]>([]);

  // Qué videos marcó como vistos. Se guarda en su navegador: es una ayuda para
  // que no pierda la cuenta, no un registro de progreso.
  useEffect(() => {
    try {
      const g = localStorage.getItem(CLAVE_VISTOS);
      if (g) setVistos(JSON.parse(g));
    } catch {
      /* sin almacenamiento */
    }
  }, []);

  function marcar(id: string) {
    setVistos((actual) => {
      const nuevo = actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id];
      try {
        localStorage.setItem(CLAVE_VISTOS, JSON.stringify(nuevo));
      } catch {
        /* sin almacenamiento */
      }
      return nuevo;
    });
  }

  const ids = videos.map((v) => idYoutube(v) ?? v);
  const hechos = ids.filter((id) => vistos.includes(id)).length;
  const completo = videos.length > 0 && hechos === videos.length;

  return (
    <div>
      {/* Portada */}
      <div className="relative overflow-hidden rounded-3xl border border-brand-yellow/25 bg-bg-card px-7 py-12 shadow-card sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_110%_at_0%_0%,rgba(245,158,11,0.13),transparent_60%),radial-gradient(70%_90%_at_100%_100%,rgba(124,58,237,0.16),transparent_62%)]"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-md border border-brand-yellow/40 bg-brand-yellow/10 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-yellow">
            <AlertTriangle className="h-3.5 w-3.5" /> Obligatorio · Formación de mentalidad
          </span>
          <h2 className="mt-5 max-w-3xl font-serif text-3xl italic leading-[1.12] text-white sm:text-[48px]">
            Primero la cabeza. Después la tienda.
          </h2>
          <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-text-secondary">
            Casi nadie abandona este negocio porque no sepa montar una tienda. Abandona en la semana
            tres o seis, cuando ya gastó, ya trabajó y todavía no ve nada. Lo que decide si sigues
            ahí es lo que crees, no lo que sabes. Por eso esto va antes que todo lo demás.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            <div>
              <p className="font-display text-[34px] font-extrabold leading-none tracking-tight text-white">
                {hechos}
                <span className="text-text-muted"> / {videos.length || 4}</span>
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-text-muted">
                Videos obligatorios vistos
              </p>
            </div>
            <div className="min-w-[200px] flex-1">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-brand-yellow transition-[width] duration-500"
                  style={{ width: `${videos.length ? (hechos / videos.length) * 100 : 0}%` }}
                />
              </div>
              <p className="mt-2.5 text-[12.5px] text-text-muted">
                {completo
                  ? 'Listo. Ahora los principios: es lo que vas a releer cuando todo se complique.'
                  : 'Los cuatro, en orden, antes de seguir con el resto del programa.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pestañas */}
      <div className="mt-8 flex flex-wrap gap-1.5 rounded-xl border border-border bg-bg-card p-1.5">
        {PESTANAS.map((p) => {
          const activa = tab === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setTab(p.id)}
              aria-pressed={activa}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-[13.5px] font-bold transition-colors',
                activa ? 'bg-brand-yellow text-black' : 'text-text-secondary hover:text-white'
              )}
            >
              <p.icon className="h-4 w-4" /> {p.label}
              {p.id === 'videos' && (
                <span
                  className={cn(
                    'rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider',
                    activa ? 'bg-black/15 text-black' : 'bg-brand-yellow/15 text-brand-yellow'
                  )}
                >
                  Obligatorio
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {tab === 'principios' && (
          <div className="space-y-5">
            {PRINCIPIOS.map((p) => (
              <article
                key={p.n}
                className="rounded-2xl border border-border bg-bg-card p-6 transition-colors hover:border-brand-yellow/30 sm:p-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-[34px] italic leading-none text-brand-yellow/50">
                    {String(p.n).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight">
                    {p.titulo}
                  </h3>
                </div>

                <p className="mt-5 flex gap-3 font-serif text-[19px] italic leading-snug text-white">
                  <Quote className="mt-1 h-4 w-4 shrink-0 text-brand-yellow/60" />
                  {p.frase}
                </p>

                <p className="mt-5 text-[14.5px] leading-relaxed text-text-secondary">{p.cuerpo}</p>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-brand-yellow">
                    En la práctica
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-white">{p.enLaPractica}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === 'videos' && (
          <div>
            {videos.length > 0 ? (
              <div className="space-y-8">
                <div className="flex gap-3 rounded-xl border border-brand-yellow/30 bg-brand-yellow/[0.06] px-5 py-4">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" />
                  <p className="text-[14px] leading-relaxed text-text-secondary">
                    <strong className="text-white">Esto no se salta.</strong> Míralos completos y en
                    este orden, con calma, sin el teléfono en la mano. Cuando termines uno,
                    márcalo como visto.
                  </p>
                </div>

                {videos.map((v, i) => {
                  const id = idYoutube(v) ?? v;
                  const meta = VIDEOS_MENTALIDAD[id];
                  const visto = vistos.includes(id);
                  return (
                    <article key={v} className="space-y-4">
                      <div className="flex items-start gap-4">
                        <span
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-serif text-[22px] italic',
                            visto
                              ? 'border-brand-success/50 bg-brand-success/15 text-brand-success'
                              : 'border-brand-yellow/40 bg-brand-yellow/10 text-brand-yellow'
                          )}
                        >
                          {visto ? <Check className="h-5 w-5" /> : i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-text-muted">
                            Video {i + 1} de {videos.length}
                            {meta ? ` · ${meta.canal}` : ''}
                          </p>
                          <h3 className="mt-1 font-display text-[19px] font-extrabold leading-snug tracking-tight sm:text-[21px]">
                            {meta?.titulo ?? 'Mentalidad'}
                          </h3>
                        </div>
                      </div>

                      <VideoPlayer url={v} titulo={meta?.titulo ?? 'Mentalidad'} />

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

                {completo && (
                  <button
                    type="button"
                    onClick={() => setTab('principios')}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-brand-yellow/40 bg-brand-yellow px-6 py-4 text-left text-black transition-colors hover:bg-brand-yellowHover"
                  >
                    <span>
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-black/60">
                        Los cuatro, vistos
                      </span>
                      <span className="block font-display text-[17px] font-extrabold tracking-tight">
                        Sigue con los seis principios
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-bg-card/50 px-6 py-16 text-center">
                <PlayCircle className="mx-auto h-7 w-7 text-text-muted" />
                <p className="mt-4 font-display text-[16px] font-extrabold">
                  Juan está eligiendo los videos
                </p>
                <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-text-muted">
                  Mientras tanto, los principios y las actividades son lo que de verdad mueve esto.
                </p>
              </div>
            )}
          </div>
        )}

        {tab === 'libros' && (
          <div className="space-y-4">
            <p className="text-[14.5px] leading-relaxed text-text-secondary">
              Seis, no sesenta. Y en este orden: si solo vas a leer uno, que sea el primero.
            </p>
            {LIBROS.map((l, i) => (
              <article
                key={l.titulo}
                className={cn(
                  'rounded-2xl border p-6',
                  i === 0 ? 'border-brand-yellow/30 bg-brand-yellow/[0.05]' : 'border-border bg-bg-card'
                )}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-serif text-xl italic text-white">{l.titulo}</h3>
                  <span className="text-[13px] text-text-muted">{l.autor}</span>
                  {i === 0 && (
                    <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-black">
                      empieza aquí
                    </span>
                  )}
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">{l.porQue}</p>
                <p className="mt-3 flex items-center gap-2 text-[13px] text-brand-yellow">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" /> {l.paraCuando}
                </p>
              </article>
            ))}
          </div>
        )}

        {tab === 'actividades' && (
          <div className="space-y-5">
            {ACTIVIDADES.map((a) => (
              <article key={a.n} className="rounded-2xl border border-border bg-bg-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-yellow font-mono text-[14px] font-extrabold text-black">
                    {a.n}
                  </span>
                  <h3 className="font-display text-lg font-extrabold tracking-tight">{a.titulo}</h3>
                  <span className="ml-auto flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-mono text-[11px] text-text-muted">
                    <Clock className="h-3 w-3" /> {a.duracion}
                  </span>
                </div>

                <p className="mt-4 text-[13px] text-brand-yellow">Cuándo: {a.cuando}</p>

                <ol className="mt-5 space-y-2.5">
                  {a.pasos.map((paso, j) => (
                    <li key={j} className="flex gap-3 text-[14px] leading-relaxed text-text-secondary">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/[0.07] font-mono text-[11px] text-text-muted">
                        {j + 1}
                      </span>
                      {paso}
                    </li>
                  ))}
                </ol>

                <div className="mt-6 rounded-xl border border-border bg-bg-secondary/60 p-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-text-muted">
                    Por qué funciona
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-text-secondary">
                    {a.porQueFunciona}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
