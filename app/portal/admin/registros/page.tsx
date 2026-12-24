import Link from 'next/link';
import { requireSession } from '@/app/portal/actions';
import { PortalShell } from '@/components/portal/PortalShell';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const metadata = { title: 'Registros del evento | Admin' };
export const dynamic = 'force-dynamic';

export default async function RegistrosPage() {
  const session = await requireSession();
  const { data, error } = await supabaseAdmin()
    .from('event_registrations')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(2000);
  const filas = data ?? [];

  return (
    <PortalShell session={session}>
      <Link href="/portal/admin" className="mb-6 inline-block text-xs text-text-muted hover:text-white">
        ← Volver al panel de admin
      </Link>
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Registros del evento</h1>
      <p className="mt-2 text-sm text-text-secondary">
        {filas.length} registros desde <code className="text-white">/regalo</code>.
      </p>
      {error && <p className="mt-4 text-sm text-brand-danger">No se pudieron leer los registros.</p>}

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-bg-card">
        {filas.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 text-sm last:border-0">
            <span className="font-semibold">{r.name}</span>
            <span className="flex gap-4 text-xs text-text-muted">
              {r.phone && (
                <a href={`https://wa.me/${r.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-brand-success hover:underline">
                  {r.phone}
                </a>
              )}
              {new Date(r.created_at).toLocaleString('es-CO', { timeZone: 'America/Bogota', dateStyle: 'medium', timeStyle: 'short' })}
            </span>
          </div>
        ))}
        {filas.length === 0 && !error && <p className="px-5 py-6 text-sm text-text-muted">Todavía no hay registros.</p>}
      </div>
    </PortalShell>
  );
}
