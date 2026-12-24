import { Clock, PhoneCall, CheckCircle2 } from 'lucide-react';
import { fechaLarga, MINUTOS_LLAMADA, type EstadoPrueba } from '@/lib/prueba';
import { linkWhatsApp } from '@/lib/herramientas';

/**
 * Lo que ve quien está en la prueba gratis: cuánto le queda, cuánto le falta
 * para conservar el acceso y su llamada con Juan.
 */
export function AvisoPrueba({ prueba, nombre }: { prueba: EstadoPrueba; nombre: string }) {
  const cumplida = prueba.estado === 'cumplida';
  const pct = prueba.necesarios === 0 ? 0 : Math.min(100, Math.round((prueba.hechos / prueba.necesarios) * 100));

  return (
    <section className="mb-7 overflow-hidden rounded-2xl border border-brand-yellow/40 bg-[#14110A] p-6 text-white">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-brand-yellow">
            {cumplida ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
            Prueba gratis
          </p>
          <h2 className="mt-2 font-display text-[21px] font-extrabold leading-snug tracking-tight">
            {cumplida
              ? '¡Llegaste al 50%! Tu acceso sigue abierto.'
              : prueba.estado === 'programada'
                ? `Tienes hasta el ${fechaLarga(prueba.ultimoDia)} para llegar al 50%.`
                : prueba.diasRestantes === 1
                  ? 'Hoy es tu último día para llegar al 50%.'
                  : `Te quedan ${prueba.diasRestantes} días para llegar al 50%.`}
          </h2>
          {!cumplida && (
            <>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-brand-yellow" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-[13px] leading-snug text-white/70">
                Llevas {prueba.hechos} de {prueba.necesarios} módulos con test. Si no los completas antes del{' '}
                {fechaLarga(prueba.ultimoDia)} inclusive, el acceso se desactiva.
              </p>
            </>
          )}
        </div>

        <a
          href={linkWhatsApp(
            `Hola Juan, soy ${nombre} y estoy en la prueba gratis. Quiero agendar mi llamada de ${MINUTOS_LLAMADA} minutos.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-shrink-0"
        >
          <PhoneCall className="h-4 w-4" /> Agendar mi llamada de {MINUTOS_LLAMADA} min
        </a>
      </div>
    </section>
  );
}
