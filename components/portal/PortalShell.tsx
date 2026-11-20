import type { ReactNode } from 'react';
import { PortalNav } from '@/components/portal/PortalNav';
import { Asistente } from '@/components/portal/Asistente';
import { cn } from '@/lib/utils';
import type { SessionPayload } from '@/lib/session';

export function PortalShell({
  session,
  children,
  theme = 'dark',
  ancho = 'normal',
}: {
  session: SessionPayload;
  children: ReactNode;
  theme?: 'dark' | 'light';
  /** "amplio" para las pantallas de trabajo (herramientas con panel lateral). */
  ancho?: 'normal' | 'amplio';
}) {
  const light = theme === 'light';

  return (
    <div className={cn('relative min-h-screen', light ? 'bg-light-bg text-light-text' : 'bg-bg-primary')}>
      {/* Una sola luz arriba y una retícula casi invisible. Estático: nada se
          mueve detrás del contenido mientras se estudia. */}
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-[640px] overflow-hidden',
          light ? 'app-backdrop-light' : 'app-backdrop'
        )}
      />
      {/* La barra superior se mantiene siempre oscura, como ancla visual consistente
          entre zonas claras y oscuras (mismo criterio que el nav de la landing pública). */}
      <div className="relative z-10">
        <PortalNav name={session.name} role={session.role} />
        <main
          className={cn(
            'mx-auto px-5 pb-20 pt-10 sm:px-8',
            ancho === 'amplio' ? 'max-w-[1360px]' : 'max-w-6xl'
          )}
        >
          {children}
        </main>
      </div>
      {/* Vive en el shell, no en cada página: así la conversación sobrevive
          mientras el estudiante navega entre módulos. */}
      <Asistente nombre={session.name} />
    </div>
  );
}
