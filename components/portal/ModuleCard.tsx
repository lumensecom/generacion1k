import Link from 'next/link';
import { ArrowUpRight, BookMarked, CheckCircle2, Lock, PlayCircle, Circle, ClipboardCheck } from 'lucide-react';
import { RevealCard } from '@/components/animated/RevealCard';
import { cn } from '@/lib/utils';
import type { ModuleRow } from '@/lib/types';

type ModuleStatus = 'locked' | 'available' | 'in_progress' | 'completed';

function statusOf(unlocked: boolean, videoWatched: boolean, completed: boolean): ModuleStatus {
  if (!unlocked) return 'locked';
  if (completed) return 'completed';
  if (videoWatched) return 'in_progress';
  return 'available';
}

const ESTADO: Record<
  ModuleStatus,
  { label: string; icon: typeof Circle; dark: string; light: string }
> = {
  locked: {
    label: 'Bloqueado',
    icon: Lock,
    dark: 'border-white/10 bg-white/[0.04] text-text-muted',
    light: 'border-black/10 bg-black/[0.04] text-light-muted',
  },
  available: {
    label: 'Disponible',
    icon: Circle,
    dark: 'border-brand-purple/40 bg-brand-purple/10 text-brand-purpleLight',
    light: 'border-brand-purple/25 bg-brand-purple/10 text-brand-purple',
  },
  in_progress: {
    label: 'En progreso',
    icon: PlayCircle,
    dark: 'border-brand-yellow/40 bg-brand-yellow/10 text-brand-yellow',
    light: 'border-amber-500/30 bg-amber-500/10 text-amber-700',
  },
  completed: {
    label: 'Completado',
    icon: CheckCircle2,
    dark: 'border-brand-success/40 bg-brand-success/10 text-brand-success',
    light: 'border-emerald-600/25 bg-emerald-500/10 text-emerald-700',
  },
};

export function ModuleCard({
  module: m,
  index,
  videoWatched,
  completed,
  leccionesHechas = 0,
  totalLecciones = 0,
  unlocked = !m.is_locked,
  delay = 0,
  theme = 'dark',
  acento = '#7C3AED',
  conTest = true,
  bloqueadoPor,
}: {
  module: ModuleRow;
  index: number;
  videoWatched: boolean;
  completed: boolean;
  leccionesHechas?: number;
  totalLecciones?: number;
  /** Bloqueo secuencial + override manual del admin. Por defecto respeta solo is_locked. */
  unlocked?: boolean;
  delay?: number;
  theme?: 'dark' | 'light';
  /** Color propio del módulo. */
  acento?: string;
  /** false en los módulos de consulta (sin test que aprobar). */
  conTest?: boolean;
  /** Título del módulo cuyo test falta para abrir este. */
  bloqueadoPor?: string;
}) {
  const light = theme === 'light';
  const pct = totalLecciones === 0 ? 0 : Math.round((leccionesHechas / totalLecciones) * 100);
  const status = statusOf(unlocked, videoWatched, completed);
  const meta = ESTADO[status];
  const Icon = meta.icon;
  const locked = status === 'locked';

  const cta =
    status === 'locked'
      ? 'Bloqueado'
      : status === 'completed'
        ? 'Repasar'
        : status === 'in_progress'
          ? 'Continuar'
          : 'Empezar';

  // Una fila por módulo, en lista vertical numerada: se ven muchos de un
  // vistazo y se recorre de arriba abajo, como el temario de un curso.
  const contenido = (
    <RevealCard
      variant={theme}
      delay={delay}
      hover={!locked}
      className={cn('group relative overflow-hidden p-0', locked && 'opacity-75')}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: locked ? '#8A8A96' : acento }}
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3.5 pl-5 pr-4 sm:flex-nowrap">
        {/* Número */}
        <span
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border font-display text-[19px] font-extrabold"
          style={
            locked
              ? undefined
              : { color: acento, borderColor: `${acento}55`, backgroundColor: `${acento}14` }
          }
        >
          {locked ? <Lock className="h-[18px] w-[18px] opacity-60" /> : index}
        </span>

        {/* Título y descripción */}
        <div className="min-w-0 flex-1 basis-[55%] sm:basis-auto">
          <h3
            className={cn(
              'font-display text-[16px] font-extrabold leading-snug tracking-[-0.015em]',
              light && 'text-light-text'
            )}
          >
            {m.title}
          </h3>
          <p
            className={cn(
              'mt-0.5 line-clamp-1 text-[12.5px] leading-snug',
              light ? 'text-light-text2' : 'text-text-muted'
            )}
          >
            {locked
              ? bloqueadoPor
                ? `Se abre al aprobar «${bloqueadoPor}»`
                : 'Todavía no está disponible'
              : m.subtitle}
          </p>
        </div>

        {/* Tipo y progreso */}
        <div className="hidden w-[150px] flex-shrink-0 md:block">
          {!locked && totalLecciones > 0 ? (
            <>
              <div className="mb-1 flex items-baseline justify-between">
                <span className={cn('text-[11px]', light ? 'text-light-text2' : 'text-text-muted')}>
                  {leccionesHechas}/{totalLecciones} lecciones
                </span>
                <span className="font-mono text-[11px] font-bold" style={{ color: light ? undefined : acento }}>
                  {pct}%
                </span>
              </div>
              <div className={cn('h-1.5 overflow-hidden rounded-full', light ? 'bg-black/[0.07]' : 'bg-white/[0.07]')}>
                <div
                  className="h-full rounded-full transition-[width] duration-500"
                  style={{ width: `${pct}%`, backgroundColor: acento }}
                />
              </div>
            </>
          ) : (
            <span
              className={cn(
                'inline-flex items-center gap-1.5 text-[11.5px] font-medium',
                light ? 'text-light-muted' : 'text-text-muted'
              )}
            >
              {conTest ? (
                <>
                  <ClipboardCheck className="h-3.5 w-3.5" /> Lecciones + test
                </>
              ) : (
                <>
                  <BookMarked className="h-3.5 w-3.5" /> Consulta
                </>
              )}
            </span>
          )}
        </div>

        {/* Estado */}
        <span
          className={cn(
            'hidden flex-shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider lg:inline-flex',
            light ? meta.light : meta.dark
          )}
        >
          <Icon className="h-3 w-3" />
          {meta.label}
        </span>

        {/* Botón */}
        <span
          className={cn(
            'ml-auto inline-flex w-[112px] flex-shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-[13px] font-extrabold transition-colors',
            locked
              ? light
                ? 'bg-black/[0.06] text-light-muted'
                : 'bg-white/[0.06] text-text-muted'
              : 'group-hover:brightness-110'
          )}
          style={locked ? undefined : { backgroundColor: light ? '#0A0A0D' : acento, color: light ? '#fff' : '#08080B' }}
        >
          {cta}
          {!locked && <ArrowUpRight className="h-3.5 w-3.5" />}
        </span>
      </div>
    </RevealCard>
  );

  if (locked) {
    return <div className="cursor-not-allowed">{contenido}</div>;
  }

  return (
    <Link href={`/portal/modulos/${m.slug}`} className="block">
      {contenido}
    </Link>
  );
}
