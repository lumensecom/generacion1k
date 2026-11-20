import { cn } from '@/lib/utils';

// El logo dorado de 1K Club, el mismo de la landing pública. Es un PNG con
// canal alfa recortado al contenido, pensado para ir sobre fondo oscuro: en la
// plataforma vive en la barra superior (siempre oscura) y en el panel de marca
// del acceso.
const LOGO =
  'https://res.cloudinary.com/dss3b02ao/image/upload/c_crop,x_540,y_288,w_557,h_385/f_auto,q_auto,w_360/v1786067394/1KCLUB_uofkqi.png';

export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- ya viene optimizado por Cloudinary
    <img
      src={LOGO}
      alt="1K Club"
      width={360}
      height={249}
      className={cn('h-10 w-auto drop-shadow-[0_2px_12px_rgba(245,158,11,0.3)]', className)}
    />
  );
}
