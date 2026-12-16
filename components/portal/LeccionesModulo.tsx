'use client';

import { useState, useTransition, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, ListChecks, PenLine, Play } from 'lucide-react';
import { marcarLeccion } from '@/app/portal/modulos/actions';
import { TheoryRendererV2 } from '@/components/portal/TheoryRendererV2';
import { VideoPlayer } from '@/components/portal/VideoPlayer';
import { cn } from '@/lib/utils';
import { progresoDeLecciones, type Leccion } from '@/lib/lecciones';

/**
 * El módulo por dentro, en lecciones.
 *
 * Antes la teoría era un muro largo del que no se sabía cuánto faltaba. Ahora
 * es una lista de cosas concretas que se marcan una a una, con el porcentaje
 * arriba — que es lo único que de verdad contesta "¿cuánto llevo?".
 *
 * En escritorio la lista vive al lado y no se pierde de vista; en móvil va
 * arriba y al abrir una lección se sube el contenido.
 */
export function LeccionesModulo({
  slug,
  lecciones,
  vistasIniciales,
  accentColor,
}: {
  slug: string;
  lecciones: Leccion[];
  vistasIniciales: string[];
  accentColor: string;
}) {
  const [vistas, setVistas] = useState<string[]>(vistasIniciales);
  const [abierta, setAbierta] = useState(lecciones[0]?.id ?? '');
  const [pending, start] = useTransition();
  const [listaAbierta, setListaAbierta] = useState(false);

  const pct = useMemo(() => progresoDeLecciones(lecciones, vistas), [lecciones, vistas]);
  const indice = lecciones.findIndex((l) => l.id === abierta);
  const leccion = lecciones[indice] ?? lecciones[0];
  const siguiente = lecciones[indice + 1] ?? null;

  function alternar(id: string, vista: boolean) {
    // Optimista: marcar una lección tiene que sentirse instantáneo.
    setVistas((v) => (vista ? [...new Set([...v, id])] : v.filter((x) => x !== id)));
    start(async () => {
      const r = await marcarLeccion(slug, id, vista);
      if (r?.lecciones) setVistas(r.lecciones);
    });
  }

  const anterior = lecciones[indice - 1] ?? null;

  function irA(id: string) {
    setAbierta(id);
    setListaAbierta(false);
    document.getElementById('leccion-actual')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function completarYSeguir() {
    if (leccion && !vistas.includes(leccion.id)) alternar(leccion.id, true);
    if (siguiente) {
      setAbierta(siguiente.id);
      document.getElementById('leccion-actual')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (lecciones.length === 0) return null;

  const hechas = lecciones.filter((l) => vistas.includes(l.id)).length;
  const marcada = leccion ? vistas.includes(leccion.id) : false;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-2xl border border-border bg-bg-card shadow-card">
          {/* Cabecera: en móvil es el botón que despliega la lista. */}
          <button
            type="button"
            onClick={() => setListaAbierta((v) => !v)}
            aria-expanded={listaAbierta}
            className="flex w-full items-center gap-3 px-5 py-4 text-left lg:pointer-events-none"
          >
            <span
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
            >
              <ListChecks className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[14.5px] font-extrabold tracking-tight">
                Contenido del módulo
              </span>
              <span className="block text-[12px] text-text-muted">
                {hechas} de {lecciones.length} lecciones · {pct}%
              </span>
            </span>
            <ChevronDown
              className={cn(
                'h-5 w-5 flex-shrink-0 text-text-secondary transition-transform lg:hidden',
                listaAbierta && 'rotate-180'
              )}
            />
          </button>

          <div className="px-5 pb-1">
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{ width: `${pct}%`, backgroundColor: accentColor }}
              />
            </div>
          </div>

          <ol className={cn('space-y-1 p-3', listaAbierta ? 'block' : 'hidden lg:block')}>
            {lecciones.map((l, i) => {
              const hecha = vistas.includes(l.id);
              const activa = l.id === leccion?.id;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => irA(l.id)}
                    aria-current={activa ? 'step' : undefined}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors',
                      activa ? 'text-white' : 'border-transparent text-text-secondary hover:bg-white/[0.05] hover:text-white'
                    )}
                    style={
                      activa
                        ? { backgroundColor: `${accentColor}26`, borderColor: `${accentColor}66` }
                        : undefined
                    }
                  >
                    <span className="flex w-6 flex-shrink-0 items-center justify-center text-[17px] leading-none">
                      {l.emoji ?? <span className="font-mono text-[12px] font-bold text-text-muted">{i + 1}</span>}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn('block text-[13.5px] leading-snug', activa ? 'font-bold' : 'font-medium')}>
                        {l.titulo}
                      </span>
                      {(l.videos.length > 0 || l.porEscribir) && (
                        <span className="mt-0.5 flex items-center gap-1 text-[11px] text-text-muted">
                          {l.porEscribir ? (
                            <>
                              <PenLine className="h-3 w-3" /> Por escribir
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" /> Con video
                            </>
                          )}
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border',
                        hecha ? 'border-brand-success bg-brand-success text-black' : 'border-white/20 text-transparent'
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <div id="leccion-actual" className="min-w-0 scroll-mt-24">
        {leccion && (
          <>
            <div className="mb-6 rounded-2xl border border-border bg-bg-card p-6 shadow-card">
              <span
                className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em]"
                style={{ color: accentColor }}
              >
                Lección {indice + 1} de {lecciones.length}
              </span>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h2 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.025em]">
                  {leccion.emoji ? `${leccion.emoji} ` : ''}
                  {leccion.titulo}
                </h2>
                {!leccion.porEscribir && (
                  <button
                    type="button"
                    onClick={() => alternar(leccion.id, !marcada)}
                    disabled={pending}
                    aria-label={marcada ? 'Desmarcar lección' : 'Marcar lección como vista'}
                    title={marcada ? 'Vista' : 'Marcar como vista'}
                    className={cn(
                      'mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                      marcada
                        ? 'border-brand-success bg-brand-success text-black'
                        : 'border-white/25 text-white/30 hover:border-brand-success hover:text-brand-success'
                    )}
                  >
                    <Check className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            {leccion.porEscribir ? (
              <div className="rounded-2xl border border-dashed border-border bg-bg-card/60 px-6 py-12 text-center">
                <PenLine className="mx-auto h-6 w-6 text-text-muted" />
                <p className="mt-3 font-display text-[15px] font-bold">Juan está escribiendo esta lección</p>
                <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-relaxed text-text-muted">
                  Sigue con la siguiente — esta no te bloquea, y no cuenta para el porcentaje del
                  módulo hasta que tenga contenido.
                </p>
              </div>
            ) : (
              <>
                {leccion.videos.length > 0 && (
                  <div className="mb-6 space-y-4">
                    {leccion.videos.map((v) => (
                      <VideoPlayer key={v} url={v} titulo={leccion.titulo} />
                    ))}
                    <p className="text-[12px] leading-relaxed text-text-muted">
                      {leccion.videos.length > 1 ? 'Videos de apoyo' : 'Video de apoyo'} de otros
                      creadores, escogidos por Juan. La clase suya sobre esto está en grabación.
                    </p>
                  </div>
                )}
                {leccion.bloques.length > 0 && (
                  <TheoryRendererV2 blocks={leccion.bloques} accentColor={accentColor} />
                )}
              </>
            )}

            {/* La barra de acciones: qué hacer ahora, sin tener que adivinar. */}
            <div className="mt-8 rounded-2xl border border-border bg-bg-card p-4 shadow-card sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => anterior && irA(anterior.id)}
                  disabled={!anterior}
                  className="btn-secondary"
                >
                  <ArrowLeft className="h-4 w-4" /> Anterior
                </button>

                <div className="flex flex-col gap-3 sm:flex-row">
                  {!leccion.porEscribir && marcada && (
                    <button
                      type="button"
                      onClick={() => alternar(leccion.id, false)}
                      disabled={pending}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-success/40 bg-brand-success/10 px-4 py-3 text-[13.5px] font-bold text-brand-success transition-colors hover:bg-brand-success/20"
                    >
                      <Check className="h-4 w-4" /> Lección completada · Desmarcar
                    </button>
                  )}

                  {siguiente ? (
                    <button
                      type="button"
                      onClick={completarYSeguir}
                      disabled={pending}
                      className="btn-primary"
                    >
                      {marcada || leccion.porEscribir ? 'Siguiente lección' : 'Marcar como vista y seguir'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : !marcada && !leccion.porEscribir ? (
                    <button
                      type="button"
                      onClick={() => alternar(leccion.id, true)}
                      disabled={pending}
                      className="btn-primary"
                    >
                      <Check className="h-4 w-4" /> Marcar como vista
                    </button>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-1.5 px-2 py-3 text-[13.5px] font-semibold text-brand-success">
                      <Check className="h-4 w-4" />
                      {pct === 100 ? 'Terminaste la teoría. Sigue con la pestaña Práctica' : 'Última lección'}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </div>
              {siguiente && (
                <p className="mt-3 text-[12px] text-text-muted">
                  Sigue: {siguiente.emoji ?? ''} {siguiente.titulo}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
