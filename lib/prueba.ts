/**
 * La prueba gratis de 14 días.
 *
 * Juan la activa por estudiante y pone la fecha de inicio; el final sale solo.
 * Si al cumplirse el plazo el estudiante no lleva al menos la mitad de los
 * módulos con test, su acceso se desactiva. Si la cumple, sigue adentro.
 *
 * Aquí solo hay cuentas de fechas: nada de base de datos, para que sirva igual
 * en el navegador (el panel muestra la fecha final antes de confirmar).
 */

export const DIAS_PRUEBA = 14;
export const AVANCE_MINIMO = 0.5;
export const MINUTOS_LLAMADA = 40;

/** Suma días a una fecha "AAAA-MM-DD" sin que la zona horaria la corra. */
export function sumarDias(fecha: string, dias: number): string {
  const [a, m, d] = fecha.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d + dias)).toISOString().slice(0, 10);
}

export function diasEntre(desde: string, hasta: string): number {
  return Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${desde}T00:00:00Z`)) / 86_400_000);
}

export function fechaLarga(fecha: string): string {
  return new Date(`${fecha}T12:00:00Z`).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
}

export interface EstadoPrueba {
  /** Último día con la prueba abierta: inicio + 13. */
  ultimoDia: string;
  /** Días que quedan contando hoy. 0 cuando ya venció. */
  diasRestantes: number;
  hechos: number;
  necesarios: number;
  estado: 'programada' | 'en_curso' | 'cumplida' | 'vencida';
}

export function estadoPrueba({
  inicio,
  hoy,
  hechos,
  total,
}: {
  inicio: string;
  hoy: string;
  hechos: number;
  total: number;
}): EstadoPrueba {
  const ultimoDia = sumarDias(inicio, DIAS_PRUEBA - 1);
  const necesarios = Math.ceil(total * AVANCE_MINIMO);
  const diasRestantes = Math.max(0, diasEntre(hoy < inicio ? inicio : hoy, ultimoDia) + 1);

  // Sin módulos que contar no se cierra a nadie: sería castigar un fallo nuestro.
  const cumple = total === 0 ? false : hechos >= necesarios;
  const estado = cumple
    ? 'cumplida'
    : hoy < inicio
      ? 'programada'
      : hoy > ultimoDia && total > 0
        ? 'vencida'
        : 'en_curso';

  return { ultimoDia, diasRestantes, hechos, necesarios, estado };
}
