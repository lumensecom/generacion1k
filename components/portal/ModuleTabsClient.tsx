'use client';

import { useEffect, useRef, useState, useTransition, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Download,
  Link2,
  PlayCircle,
  Rocket,
  Video as VideoIcon,
} from 'lucide-react';
import { TabPanel } from '@/components/animated/TabsAnimated';
import { InteractiveChecklist } from '@/components/animated/InteractiveChecklist';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { TheoryRenderer } from '@/components/portal/TheoryRenderer';
import { TheoryRendererV2 } from '@/components/portal/TheoryRendererV2';
import { TestFlow } from '@/components/portal/TestFlow';
import { markVideoWatched, togglePracticeItem, saveNotes, markModuleCompleted } from '@/app/portal/modulos/actions';
import type { ModuleResource, ModuleRow, StudentProgress, TestAttemptRow, TheoryBlock } from '@/lib/types';
import type { ModuleContent } from '@/lib/modules-content';
import { VideoPlayer, puedeMedirProgreso } from '@/components/portal/VideoPlayer';
import { LeccionesModulo } from '@/components/portal/LeccionesModulo';
import { leccionesDe, progresoDeLecciones } from '@/lib/lecciones';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export function ModuleTabsClient({
  module: mod,
  content,
  resources,
  progress,
  latestAttempt,
  prevSlug,
  nextSlug,
}: {
  module: ModuleRow;
  content: ModuleContent | null;
  resources: ModuleResource[];
  progress: StudentProgress | null;
  latestAttempt: TestAttemptRow | null;
  prevSlug: string | null;
  nextSlug: string | null;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [tab, setTab] = useState('intro');
  const [videoWatched, setVideoWatched] = useState(Boolean(progress?.video_watched));
  const [avance, setAvance] = useState(0);
  const [checked, setChecked] = useState<Set<number>>(
    new Set(((progress?.practice_checked_items as unknown as number[]) ?? []))
  );
  const [completed, setCompleted] = useState(Boolean(progress?.module_completed));
  const [notes, setNotes] = useState(progress?.student_notes ?? '');
  const [retaking, setRetaking] = useState(!latestAttempt);
  const notesTimer = useRef<ReturnType<typeof setTimeout>>();

  const accentColor = content?.accentColor ?? '#7C3AED';
  const checklist = content?.practiceChecklist ?? ((mod.practice_checklist as unknown as string[]) ?? []);
  // El video propio (Cloudinary) manda; loom_url solo queda por si algún
  // módulo viejo todavía lo tenía cargado.
  const urlVideo = mod.video_url ?? mod.loom_url;
  // Con Bunny y Cloudinary se sabe cuánto lleva visto; con YouTube o Loom no,
  // y ahí el botón manual sigue siendo la única forma de marcarlo.
  const mideAvance = puedeMedirProgreso(urlVideo);
  // Las lecciones salen de los encabezados del módulo, o de su lista propia
  // si la declara (ver lib/lecciones.ts).
  const lecciones = useMemo(() => leccionesDe(content), [content]);
  const legacyTheoryBlocks = (mod.theory_content as unknown as TheoryBlock[]) ?? [];

  function handleNotesChange(value: string) {
    setNotes(value);
    if (notesTimer.current) clearTimeout(notesTimer.current);
    notesTimer.current = setTimeout(() => {
      startTransition(async () => {
        await saveNotes(mod.slug, value);
      });
    }, 900);
  }

  useEffect(() => () => notesTimer.current && clearTimeout(notesTimer.current), []);

  // Se da por visto al 90%: el final suele ser la despedida, y exigir el
  // 100% deja sin marcar a quien cierre unos segundos antes.
  //
  // El guardia es una ref y no el estado: onTimeUpdate dispara unas cuatro
  // veces por segundo y setVideoWatched no se refleja hasta el siguiente
  // render, así que mirando el estado se dispararían varias llamadas
  // seguidas a la acción y otras tantas líneas de actividad duplicadas.
  const marcando = useRef(false);
  function alAvanzar(fraccion: number) {
    setAvance(fraccion);
    if (fraccion >= 0.9 && !marcando.current && !videoWatched) handleMarkVideo();
  }

  function handleMarkVideo() {
    if (marcando.current) return;
    marcando.current = true;
    setVideoWatched(true);
    startTransition(async () => {
      const r = await markVideoWatched(mod.slug);
      // Si no se pudo guardar, la marca vuelve atrás: dejarla puesta le haría
      // creer que ya está hecho cuando el progreso real sigue sin moverse.
      if (r?.error) {
        marcando.current = false;
        setVideoWatched(false);
        toast.error(r.error);
      }
    });
  }

  function handleToggleItem(idx: number) {
    const next = new Set(checked);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    setChecked(next);
    startTransition(async () => {
      const result = await togglePracticeItem(mod.slug, idx, checklist.length);
      if (result?.practiceCompleted) toast.success('¡Práctica completada!');
    });
  }

  function handleComplete() {
    setCompleted(true);
    startTransition(async () => {
      await markModuleCompleted(mod.slug);
      toast.success('Módulo marcado como completado');
      if (nextSlug) router.push(`/portal/modulos/${nextSlug}`);
    });
  }

  // Los pasos del módulo, en el orden en que se recorren, con una marca cuando
  // ya están hechos. Es lo que dice "voy por aquí" de un vistazo.
  const leccionesPct = progresoDeLecciones(lecciones, (progress?.lessons_done as string[] | null) ?? []);
  const pasos: { value: string; label: string; icon: React.ReactNode; hecho: boolean }[] = [
    { value: 'intro', label: 'Introducción', icon: <Rocket className="h-4 w-4" />, hecho: false },
    { value: 'teoria', label: 'Lecciones', icon: <BookOpen className="h-4 w-4" />, hecho: lecciones.length > 0 && leccionesPct === 100 },
    // La pestaña solo existe si hay un video cargado. Las clases de Juan ya no
    // se anuncian aquí: la explicación vive en Lecciones, y los videos de apoyo
    // de otros van dentro de su lección.
    ...(urlVideo ? [{ value: 'video', label: 'Video', icon: <VideoIcon className="h-4 w-4" />, hecho: videoWatched }] : []),
    { value: 'practica', label: 'Práctica', icon: <ClipboardCheck className="h-4 w-4" />, hecho: checklist.length > 0 && checked.size >= checklist.length },
    ...(content ? [{ value: 'test', label: 'Test', icon: <CheckCircle2 className="h-4 w-4" />, hecho: Boolean(latestAttempt?.passed) }] : []),
    { value: 'recursos', label: 'Recursos', icon: <FileText className="h-4 w-4" />, hecho: false },
  ];

  return (
    <div>
      <nav aria-label="Pasos del módulo" className="mb-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ol className="flex min-w-max items-stretch gap-2 rounded-2xl border border-border bg-bg-card p-2 shadow-card">
          {pasos.map((p, i) => {
            const activo = tab === p.value;
            return (
              <li key={p.value} className="flex-1">
                <button
                  type="button"
                  onClick={() => setTab(p.value)}
                  aria-current={activo ? 'step' : undefined}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors',
                    activo ? 'text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]' : 'text-text-secondary hover:bg-white/[0.05] hover:text-white'
                  )}
                  style={activo ? { background: `linear-gradient(180deg, ${accentColor}, ${accentColor}CC)` } : undefined}
                >
                  <span
                    className={cn(
                      'flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border text-[12px] font-extrabold',
                      p.hecho
                        ? 'border-brand-success bg-brand-success text-black'
                        : activo
                          ? 'border-white/40 bg-white/15 text-white'
                          : 'border-white/15 text-text-muted'
                    )}
                  >
                    {p.hecho ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className="flex items-center gap-2 whitespace-nowrap text-[13.5px] font-bold">
                    {p.icon}
                    {p.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <TabPanel value="intro" active={tab}>
        <div className="rounded-2xl border border-border bg-bg-card p-8 text-center sm:p-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-text-muted">
            Antes de empezar
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            {content?.introLine1 ?? mod.title}
          </h2>
          {content?.introLine2 && <p className="mt-3 text-text-secondary">{content.introLine2}</p>}
          <Button type="button" size="lg" className="mt-8" onClick={() => setTab('teoria')}>
            Comenzar el módulo
          </Button>
        </div>
      </TabPanel>

      <TabPanel value="teoria" active={tab}>
        {lecciones.length > 0 ? (
          <LeccionesModulo
            slug={mod.slug}
            lecciones={lecciones}
            vistasIniciales={(progress?.lessons_done as string[] | null) ?? []}
            accentColor={accentColor}
          />
        ) : content ? (
          <TheoryRendererV2 blocks={content.theory} accentColor={accentColor} />
        ) : (
          <TheoryRenderer blocks={legacyTheoryBlocks} />
        )}
      </TabPanel>

      <TabPanel value="video" active={tab}>
        <VideoPlayer
          url={urlVideo}
          titulo={mod.title}
          onProgreso={mideAvance ? alAvanzar : undefined}
        />

        {mideAvance && !videoWatched && (
          <div className="mt-4">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-brand-purpleLight transition-[width] duration-300"
                style={{ width: `${Math.round(avance * 100)}%` }}
              />
            </div>
            <p className="mt-2 text-[12.5px] text-text-muted">
              {avance > 0
                ? `Llevas ${Math.round(avance * 100)}%. Se marca solo al llegar al final.`
                : 'Se marca solo cuando termines el video.'}
            </p>
          </div>
        )}

        {mideAvance ? (
          videoWatched && (
            <p className="mt-5 flex items-center gap-2 text-[13.5px] font-semibold text-brand-success">
              <CheckCircle2 className="h-4 w-4" /> Video visto
            </p>
          )
        ) : (
          <Button
            type="button"
            variant={videoWatched ? 'subtle' : 'primary'}
            className="mt-5"
            onClick={handleMarkVideo}
            disabled={videoWatched || pending}
          >
            {videoWatched ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-brand-success" /> Video visto
              </>
            ) : (
              <>
                <PlayCircle className="h-4 w-4" /> Marcar video como visto
              </>
            )}
          </Button>
        )}

        <div className="mt-8">
          <p className="mb-2 text-sm font-bold text-text-secondary">Tus notas (privadas, solo tú y Juan)</p>
          <Textarea
            value={notes}
            onChange={(e) => handleNotesChange(e.target.value)}
            placeholder="Escribe lo que quieras recordar de este módulo…"
          />
        </div>
      </TabPanel>

      <TabPanel value="practica" active={tab}>
        {checklist.length === 0 ? (
          <p className="text-sm text-text-secondary">Este módulo todavía no tiene práctica asignada.</p>
        ) : (
          <InteractiveChecklist items={checklist} checked={checked} onToggle={handleToggleItem} accentColor={accentColor} />
        )}
      </TabPanel>

      {content && (
        <TabPanel value="test" active={tab}>
          {!retaking && latestAttempt ? (
            <div className="rounded-2xl border border-border bg-bg-card p-8 text-center">
              <div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-4 font-mono text-lg font-medium text-white"
                style={{ borderColor: latestAttempt.passed ? '#10B981' : accentColor }}
              >
                {latestAttempt.score}/{latestAttempt.total_questions}
              </div>
              <h3 className="font-display text-xl font-extrabold text-white">
                {latestAttempt.passed ? 'Ya aprobaste este test' : 'Todavía no aprobaste este test'}
              </h3>
              <p className="mt-2 text-sm text-text-secondary">
                Intento #{latestAttempt.attempt_number} ·{' '}
                {new Date(latestAttempt.completed_at).toLocaleDateString('es-CO', { day: '2-digit', month: 'short' })}
              </p>
              <Button type="button" variant="ghost" className="mt-6" onClick={() => setRetaking(true)}>
                Volver a intentar
              </Button>
            </div>
          ) : (
            <TestFlow
              slug={mod.slug}
              questions={content.test}
              accentColor={accentColor}
              nextSlug={nextSlug}
              onReviewTheory={() => setTab('teoria')}
              intentosPrevios={latestAttempt?.attempt_number ?? 0}
            />
          )}
        </TabPanel>
      )}

      <TabPanel value="recursos" active={tab}>
        {resources.length === 0 ? (
          <p className="text-sm text-text-secondary">Todavía no hay recursos para este módulo.</p>
        ) : (
          <div className="space-y-3">
            {resources.map((r) => (
              <a
                key={r.id}
                href={r.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-bg-card px-5 py-4 transition-colors hover:border-brand-purple/40"
              >
                <span className="flex items-center gap-3 text-sm font-semibold">
                  {r.file_type === 'link' ? (
                    <Link2 className="h-4 w-4 text-brand-purpleLight" />
                  ) : (
                    <FileText className="h-4 w-4 text-brand-purpleLight" />
                  )}
                  {r.name}
                </span>
                <Download className="h-4 w-4 text-text-muted" />
              </a>
            ))}
          </div>
        )}
      </TabPanel>

      <div className="mt-12 flex items-center justify-between gap-4 border-t border-border pt-8">
        {prevSlug ? (
          <Link href={`/portal/modulos/${prevSlug}`}>
            <Button type="button" variant="ghost">
              ← Módulo anterior
            </Button>
          </Link>
        ) : (
          <span />
        )}

        <Button type="button" onClick={handleComplete} disabled={completed || pending} size="lg">
          {completed ? 'Completado ✓' : nextSlug ? 'Marcar completado y continuar →' : 'Marcar completado'}
        </Button>
      </div>
    </div>
  );
}
