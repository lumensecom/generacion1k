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

  const contenido = (
    <RevealCard
      variant={theme}
      delay={delay}
      hover={!locked}
      className={cn('group relative h-full overflow-hidden p-0', locked && 'opacity-70')}
    >
      {/* La franja de color propia de cada módulo. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ backgroundColor: locked ? '#8A8A96' : acento }} />

      <div className="flex h-full flex-col p-6 pt-7">
        <div className="flex items-center justify-between gap-3">
          <span
            className="flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 font-mono text-[13px] font-bold"
            style={
              locked
                ? undefined
                : { color: acento, borderColor: `${acento}55`, backgroundColor: `${acento}14` }
            }
          >
            {String(index).padStart(2, '0')}
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider',
              light ? meta.light : meta.dark
            )}
          >
            <Icon className="h-3 w-3" />
            {meta.label}
          </span>
        </div>

        <h3
          className={cn(
            'mt-5 font-display text-[18px] font-extrabold leading-snug tracking-[-0.02em]',
            light && 'text-light-text'
          )}
        >
          {m.title}
        </h3>
        {m.subtitle && (
          <p className={cn('mt-1.5 text-[13.5px] leading-relaxed', light ? 'text-light-text2' : 'text-text-secondary')}>
            {m.subtitle}
          </p>
        )}

        <div className="mt-auto pt-5">
          {locked ? (
            <p className={cn('flex items-start gap-2 text-[12.5px] leading-snug', light ? 'text-light-muted' : 'text-text-muted')}>
              <Lock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              {bloqueadoPor ? `Se abre al aprobar «${bloqueadoPor}»` : 'Todavía no está disponible'}
            </p>
          ) : (
            <>
              {totalLecciones > 0 && (
                <div className="mb-3">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className={cn('text-[11.5px]', light ? 'text-light-text2' : 'text-text-muted')}>
                      {leccionesHechas} de {totalLecciones} lecciones
                    </span>
                    <span className="font-mono text-[11.5px] font-bold" style={{ color: light ? undefined : acento }}>
                      {pct}%
                    </span>
                  </div>
                  <div className={cn('h-1.5 overflow-hidden rounded-full', light ? 'bg-black/[0.07]' : 'bg-white/[0.07]')}>
                    <div
                      className="h-full rounded-full transition-[width] duration-500"
                      style={{ width: `${pct}%`, backgroundColor: acento }}
                    />
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 text-[11.5px] font-medium',
                    light ? 'text-light-muted' : 'text-text-muted'
                  )}
                >
                  {conTest ? (
                    <>
                      <ClipboardCheck className="h-3.5 w-3.5" /> Con test
                    </>
                  ) : (
                    <>
                      <BookMarked className="h-3.5 w-3.5" /> Consulta
                    </>
                  )}
                </span>
                <ArrowUpRight
                  className={cn(
                    'h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                    light ? 'text-light-muted' : 'text-text-muted'
                  )}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </RevealCard>
  );

  if (locked) {
    return <div className="cursor-not-allowed">{contenido}</div>;
  }

  return (
    <Link href={`/portal/modulos/${m.slug}`} className="block h-full">
      {contenido}
    </Link>
  );
}
