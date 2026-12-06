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
        ? 'Repasar módulo'
        : status === 'in_progress'
          ? 'Continuar'
          : 'Empezar módulo';

  const contenido = (
    <RevealCard
      variant={theme}
      delay={delay}
      hover={!locked}
      className={cn('group relative flex h-full flex-col overflow-hidden p-0', locked && 'opacity-80')}
    >
      {/* Portada: el color del módulo, su número y el estado. */}
      <div
        className="relative h-[220px] overflow-hidden"
        style={{
          background: locked
            ? 'linear-gradient(135deg, #3A3A44 0%, #1B1B22 100%)'
            : `linear-gradient(135deg, ${acento} 0%, ${acento}99 38%, #0B0B10 100%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 15%, #fff 0, transparent 38%), repeating-linear-gradient(135deg, transparent 0 14px, rgba(255,255,255,.35) 14px 15px)',
          }}
        />
        <span
          aria-hidden
          className="absolute -bottom-6 right-3 select-none font-display text-[150px] font-extrabold leading-none tracking-tighter text-white/[0.16]"
        >
          {String(index).padStart(2, '0')}
        </span>

        <div className="relative flex h-full flex-col justify-between p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="rounded-md bg-black/35 px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              Módulo {String(index).padStart(2, '0')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
              <Icon className="h-3 w-3" />
              {meta.label}
            </span>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-sm">
            {conTest ? (
              <>
                <ClipboardCheck className="h-3.5 w-3.5" /> Lecciones + test
              </>
            ) : (
              <>
                <BookMarked className="h-3.5 w-3.5" /> Consulta, sin test
              </>
            )}
          </span>
        </div>
      </div>

      {/* Cuerpo */}
      <div className="flex flex-1 flex-col p-6">
        <h3
          className={cn(
            'font-display text-[19px] font-extrabold leading-snug tracking-[-0.02em]',
            light && 'text-light-text'
          )}
        >
          {m.title}
        </h3>
        {m.subtitle && (
          <p className={cn('mt-2 text-[13.5px] leading-relaxed', light ? 'text-light-text2' : 'text-text-secondary')}>
            {m.subtitle}
          </p>
        )}

        <div className="mt-auto pt-6">
          {locked ? (
            <p className={cn('mb-4 flex items-start gap-2 text-[12.5px] leading-snug', light ? 'text-light-muted' : 'text-text-muted')}>
              <Lock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              {bloqueadoPor ? `Se abre al aprobar «${bloqueadoPor}»` : 'Todavía no está disponible'}
            </p>
          ) : (
            totalLecciones > 0 && (
              <div className="mb-4">
                <div className="mb-1.5 flex items-baseline justify-between">
                  <span className={cn('text-[12px]', light ? 'text-light-text2' : 'text-text-muted')}>
                    {leccionesHechas} de {totalLecciones} lecciones
                  </span>
                  <span className="font-mono text-[12px] font-bold" style={{ color: light ? undefined : acento }}>
                    {pct}%
                  </span>
                </div>
                <div className={cn('h-2 overflow-hidden rounded-full', light ? 'bg-black/[0.07]' : 'bg-white/[0.07]')}>
                  <div
                    className="h-full rounded-full transition-[width] duration-500"
                    style={{ width: `${pct}%`, backgroundColor: acento }}
                  />
                </div>
              </div>
            )
          )}

          {/* El botón: toda la tarjeta es el enlace, pero esto es lo que se ve que se toca. */}
          <span
            className={cn(
              'flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-[13.5px] font-extrabold transition-colors',
              locked
                ? light
                  ? 'bg-black/[0.06] text-light-muted'
                  : 'bg-white/[0.06] text-text-muted'
                : 'text-white group-hover:brightness-110'
            )}
            style={locked ? undefined : { backgroundColor: light ? '#0A0A0D' : acento, color: light ? '#fff' : '#08080B' }}
          >
            {locked && <Lock className="h-4 w-4" />}
            {cta}
            {!locked && <ArrowUpRight className="h-4 w-4" />}
          </span>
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
