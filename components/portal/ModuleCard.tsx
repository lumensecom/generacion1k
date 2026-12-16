import Link from 'next/link';
import { BookMarked, CheckCircle2, Lock, PlayCircle, Circle, ClipboardCheck } from 'lucide-react';
import { RevealCard } from '@/components/animated/RevealCard';
import { portadaDeModulo, romano } from '@/lib/modulos-meta';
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

  const { icono: IconoModulo, corto } = portadaDeModulo(m.slug);

  // Tarjeta de academia: portada con el ícono del módulo, y debajo su número,
  // título, descripción y el avance. Tres por fila.
  const contenido = (
    <RevealCard
      variant={theme}
      delay={delay}
      hover={!locked}
      className={cn('group relative flex h-full flex-col overflow-hidden p-0', locked && 'opacity-80')}
    >
      {/* Portada */}
      <div
        className="relative aspect-[16/8] overflow-hidden"
        style={{
          // Fondo opaco debajo: en el tema claro la tarjeta es blanca y el
          // degradado, al ser translúcido, saldría desteñido.
          backgroundColor: '#0B0B14',
          backgroundImage: locked
            ? 'linear-gradient(135deg, #3A3A4A 0%, #14141F 100%)'
            : `radial-gradient(120% 150% at 50% 0%, ${acento} 0%, ${acento}88 40%, #0B0B14 88%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, transparent 0 16px, rgba(255,255,255,.5) 16px 17px)',
          }}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center pb-5">
          <span className="relative flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-white/25 bg-white/[0.12] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
            {locked ? <Lock className="h-7 w-7" strokeWidth={1.6} /> : <IconoModulo className="h-8 w-8" strokeWidth={1.6} />}
          </span>
        </div>

        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
          <Icon className="h-3 w-3" />
          {meta.label}
        </span>

        <p className="absolute inset-x-0 bottom-2.5 text-center font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/85">
          <span className="text-white/55">{romano(index)}</span>
          <span className="mx-2 text-white/35">·</span>
          {corto}
        </p>
      </div>

      {/* Cuerpo */}
      <div className="flex flex-1 flex-col p-5">
        <h3
          className={cn(
            'font-display text-[17px] font-extrabold leading-snug tracking-[-0.015em]',
            light && 'text-light-text'
          )}
        >
          <span style={{ color: locked ? undefined : acento }}>{index}.</span> {m.title}
        </h3>
        <p
          className={cn(
            'mt-1.5 line-clamp-2 text-[13px] leading-relaxed',
            light ? 'text-light-text2' : 'text-text-secondary'
          )}
        >
          {locked
            ? bloqueadoPor
              ? `Se abre al aprobar «${bloqueadoPor}»`
              : 'Todavía no está disponible'
            : m.subtitle}
        </p>

        <div className="mt-auto pt-4">
          {locked ? (
            <div
              className={cn(
                'flex h-7 items-center justify-center gap-1.5 rounded-full text-[11.5px] font-bold',
                light ? 'bg-black/[0.06] text-light-muted' : 'bg-white/[0.06] text-text-muted'
              )}
            >
              <Lock className="h-3.5 w-3.5" /> Bloqueado
            </div>
          ) : totalLecciones > 0 ? (
            <div className={cn('h-7 overflow-hidden rounded-full', light ? 'bg-black/[0.07]' : 'bg-white/[0.08]')}>
              <div
                className="flex h-full min-w-[3.4rem] items-center rounded-full px-3 text-[11.5px] font-extrabold text-white transition-[width] duration-500"
                style={{ width: `${Math.max(pct, 14)}%`, backgroundColor: acento }}
              >
                {pct}%
              </div>
            </div>
          ) : (
            <div
              className={cn(
                'flex h-7 items-center justify-center gap-1.5 rounded-full text-[11.5px] font-bold',
                light ? 'bg-black/[0.06] text-light-text2' : 'bg-white/[0.06] text-text-secondary'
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
            </div>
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
