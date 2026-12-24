import { NextRequest, NextResponse } from 'next/server';
import { verifySessionToken, SESSION_COOKIE } from '@/lib/session-core';
import { herramientaAbierta, herramientaDeRuta, puedeUsarSoftware } from '@/lib/software-acceso';

// Protege todo /portal/**. La pantalla de acceso (/portal) siempre es
// pública. El resto exige sesión válida y /portal/admin exige role=admin.
//
// El Software 1K abre el 5 de octubre. Hasta entonces el estudiante llega a
// /portal/software y ve el mapa difuminado, pero cualquier herramienta de
// adentro lo devuelve ahí.
//
// El estudiante pasa además por dos puertas, en este orden: el cuestionario
// inicial (/portal/bienvenida) y el video de bienvenida (/portal/onboarding).
// Hasta que no cruza las dos no ve ningún otro contenido. El orden importa:
// el video da la bienvenida por su nombre, y ese nombre lo escribe él en el
// cuestionario.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // La salida forzosa pasa siempre: si la mandaran a las puertas de abajo,
  // una cuenta desactivada quedaría dando vueltas.
  if (pathname === '/portal' || pathname === '/portal/salir') {
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    return NextResponse.redirect(new URL('/portal', req.url));
  }

  if (pathname.startsWith('/portal/admin') && session.role !== 'admin') {
    return NextResponse.redirect(new URL('/portal/inicio', req.url));
  }

  // La portada del software queda abierta a propósito: ahí es donde se ve el
  // adelanto. Lo que se cierra es todo lo que cuelga de ella.
  if (pathname.startsWith('/portal/software/')) {
    const id = herramientaDeRuta(pathname);
    if (!puedeUsarSoftware(session.role) || (id && !herramientaAbierta(session.role, id))) {
      return NextResponse.redirect(new URL('/portal/software', req.url));
    }
  }

  if (session.role !== 'admin') {
    if (!session.intakeDone) {
      return pathname === '/portal/bienvenida'
        ? NextResponse.next()
        : NextResponse.redirect(new URL('/portal/bienvenida', req.url));
    }
    // Quien ya cruzó las dos puertas va directo a inicio. Mandarlo primero a
    // onboarding para que este rebote otra vez sería un salto de más.
    if (pathname === '/portal/bienvenida') {
      return NextResponse.redirect(
        new URL(session.videoDone ? '/portal/inicio' : '/portal/onboarding', req.url)
      );
    }

    if (!session.videoDone) {
      return pathname === '/portal/onboarding'
        ? NextResponse.next()
        : NextResponse.redirect(new URL('/portal/onboarding', req.url));
    }
    if (pathname === '/portal/onboarding') {
      return NextResponse.redirect(new URL('/portal/inicio', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/portal/:path*'],
};
