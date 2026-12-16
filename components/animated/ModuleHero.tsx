'use client';

import { motion } from 'framer-motion';
import { portadaDeModulo, romano } from '@/lib/modulos-meta';

/**
 * La cabecera de un módulo: su ícono sobre el color propio, el número, el
 * título y cuánto lleva. Compacta, para que el contenido empiece arriba.
 */
export function ModuleHero({
  slug,
  title,
  introLine1,
  introLine2,
  moduleIndex,
  totalModules,
  progressPercent,
  accentColor,
}: {
  slug: string;
  title: string;
  introLine1: string;
  introLine2?: string;
  moduleIndex: number;
  totalModules: number;
  progressPercent: number;
  accentColor: string;
}) {
  const { icono: Icono, corto } = portadaDeModulo(slug);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-card shadow-card">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(70% 140% at 0% 0%, ${accentColor}33, transparent 62%)` }}
      />
      <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
        <span
          className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl border border-white/20 text-white shadow-[0_14px_34px_-10px_rgba(0,0,0,0.8)]"
          style={{ background: `linear-gradient(145deg, ${accentColor} 0%, ${accentColor}88 55%, #0B0B14 130%)` }}
        >
          <Icono className="h-9 w-9" strokeWidth={1.6} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em]" style={{ color: accentColor }}>
            Módulo {romano(moduleIndex)} de {totalModules} · {corto}
          </p>
          <h1 className="mt-1.5 font-display text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[32px]">
            {title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-[14.5px] leading-relaxed text-text-secondary">
            {introLine1}
            {introLine2 ? ` ${introLine2}` : ''}
          </p>
        </div>

        <div className="w-full flex-shrink-0 sm:w-48">
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="text-[11.5px] text-text-muted">Tu avance</span>
            <span className="font-mono text-[12.5px] font-bold text-white">{progressPercent}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: accentColor }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
