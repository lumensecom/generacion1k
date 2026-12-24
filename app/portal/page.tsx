import { BookOpen, Boxes, CalendarDays, ShieldCheck } from 'lucide-react';
import { AccessGate } from '@/components/portal/AccessGate';
import { Logo } from '@/components/portal/Logo';

export const metadata = { title: 'Acceso | Portal Generación 1K' };

const DENTRO = [
  { icon: BookOpen, titulo: 'Módulos y píldoras', texto: 'El programa en orden y el criterio técnico de anuncios y escala.' },
  { icon: Boxes, titulo: 'Software 1K', texto: 'Contabilidad, costeo, creativos y el generador de landings.' },
  { icon: CalendarDays, titulo: 'Sesiones 1:1', texto: 'Tu agenda con Juan y el seguimiento semana a semana.' },
];

export default function PortalAccessPage({ searchParams }: { searchParams: { cerrado?: string } }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Panel de marca: oscuro y dorado, como la landing. */}
      <section className="relative isolate overflow-hidden bg-[#070708] px-8 py-12 sm:px-14 lg:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(245,197,24,0.20),transparent_70%),radial-gradient(50%_40%_at_0%_100%,rgba(124,58,237,0.16),transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[30%] -z-10 h-[900px] w-[900px] -translate-x-1/2 rounded-full opacity-70 [background:repeating-radial-gradient(circle_at_50%_50%,transparent_0_78px,rgba(245,197,24,0.05)_78px_79px)] [mask-image:radial-gradient(closest-side,#000_20%,transparent_72%)]"
        />

        <div className="mx-auto flex h-full max-w-lg flex-col lg:max-w-xl">
          <Logo className="h-14 self-start" />

          <div className="my-auto py-12 lg:py-20">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-yellow">
              Portal privado de estudiantes
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
              Generación <span className="accent-text">1K Elite</span>
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-text-secondary">
              Todo lo que necesitas para llegar a tus primeros $1.000 USD, en un solo lugar y con
              Juan al lado.
            </p>

            <ul className="mt-10 hidden space-y-4 sm:block">
              {DENTRO.map(({ icon: Icon, titulo, texto }) => (
                <li key={titulo} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-brand-yellow/25 bg-brand-yellow/10 text-brand-yellow">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-bold text-white">{titulo}</span>
                    <span className="block text-[13.5px] leading-snug text-text-muted">{texto}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="hidden items-center gap-2 text-xs text-text-muted lg:flex">
            <ShieldCheck className="h-4 w-4 text-brand-yellow/70" />
            Solo para estudiantes activos del programa 1:1.
          </p>
        </div>
      </section>

      {/* Panel de acceso: claro. */}
      <section className="flex items-center justify-center bg-light-bg px-6 py-14 sm:px-10">
        <div className="w-full max-w-md">
          <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-light-text">
            Entra a tu cuenta
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-light-text2">
            Si tienes tu correo y tu contraseña, entra abajo.
          </p>

          {searchParams.cerrado && (
            <p className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-[13.5px] leading-snug text-amber-900">
              Tu acceso está desactivado. Si estabas en la prueba gratis, el plazo terminó antes de
              llegar al 50%. Escríbele a Juan.
            </p>
          )}

          <div className="mt-8 rounded-2xl border border-light-border bg-white p-6 shadow-[0_1px_2px_rgba(20,20,60,0.05),0_24px_48px_-24px_rgba(20,20,60,0.18)] sm:p-8">
            <AccessGate />
          </div>

          <p className="mt-6 text-center text-xs text-light-muted">
            ¿Problemas para entrar? Escríbele directo a Juan por WhatsApp.
          </p>
        </div>
      </section>
    </main>
  );
}
