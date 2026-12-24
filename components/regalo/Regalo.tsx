'use client';

import { useEffect, useState, useTransition } from 'react';
import { CalendarPlus, Check, Download, ExternalLink, Gift, ShoppingBag, Video } from 'lucide-react';
import { registrarInvitado } from '@/app/regalo/actions';
import { fireBigConfetti } from '@/lib/confetti';
import { Logo } from '@/components/portal/Logo';
import { EVENTO, FASES, PREPARACION } from '@/lib/evento';
import { cn } from '@/lib/utils';

const CLAVE_NOMBRE = 'g1k.regalo.nombre';
const CLAVE_LISTOS = 'g1k.regalo.listos';

function leer(clave: string): string | null {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null;
  }
}
function guardar(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    /* sin almacenamiento */
  }
}

export function Regalo() {
  const [nombre, setNombre] = useState<string | null>(null);

  // Quien ya se registró vuelve directo a su tarjeta.
  useEffect(() => {
    const g = leer(CLAVE_NOMBRE);
    if (g) setNombre(g);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07040F] px-5 py-10 text-white">
      <Fondo />
      <div className="relative mx-auto flex max-w-md flex-col items-center">
        <Logo className="h-14" />
        {nombre ? (
          <Tarjeta nombre={nombre} />
        ) : (
          <Entrada
            onListo={(n) => {
              guardar(CLAVE_NOMBRE, n);
              setNombre(n);
              fireBigConfetti();
            }}
          />
        )}
      </div>
    </main>
  );
}

function Fondo() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(80%_45%_at_0%_0%,rgba(139,61,255,0.35),transparent_70%),radial-gradient(80%_45%_at_100%_100%,rgba(139,61,255,0.3),transparent_70%),radial-gradient(50%_25%_at_100%_0%,rgba(255,194,26,0.16),transparent_70%)]" />
      <div className="absolute -left-24 top-24 h-[3px] w-[420px] -rotate-45 bg-gradient-to-r from-transparent via-[#FFC21A] to-transparent opacity-60" />
      <div className="absolute -right-32 top-[45%] h-[3px] w-[460px] -rotate-45 bg-gradient-to-r from-transparent via-[#8B3DFF] to-transparent" />
      <div className="absolute -left-20 bottom-32 h-[2px] w-[380px] -rotate-45 bg-gradient-to-r from-transparent via-[#C04BFF] to-transparent opacity-70" />
    </div>
  );
}

