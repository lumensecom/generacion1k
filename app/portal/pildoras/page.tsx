import { requireSession } from '@/app/portal/actions';
import { PortalShell } from '@/components/portal/PortalShell';
import { Pildoras } from '@/components/portal/Pildoras';
import { TOTAL_PILDORAS } from '@/lib/pildoras-data';

export const metadata = { title: 'Píldoras técnicas | Portal Generación 1K' };

export default async function PildorasPage() {
  const session = await requireSession();

  return (
    <PortalShell session={session} theme="light">
      <div className="mb-10 max-w-3xl">
        <span className="eyebrow !text-brand-purple">Lo técnico</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[44px]">
          Píldoras de <span className="accent-text-light">anuncios y escala</span>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-light-text2">
          {TOTAL_PILDORAS} clases cortas con el criterio técnico que mueve un ecommerce: cómo piensa
          un anuncio que vende, cómo se produce en volumen y cómo se estabiliza el CPA. Sin paso a
          paso, puro criterio. Revísalas junto con los módulos.
        </p>
      </div>

      <Pildoras />
    </PortalShell>
  );
}
