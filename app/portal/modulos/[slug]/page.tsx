import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';
import { requireSession } from '@/app/portal/actions';
import { PortalShell } from '@/components/portal/PortalShell';
import { ModuleTabsClient } from '@/components/portal/ModuleTabsClient';
import { MentalidadGanadora } from '@/components/portal/MentalidadGanadora';
import { ModuloVideos } from '@/components/portal/ModuloVideos';
import { MODULOS_VIDEOS } from '@/lib/modulos-videos';
import { videosDeLeccion } from '@/lib/videos-lecciones';
import { ModuleHero } from '@/components/animated/ModuleHero';
import { getModuleContent } from '@/lib/modules-content';
import { INTENTOS_PARA_AVANZAR } from '@/lib/intentos';
import {
  getModuleBySlug,
  getModuleResources,
  getModules,
  getProgressForModule,
  getTestAttempts,
  getAttemptsForModule,
  getModulosSuperados,
  moduloQueBloquea,
  isModuleUnlocked,
} from '@/lib/portal-data';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const mod = await getModuleBySlug(params.slug);
  return { title: mod ? `${mod.title} | Portal Generación 1K` : 'Módulo | Portal Generación 1K' };
}

export default async function ModuloDetailPage({ params }: { params: { slug: string } }) {
  const session = await requireSession();
  const [mod, allModules] = await Promise.all([getModuleBySlug(params.slug), getModules()]);
  if (!mod) notFound();

  const [resources, progress, allAttempts, moduleAttempts] = await Promise.all([
    getModuleResources(mod.id),
    getProgressForModule(session.sid, mod.id),
    getTestAttempts(session.sid),
    getAttemptsForModule(session.sid, mod.id),
  ]);


  const orderedIndex = allModules.findIndex((m) => m.id === mod.id);
  const prevSlug = orderedIndex > 0 ? allModules[orderedIndex - 1].slug : null;
  const nextSlug = orderedIndex < allModules.length - 1 ? allModules[orderedIndex + 1].slug : null;

  const passedModuleIds = getModulosSuperados(allAttempts);
  const quienBloquea = moduloQueBloquea(allModules, orderedIndex, passedModuleIds);
  const unlocked = isModuleUnlocked(allModules, orderedIndex, passedModuleIds, session.role === 'admin');
  const content = getModuleContent(mod.slug);
  const latestAttempt = moduleAttempts[0] ?? null;

  const progressSteps = [progress?.video_watched, progress?.practice_completed, progress?.module_completed];
  const modulePercent = Math.round((progressSteps.filter(Boolean).length / 3) * 100);

  return (
    <PortalShell session={session}>
      <nav className="mb-6 text-xs text-text-muted">
        <Link href="/portal/modulos" className="hover:text-white">
          Módulos
        </Link>{' '}
        › <span className="text-text-secondary">{mod.title}</span>
      </nav>

      <div className="mb-8">
        <ModuleHero
          slug={mod.slug}
          title={mod.title}
          introLine1={content?.introLine1 ?? mod.subtitle ?? mod.title}
          introLine2={content?.introLine2}
          moduleIndex={orderedIndex + 1}
          totalModules={allModules.length}
          progressPercent={modulePercent}
          accentColor={content?.accentColor ?? '#7C3AED'}
        />
      </div>

      {!unlocked ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-bg-card px-6 py-16 text-center">
          <Lock className="h-8 w-8 text-text-muted" />
          <p className="max-w-sm text-sm text-text-secondary">
            {mod.is_locked
              ? 'Este módulo todavía está bloqueado. Se desbloqueará cuando Juan lo publique.'
              : `Este módulo se abre cuando apruebas el test de "${quienBloquea?.title ?? allModules[orderedIndex - 1]?.title}" (mínimo 4 de 5) o lo intentas ${INTENTOS_PARA_AVANZAR} veces.`}
          </p>
          {!mod.is_locked && (quienBloquea?.slug ?? prevSlug) && (
            <Link href={`/portal/modulos/${quienBloquea?.slug ?? prevSlug}`}>
              <span className="text-xs font-bold text-brand-purpleLight hover:text-white">
                Ir a ese módulo →
              </span>
            </Link>
          )}
        </div>
      ) : mod.slug === 'mentalidad-ganadora' ? (
        // Este módulo tiene su propia cara: no se consume como los otros, así
        // que no pasa por las cuatro pestañas de siempre.
        <MentalidadGanadora videos={videosDeLeccion('mentalidad-ganadora', 'videos')} />
      ) : MODULOS_VIDEOS[mod.slug] ? (
        // Dropkiller y Problemáticas y avatares: módulos de consulta hechos de
        // video, sin teoría ni test (ver lib/modulos-videos.ts).
        <ModuloVideos config={MODULOS_VIDEOS[mod.slug]} />
      ) : (
        <ModuleTabsClient
          module={mod}
          content={content}
          resources={resources}
          progress={progress}
          latestAttempt={latestAttempt}
          prevSlug={prevSlug}
          nextSlug={nextSlug}
        />
      )}
    </PortalShell>
  );
}
