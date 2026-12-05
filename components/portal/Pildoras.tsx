'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronDown, ExternalLink, Play } from 'lucide-react';
import { VideoPlayer } from '@/components/portal/VideoPlayer';
import { FUENTE_PILDORAS, MODULOS_PILDORAS, TOTAL_PILDORAS } from '@/lib/pildoras-data';
import { cn } from '@/lib/utils';

const CLAVE = 'g1k.pildoras.vistas';

/**
 * Las píldoras técnicas, por módulo.
 *
 * Cada una se abre en su sitio: el video solo se monta cuando alguien la abre,
 * así la página no carga quince reproductores. "Vista" se guarda en el
 * navegador — es para que no pierda la cuenta, no un registro de progreso.
 */
export function Pildoras() {
  const [vistas, setVistas] = useState<string[]>([]);
  const [abierta, setAbierta] = useState<string | null>(null);

  useEffect(() => {
    try {
      const g = localStorage.getItem(CLAVE);
      if (g) setVistas(JSON.parse(g));
    } catch {
      /* sin almacenamiento */
    }
  }, []);

  function alternarVista(num: string) {
    setVistas((actual) => {
      const nuevo = actual.includes(num) ? actual.filter((x) => x !== num) : [...actual, num];
      try {
        localStorage.setItem(CLAVE, JSON.stringify(nuevo));
      } catch {
        /* sin almacenamiento */
      }
      return nuevo;
    });
  }

  const hechas = vistas.length;

  return (
    <div>
      {/* Resumen */}
      <div className="rounded-2xl border border-light-border bg-white shadow-[0_1px_2px_rgba(20,20,60,0.05)] mb-10 flex flex-wrap items-center justify-between gap-6 p-6">
        <div className="flex items-center gap-8">
          <div>
            <p className="font-display text-[34px] font-extrabold leading-none tracking-tight text-light-text">
              {hechas}
              <span className="text-light-muted"> / {TOTAL_PILDORAS}</span>
            </p>
            <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-light-muted">
              Píldoras vistas
            </p>
          </div>
          <div className="hidden h-12 w-px bg-border sm:block" />
          <div className="hidden max-w-sm sm:block">
            <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.07]">
              <div
                className="h-full rounded-full bg-brand-purple transition-[width] duration-500"
                style={{ width: `${(hechas / TOTAL_PILDORAS) * 100}%` }}
              />
            </div>
            <p className="mt-2.5 text-[12.5px] leading-snug text-light-muted">
              No van en orden: ábrelas cuando el trabajo lo pida. Cada una dice para qué momento sirve.
            </p>
          </div>
        </div>
        <a
          href={FUENTE_PILDORAS.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-light-border bg-[#F0F0F5] px-4 py-2.5 text-[12.5px] font-bold text-light-text2 transition-colors hover:text-light-text"
        >
          {FUENTE_PILDORAS.nombre} <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="space-y-12">
        {MODULOS_PILDORAS.map((m) => {
          const hechasModulo = m.pildoras.filter((p) => vistas.includes(p.num)).length;
          return (
            <section key={m.id}>
              <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[13px] text-brand-purple">{m.numero}</span>
                  <div>
                    <h2 className="font-display text-[22px] font-extrabold tracking-[-0.025em] text-light-text">
                      {m.titulo}
                    </h2>
                    <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-light-muted">{m.nota}</p>
                    {m.fuente && (
                      <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wider text-light-muted">
                        Fuente · {m.fuente}
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-light-muted">
                  {hechasModulo} de {m.pildoras.length}
                </span>
              </header>

              <div className="divide-y divide-light-border overflow-hidden rounded-2xl border border-light-border bg-white shadow-[0_1px_2px_rgba(20,20,60,0.05)]">
                {m.pildoras.map((p) => {
                  const abierto = abierta === p.num;
                  const vista = vistas.includes(p.num);
                  return (
                    <div key={p.num}>
                      <button
                        type="button"
                        onClick={() => setAbierta(abierto ? null : p.num)}
                        aria-expanded={abierto}
                        className={cn(
                          'flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.02]',
                          abierto && 'bg-black/[0.02]'
                        )}
                      >
                        <span
                          className={cn(
                            'mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border',
                            vista
                              ? 'border-brand-success/40 bg-brand-success/10 text-brand-success'
                              : 'border-light-border bg-[#F0F0F5] text-light-muted'
                          )}
                        >
                          {vista ? <Check className="h-4 w-4" /> : <Play className="h-3.5 w-3.5" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14.5px] font-bold leading-snug text-light-text">{p.titulo}</span>
                          <span className="mt-1 block text-[12.5px] leading-snug text-light-muted">
                            {p.canal ? `${p.canal} · ${p.duracion} · ` : ''}
                            {p.cuando}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            'mt-1.5 h-4 w-4 flex-shrink-0 text-light-muted transition-transform',
                            abierto && 'rotate-180'
                          )}
                        />
                      </button>

                      {abierto && (
                        <div className="grid gap-6 border-t border-border bg-[#FAFAFC] px-5 py-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                          <div>
                            <VideoPlayer url={p.video} titulo={p.titulo} />
                            <button
                              type="button"
                              onClick={() => alternarVista(p.num)}
                              aria-pressed={vista}
                              className={cn(
                                'mt-4 flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[13px] font-bold transition-colors',
                                vista
                                  ? 'border-brand-success/40 bg-brand-success/10 text-brand-success'
                                  : 'border-light-border bg-[#F0F0F5] text-light-text2 hover:text-light-text'
                              )}
                            >
                              <Check className="h-4 w-4" />
                              {vista ? 'Vista' : 'Marcar como vista'}
                            </button>
                          </div>
                          <div>
                            {p.canal && (
                              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-light-muted">
                                {p.canal}
                                {p.duracion ? ` · ${p.duracion}` : ''}
                              </p>
                            )}
                            <p className={cn('text-[14px] leading-relaxed text-light-text', p.canal && 'mt-2')}>
                              {p.resumen ?? p.cuando}
                            </p>
                            {p.aprenderas && (
                              <h3 className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-brand-purple">
                                Qué te llevas
                              </h3>
                            )}
                            <ul className="mt-3 space-y-2.5">
                              {(p.aprenderas ?? []).map((a) => (
                                <li
                                  key={a}
                                  className="flex gap-2.5 text-[13.5px] leading-snug text-light-text2"
                                >
                                  <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-purple" />
                                  {a}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-12 text-center text-[12px] leading-relaxed text-light-muted">
        Material de terceros, con crédito a su fuente. Los módulos 01 a 03 son de {FUENTE_PILDORAS.nombre}, publicadas en{' '}
        <a
          href={FUENTE_PILDORAS.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-light-text"
        >
          aprende.josehuila.com
        </a>
        .
      </p>
    </div>
  );
}
