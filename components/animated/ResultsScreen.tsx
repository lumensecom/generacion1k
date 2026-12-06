'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';
import { fireBigConfetti } from '@/lib/confetti';
import { Button } from '@/components/ui/button';
import { AnimatedNumber } from '@/components/animated/AnimatedNumber';

export function ResultsScreen({
  score,
  total,
  passed,
  hasNextModule,
  onContinue,
  onRetry,
  onReviewTheory,
  accentColor,
  nota,
  puedeAvanzar = false,
}: {
  score: number;
  total: number;
  passed: boolean;
  hasNextModule: boolean;
  onContinue: () => void;
  onRetry: () => void;
  onReviewTheory: () => void;
  accentColor?: string;
  /** Aviso bajo el resultado cuando no aprobó (cuántos intentos le faltan, etc.). */
  nota?: string;
  /** Cuando no aprobó pero ya cumplió los intentos que abren el siguiente módulo. */
  puedeAvanzar?: boolean;
}) {
  const color = accentColor ?? '#7C3AED';
  const celebrated = useRef(false);

  useEffect(() => {
    if (passed && !celebrated.current) {
      celebrated.current = true;
      fireBigConfetti();
    }
  }, [passed]);

  return (
    <motion.div
      className="flex flex-col items-center py-10 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="mb-6 flex h-28 w-28 items-center justify-center rounded-full border-4 font-mono text-3xl font-medium text-white"
        style={{ borderColor: passed ? '#10B981' : color }}
      >
        <AnimatedNumber value={score} />/{total}
      </div>

      {passed ? (
        <>
          <CheckCircle2 className="mb-3 h-8 w-8 text-brand-success" />
          <h3 className="font-display text-2xl font-extrabold text-white">¡Aprobaste el módulo!</h3>
          <p className="mt-2 max-w-sm text-sm text-text-secondary">
            Respondiste {score} de {total} preguntas correctamente.
          </p>
          <Button type="button" size="lg" className="mt-8" onClick={onContinue}>
            {hasNextModule ? 'Continuar al siguiente módulo' : 'Programa completado'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </>
      ) : (
        <>
          <h3 className="font-display text-2xl font-extrabold text-white">Ya casi.</h3>
          <p className="mt-2 max-w-sm text-sm text-text-secondary">
            Revisa el contenido y vuelve a intentarlo. Necesitas al menos 4 de {total} para aprobar.
          </p>
          {nota && (
            <p className="mt-3 max-w-sm rounded-lg border border-brand-yellow/30 bg-brand-yellow/10 px-4 py-2.5 text-[13px] leading-snug text-brand-yellow">
              {nota}
            </p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button type="button" variant="ghost" onClick={onReviewTheory}>
              Revisar contenido
            </Button>
            <Button type="button" variant={puedeAvanzar ? 'ghost' : 'primary'} onClick={onRetry}>
              <RotateCcw className="h-4 w-4" /> Reintentar test
            </Button>
            {puedeAvanzar && (
              <Button type="button" onClick={onContinue}>
                {hasNextModule ? 'Seguir al siguiente módulo' : 'Volver a módulos'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}
