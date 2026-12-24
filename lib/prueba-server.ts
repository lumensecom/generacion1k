import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { claveLocal } from '@/lib/agenda';
import { estadoPrueba, type EstadoPrueba } from '@/lib/prueba';
import { exigeTest, getModules, getModulosSuperados, logActivity } from '@/lib/portal-data';
import type { Student, TestAttemptRow } from '@/lib/types';

/**
 * Cómo va la prueba de un estudiante, o null si no tiene prueba o si no se
 * pudo leer su avance. Ante la duda no se devuelve nada: un fallo de la base
 * no puede dejar a nadie por fuera.
 */
export async function pruebaDe(student: Student): Promise<EstadoPrueba | null> {
  if (student.role === 'admin' || !student.trial_start) return null;

  const [modules, intentos] = await Promise.all([
    getModules(),
    supabaseAdmin().from('test_attempts').select('*').eq('student_id', student.id),
  ]);
  if (intentos.error || modules.length === 0) return null;

  const conTest = modules.filter((m) => exigeTest(m.slug));
  const superados = getModulosSuperados((intentos.data ?? []) as unknown as TestAttemptRow[]);

  return estadoPrueba({
    inicio: student.trial_start,
    hoy: claveLocal(new Date()),
    hechos: conTest.filter((m) => superados.has(m.id)).length,
    total: conTest.length,
  });
}

/**
 * Aplica la regla: si la prueba venció sin la mitad del avance, desactiva la
 * cuenta. Devuelve true cuando la desactivó.
 *
 * No hay tarea programada: se revisa cuando el estudiante entra a cualquier
 * pantalla y cuando Juan abre el panel.
 */
export async function cerrarSiVencio(student: Student): Promise<boolean> {
  if (!student.is_active || !student.trial_start) return false;
  const prueba = await pruebaDe(student);
  if (prueba?.estado !== 'vencida') return false;

  const { error } = await supabaseAdmin().from('students').update({ is_active: false }).eq('id', student.id);
  if (error) return false;
  await logActivity(student.id, 'trial_closed', { hechos: prueba.hechos, necesarios: prueba.necesarios });
  return true;
}

export async function revisarPruebas(students: Student[]): Promise<void> {
  await Promise.all(students.filter((s) => s.is_active && s.trial_start).map(cerrarSiVencio));
}
