import { Rocket } from 'lucide-react';
import { requireSession } from '@/app/portal/actions';
import { PortalShell } from '@/components/portal/PortalShell';
import { MarcoSoftware } from '@/components/portal/software/MarcoSoftware';
import { AnatomiaLanding } from '@/components/portal/software/AnatomiaLanding';
import { CODIGO_LANDING, landingRenderizada } from '@/lib/landing-render';

export const metadata = { title: 'Landings que venden | Software 1K' };

export default async function LandingsPage() {
  const session = await requireSession();
  const srcDoc = await landingRenderizada();

  return (
    <PortalShell session={session} ancho="amplio">
      <MarcoSoftware
        titulo="Landings que venden"
        bajada="La landing que hoy está vendiendo, sin fotos y con cada componente señalado. Toca cualquier parte y te damos el prompt para que Claude o Gemini armen la tuya."
        icono={Rocket}
        color="#EC4899"
      >
        <AnatomiaLanding srcDoc={srcDoc} codigo={CODIGO_LANDING} />
      </MarcoSoftware>
    </PortalShell>
  );
}