function Entrada({ onListo }: { onListo: (nombre: string) => void }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    setError(null);
    start(async () => {
      try {
        const r = await registrarInvitado(datos);
        if (r.error) return setError(r.error);
      } catch {
        // Sin conexión con el servidor: la tarjeta se muestra igual.
      }
      onListo(String(datos.get('nombre')).trim().slice(0, 60));
    });
  }

  const campo =
    'mt-1.5 h-13 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-[16px] text-white placeholder:text-white/35 focus:border-[#FFC21A] focus:outline-none';

  return (
    <div className="mt-8 w-full text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC21A]/50 bg-[#FFC21A]/10 px-4 py-1.5 text-[13px] font-bold text-[#FFE27A]">
        🎄 Masterclass de Navidad · Gratis
      </span>
      <h1 className="mt-5 font-display text-[44px] font-extrabold uppercase italic leading-[0.95] tracking-tight">
        Tienes un <span className="text-[#FFC21A]">regalo</span>
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-white/70">
        Escribe tu nombre para abrirlo y reservar tu lugar en la llamada del 25 de diciembre.
      </p>

      <div className="mx-auto mt-11 flex h-32 w-32 animate-bounce items-center justify-center rounded-3xl bg-gradient-to-br from-[#A34BFF] to-[#3A1185] shadow-[0_0_70px_rgba(139,61,255,0.7)]">
        <Gift className="h-16 w-16 text-[#FFC21A]" strokeWidth={1.5} />
      </div>

      <form onSubmit={enviar} className="mt-8 space-y-4 text-left">
        <label className="block text-[13px] font-bold">
          Tu nombre
          <input name="nombre" required minLength={2} maxLength={60} autoComplete="name" placeholder="Nombre y apellido" className={campo} />
        </label>
        <label className="block text-[13px] font-bold">
          Tu WhatsApp <span className="font-normal text-white/45">(opcional)</span>
          <input name="whatsapp" type="tel" autoComplete="tel" placeholder="+57 300 000 0000" className={campo} />
        </label>
        <input name="web" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
        {error && <p className="text-[13.5px] font-semibold text-[#FF6B85]">{error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-xl bg-gradient-to-b from-[#FFD84D] to-[#F0A000] py-4 text-[17px] font-extrabold text-[#1C0F00] shadow-[0_14px_34px_-10px_rgba(255,194,26,0.7)] disabled:opacity-60"
        >
          {pending ? 'Abriendo…' : 'Abrir mi regalo 🎁'}
        </button>
        <p className="text-center text-[11.5px] leading-snug text-white/40">
          Juan guarda tu nombre y tu número solo para avisarte de este evento.
        </p>
      </form>
    </div>
  );
}

function Tarjeta({ nombre }: { nombre: string }) {
  const [listos, setListos] = useState<string[]>([]);
  const [horaLocal, setHoraLocal] = useState<string | null>(null);

  useEffect(() => {
    try {
      setListos(JSON.parse(leer(CLAVE_LISTOS) ?? '[]'));
    } catch {
      /* lista dañada: se empieza de nuevo */
    }
    setHoraLocal(
      new Date(EVENTO.inicio).toLocaleString('es', {
        weekday: 'long',
        hour: 'numeric',
        minute: '2-digit',
      })
    );
  }, []);

  function marcar(id: string) {
    setListos((actual) => {
      const nuevo = actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id];
      guardar(CLAVE_LISTOS, JSON.stringify(nuevo));
      return nuevo;
    });
  }

  const sello = (d: string) => d.replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const calendario =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(`${EVENTO.nombre} · Generación 1K`)}` +
    `&dates=${sello(EVENTO.inicio)}/${sello(EVENTO.fin)}` +
    `&details=${encodeURIComponent(`Entra aquí: ${EVENTO.enlace}`)}` +
    `&location=${encodeURIComponent(EVENTO.enlace)}`;

  const boton = 'flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-[15px] font-extrabold';

  return (
    <div className="mt-7 w-full space-y-6">
      {/* La tarjeta de regalo */}
      <section className="relative overflow-hidden rounded-3xl border border-[#FFC21A]/60 bg-gradient-to-br from-[#2A0F66] via-[#160A35] to-[#0B0519] p-6 shadow-[0_30px_80px_-20px_rgba(139,61,255,0.7)]">
        <span aria-hidden className="absolute -right-4 -top-6 font-display text-[120px] font-extrabold italic leading-none text-[#FFC21A]/15">
          1K
        </span>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FFC21A]">Tarjeta de regalo</p>
        <h1 className="mt-3 break-words font-display text-[32px] font-extrabold italic leading-tight">{nombre}</h1>
        <p className="mt-1 text-[14px] text-white/70">tu lugar en la {EVENTO.nombre} está reservado.</p>
        <p className="mt-4 text-[14px] font-bold">📅 {EVENTO.cuando}</p>
        {horaLocal && <p className="mt-0.5 text-[12.5px] text-white/55">En tu país: {horaLocal}</p>}

        <ol className="mt-5 space-y-3 border-t border-white/10 pt-5">
          {FASES.map((f, i) => (
            <li key={f.titulo} className="flex gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#FFC21A] font-display text-[14px] font-extrabold text-[#1C0F00]">
                {i + 1}
              </span>
              <span>
                <span className="block text-[14.5px] font-extrabold">Fase {i + 1} · {f.titulo}</span>
                <span className="block text-[12.5px] leading-snug text-white/65">{f.detalle}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-center text-[13.5px] font-bold">
          🎁 3 regalos en vivo · el mejor, al final
        </p>
      </section>

      <div className="space-y-3">
        <a href={EVENTO.enlace} target="_blank" rel="noopener noreferrer" className={cn(boton, 'bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9]')}>
          <Video className="h-4 w-4" /> Enlace de la llamada
        </a>
        <a href={calendario} target="_blank" rel="noopener noreferrer" className={cn(boton, 'border border-white/20 bg-white/[0.06]')}>
          <CalendarPlus className="h-4 w-4" /> Agregar a mi calendario
        </a>
        <button type="button" onClick={() => descargar(nombre)} className={cn(boton, 'border border-white/20 bg-white/[0.06]')}>
          <Download className="h-4 w-4" /> Guardar mi tarjeta
        </button>
      </div>

      {/* Paso a paso para mañana */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
        <h2 className="font-display text-[20px] font-extrabold">Ten esto listo para el 25</h2>
        <p className="mt-1 text-[12.5px] text-white/55">
          {listos.length} de {PREPARACION.length} listos · tócalos a medida que avanzas
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-[#2EE59D] transition-[width]" style={{ width: `${(listos.length / PREPARACION.length) * 100}%` }} />
        </div>

        <ol className="mt-4 space-y-2">
          {PREPARACION.map((p, i) => {
            const hecho = listos.includes(p.id);
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => marcar(p.id)}
                  aria-pressed={hecho}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left',
                    hecho ? 'border-[#2EE59D]/40 bg-[#2EE59D]/10' : 'border-white/10 bg-white/[0.03]'
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-[11px] font-bold',
                      hecho ? 'border-[#2EE59D] bg-[#2EE59D] text-black' : 'border-white/25 text-white/60'
                    )}
                  >
                    {hecho ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span>
                    <span className="block text-[14px] font-bold">{p.titulo}</span>
                    <span className="block text-[12.5px] leading-snug text-white/55">{p.detalle}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <a
          href={EVENTO.shopify}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className={cn(boton, 'mt-4 bg-gradient-to-b from-[#FFD84D] to-[#F0A000] text-[#1C0F00]')}
        >
          <ShoppingBag className="h-4 w-4" /> Crear mi tienda Shopify desde US$1 <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <p className="mt-2 text-center text-[11.5px] leading-snug text-white/40">
          Precio y duración de la promoción los define Shopify. Es un enlace de afiliado.
        </p>
      </section>
    </div>
  );
}

/** La tarjeta como imagen, para guardarla o subirla a las historias. */
function descargar(nombre: string) {
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext('2d');
  if (!g) return;

  const fondo = g.createLinearGradient(0, 0, 1080, 1350);
  fondo.addColorStop(0, '#2A0F66');
  fondo.addColorStop(0.55, '#130A2E');
  fondo.addColorStop(1, '#07040F');
  g.fillStyle = fondo;
  g.fillRect(0, 0, 1080, 1350);
  g.strokeStyle = '#FFC21A';
  g.lineWidth = 6;
  g.strokeRect(40, 40, 1000, 1270);

  const escribir = (texto: string, y: number, fuente: string, color: string) => {
    g.font = fuente;
    g.fillStyle = color;
    g.textAlign = 'center';
    g.fillText(texto, 540, y, 920);
  };
  const cond = '"Avenir Next Condensed", "Arial Narrow", Impact, sans-serif';
  escribir('TARJETA DE REGALO', 160, 'bold 34px sans-serif', '#FFC21A');
  escribir('GENERACIÓN 1K', 290, `italic 800 120px ${cond}`, '#FFFFFF');
  escribir(nombre, 450, `italic 800 82px ${cond}`, '#FFC21A');
  escribir('tu lugar está reservado', 515, '34px sans-serif', '#C9C0E8');
  FASES.forEach((f, i) => escribir(`${i + 1} · ${f.titulo.toUpperCase()}`, 680 + i * 105, `800 58px ${cond}`, '#FFFFFF'));
  escribir('MASTERCLASS DE NAVIDAD', 1070, `italic 800 62px ${cond}`, '#FFC21A');
  escribir('25 de diciembre · 12:00 m Colombia', 1140, '36px sans-serif', '#FFFFFF');
  escribir('3 regalos en vivo', 1220, '34px sans-serif', '#C9C0E8');

  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = 'mi-regalo-generacion1k.png';
  a.click();
}
