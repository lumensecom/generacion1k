'use server';

import { supabaseAdmin } from '@/lib/supabase/admin';

// Freno simple contra envíos en bucle. Vive en la memoria de cada instancia:
// no es una barrera de seguridad, solo evita llenar la tabla por accidente.
let ventana = 0;
let envios = 0;

export async function registrarInvitado(formData: FormData): Promise<{ error?: string }> {
  // Campo trampa: las personas no lo ven; los bots lo llenan.
  if (String(formData.get('web') ?? '')) return {};

  const nombre = String(formData.get('nombre') ?? '').trim().replace(/\s+/g, ' ');
  const whatsapp = String(formData.get('whatsapp') ?? '').replace(/[^\d+]/g, '');

  if (nombre.length < 2 || nombre.length > 60) return { error: 'Escribe tu nombre.' };
  if (whatsapp && (whatsapp.length < 7 || whatsapp.length > 16)) {
    return { error: 'Revisa tu número de WhatsApp, o déjalo vacío.' };
  }

  const minuto = Math.floor(Date.now() / 60_000);
  if (minuto !== ventana) {
    ventana = minuto;
    envios = 0;
  }
  if (++envios > 120) return { error: 'Hay muchos registros ahora mismo. Intenta en un minuto.' };

  const { error } = await supabaseAdmin()
    .from('event_registrations')
    .insert({ name: nombre, phone: whatsapp || null });
  // Si no se pudo guardar, igual recibe su tarjeta: el regalo no depende de la base.
  if (error) console.error('[regalo] no se guardó el registro:', error.message);
  return {};
}
