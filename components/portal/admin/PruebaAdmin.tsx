'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { Gift } from 'lucide-react';
import { activarPrueba, quitarPrueba } from '@/app/portal/admin/actions';
import { Button } from '@/components/ui/button';
import { DIAS_PRUEBA, fechaLarga, sumarDias, type EstadoPrueba } from '@/lib/prueba';

const ROTULO: Record<EstadoPrueba['estado'], string> = {
  programada: 'Programada',
  en_curso: 'En curso',
  cumplida: 'Cumplida: conserva el acceso',
  vencida: 'Vencida sin llegar al 50%',
};

export function PruebaAdmin({
  studentId,
  inicio,
  activo,
  prueba,
  hoy,
}: {
  studentId: string;
  inicio: string | null;
  activo: boolean;
  prueba: EstadoPrueba | null;
  hoy: string;
}) {
  const [fecha, setFecha] = useState(inicio ?? hoy);
  const [pending, start] = useTransition();
  const ultimoDia = fecha ? sumarDias(fecha, DIAS_PRUEBA - 1) : null;

  function guardar() {
    start(async () => {
      const r = await activarPrueba(studentId, fecha);
      if ('error' in r && r.error) toast.error(r.error);
      else toast.success('Prueba activada');
    });
  }

  function quitar() {
    start(async () => {
      const r = await quitarPrueba(studentId);
      if ('error' in r && r.error) toast.error(r.error);
      else toast.success('Prueba quitada');
    });
  }

  return (
    <section className="mb-8 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/[0.05] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold">
            <Gift className="h-4 w-4 text-brand-yellow" /> Prueba de {DIAS_PRUEBA} días
          </h2>
          <p className="mt-1 text-[13px] text-text-secondary">
            {!inicio
              ? 'No está en prueba.'
              : prueba
                ? `${ROTULO[prueba.estado]} · ${prueba.hechos} de ${prueba.necesarios} módulos · último día ${fechaLarga(prueba.ultimoDia)}`
                : 'En prueba. No se pudo leer su avance.'}
            {inicio && !activo && ' · acceso desactivado'}
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <label className="text-[11.5px] text-text-muted">
            Fecha de inicio
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="mt-1 block h-10 rounded-lg border border-border bg-bg-secondary px-3 text-[13px] text-white [color-scheme:dark]"
            />
          </label>
          <Button type="button" variant="gold" size="sm" onClick={guardar} disabled={pending || !fecha}>
            {inicio ? 'Cambiar fecha' : `Activar prueba de ${DIAS_PRUEBA} días`}
          </Button>
          {inicio && (
            <Button type="button" variant="subtle" size="sm" onClick={quitar} disabled={pending}>
              Quitar prueba
            </Button>
          )}
        </div>
      </div>

      {ultimoDia && (
        <p className="mt-3 border-t border-white/10 pt-3 text-[12.5px] text-text-muted">
          Con inicio el {fechaLarga(fecha)}, su último día es el <strong className="text-white">{fechaLarga(ultimoDia)}</strong>.
          {ultimoDia < hoy && (
            <span className="text-brand-danger"> Esa fecha ya pasó: si no tiene el 50%, se desactiva de una vez.</span>
          )}
        </p>
      )}
    </section>
  );
}
