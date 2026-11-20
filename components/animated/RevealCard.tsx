'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function RevealCard({
  children,
  delay = 0,
  className,
  hover = true,
  variant = 'dark',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  hover?: boolean;
  variant?: 'dark' | 'light';
}) {
  const light = variant === 'light';

  return (
    <motion.div
      className={cn(
        'rounded-2xl border',
        light
          ? 'border-light-border bg-light-card shadow-[0_1px_2px_rgba(20,20,60,0.05)]'
          : 'border-border bg-bg-card shadow-card',
        className
      )}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        hover
          ? light
            ? { y: -2, borderColor: 'rgba(124,58,237,0.5)', boxShadow: '0 12px 28px rgba(20,20,60,0.08)' }
            : { y: -2, borderColor: '#2F2F3B' }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
