import Link from 'next/link';
import { ArrowRight, Flag } from 'lucide-react';
import { requireSession } from '@/app/portal/actions';
import { PortalShell } from '@/components/portal/PortalShell';
import { ModuleCard } from '@/components/portal/ModuleCard';
import { PestanasPrograma } from '@/components/portal/PestanasPrograma';
import { getModuleContent } from '@/lib/modules-content';
import { leccionesDe } from '@/lib/lecciones';
import { AvisoPrueba } from '@/components/portal/AvisoPrueba';
import { pruebaDe } from '@/lib/prueba-server';
import { acentoDeModulo } from '@/lib/modulos-meta';
import { INTENTOS_PARA_AVANZAR } from '@/lib/intentos';
import {
  exigeTest,
  getStudentById,
  getModules,
  getStudentProgress,
  computeProgressStats,
  getTestAttempts,
  getModulosSuperados,
  isModuleUnlocked,
  moduloQueBloquea,
} from '@/lib/portal-data';

export const metadata = { title: 'Módulos | Portal Generación 1K' };

/** Lecciones con contenido de un módulo y cuántas lleva marcadas el estudiante. */
function contarLecciones(slug: string, vistas: unknown) {
  const lecciones = leccionesDe(getModuleContent(slug)).filter((l) => !l.porEscribir);
  const hechas = Array.isArray(vistas) ? lecciones.filter((l) => vistas.includes(l.id)).length : 0;
  return { hechas, total: lecciones.length };
}

export default async function ModulosPage() {
  const session = await requireSession();
  const [modules, progress, attempts] = await Promise.all([
    getModules(),
    getStudentProgress(session.sid),
    getTestAttempts(session.sid),
  ]);
  const superados = getModulosSuperados(attempts);
  const estudiante = await getStudentById(session.sid);
  const prueba = estudiante ? await pruebaDe(estudiante) : null;
  const esAdmin = session.role === 'admin';
  const stats = computeProgressStats(modules, progress, superados);
  const actual = stats.currentModule;

  return (
    <PortalShell session={session} theme="light">
      <div>
      <div className="mb-8 max-w-3xl">
        <span className="eyebrow !text-brand-purple">El programa</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-light-text sm:text-[44px]">
          Todos los <span className="accent-text-light">módulos</span>
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-light-text2">
          Se abren en orden: apruebas el test de uno y se abre el siguiente. Si no lo logras, a los{' '}
          {INTENTOS_PARA_AVANZAR} intentos el siguiente se abre igual: nadie se queda atascado.
        </p>
      </div>

      {prueba && <AvisoPrueba prueba={prueba} nombre={session.name} />}

      {/* Dónde vas */}
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl border border-light-border bg-white p-6 shadow-[0_1px_2px_rgba(20,20,60,0.05)]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-[34px] font-extrabold leading-none tracking-tight text-light-text">
                {stats.completedModules}
                <span className="text-light-muted"> / {stats.totalModules}</span>
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-light-muted">
                Módulos completados
              </p>
            </div>
            <span className="font-mono text-[13px] font-bold text-brand-purple">{stats.percent}%</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/[0.07]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-purpleLight transition-[width] duration-700"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>

        {actual ? (
          <Link
            href={`/portal/modulos/${actual.slug}`}
            className="group flex items-center gap-5 rounded-2xl border border-brand-purple/30 bg-[#0A0A0D] p-6 text-white transition-colors hover:border-brand-purple/70"
          >
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-purple/20 text-brand-purpleLight">
              <Flag className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-brand-purpleLight">
                Tu siguiente paso
              </span>
              <span className="mt-1 block truncate font-display text-[19px] font-extrabold tracking-tight">
                {actual.title}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 flex-shrink-0 text-brand-purpleLight transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <div className="flex items-center rounded-2xl border border-emerald-600/25 bg-emerald-500/10 p-6 text-[14px] font-semibold text-emerald-800">
            Completaste todos los módulos con test. Los de consulta quedan abiertos para cuando los necesites.
          </div>
        )}
      </div>

      <PestanasPrograma activa="modulos" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m, i) => {
          const { hechas, total } = contarLecciones(m.slug, stats.byModule.get(m.id)?.lessons_done);
          const abierto = isModuleUnlocked(modules, i, superados, esAdmin);
          return (
            <ModuleCard
              key={m.id}
              module={m}
              index={m.order_index}
              videoWatched={Boolean(stats.byModule.get(m.id)?.video_watched)}
              completed={Boolean(stats.byModule.get(m.id)?.module_completed)}
              leccionesHechas={hechas}
              totalLecciones={total}
              unlocked={abierto}
              delay={(i % 3) * 0.05}
              theme="light"
              acento={acentoDeModulo(m.slug)}
              conTest={exigeTest(m.slug)}
              bloqueadoPor={abierto ? undefined : moduloQueBloquea(modules, i, superados)?.title}
            />
          );
        })}
      </div>
      </div>
    </PortalShell>
  );
}
