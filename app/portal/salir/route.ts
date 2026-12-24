import { NextResponse } from 'next/server';
import { clearSessionCookie } from '@/lib/session';

/**
 * Cierra la sesión de una cuenta desactivada. Vive en una ruta porque un
 * componente de servidor no puede borrar la cookie mientras pinta.
 */
export async function GET(req: Request) {
  await clearSessionCookie();
  return NextResponse.redirect(new URL('/portal?cerrado=1', req.url));
}
