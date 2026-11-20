'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTransition } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  Users,
  UserCircle,
  ShieldCheck,
  LogOut,
  CalendarDays,
  LifeBuoy,
  Boxes,
  Pill,
} from 'lucide-react';
import { logoutAction } from '@/app/portal/actions';
import { cn } from '@/lib/utils';

const links = [
  { href: '/portal/inicio', label: 'Inicio', icon: LayoutDashboard },
  { href: '/portal/modulos', label: 'Módulos', icon: BookOpen },
  { href: '/portal/pildoras', label: 'Píldoras', icon: Pill },
  { href: '/portal/software', label: 'Software 1K', icon: Boxes },
  { href: '/portal/mi-progreso', label: 'Mi progreso', icon: TrendingUp },
  { href: '/portal/agenda', label: 'Agenda', icon: CalendarDays },
  { href: '/portal/ayuda', label: 'Ayuda', icon: LifeBuoy },
  { href: '/portal/mentores', label: 'Aliado', icon: Users },
  { href: '/portal/perfil', label: 'Perfil', icon: UserCircle },
];

export function PortalNav({ name, role }: { name: string; role: 'student' | 'admin' }) {
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const inicial = name.trim().charAt(0).toUpperCase() || '·';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-bg-primary/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/portal/inicio" className="flex flex-shrink-0 items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-purple font-display text-[11px] font-extrabold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
            1K
          </span>
          <span className="hidden font-display text-[13.5px] font-extrabold tracking-tight sm:inline">
            Generación <span className="text-text-muted">Elite</span>
          </span>
        </Link>

        <nav className="flex h-full flex-1 items-stretch gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'relative flex flex-shrink-0 items-center gap-1.5 px-3 text-[12.5px] font-semibold transition-colors',
                  active ? 'text-white' : 'text-text-muted hover:text-text-secondary'
                )}
              >
                <Icon className={cn('h-3.5 w-3.5', active && 'text-brand-purpleLight')} />
                {label}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-brand-purple" />
                )}
              </Link>
            );
          })}
          {role === 'admin' && (
            <Link
              href="/portal/admin"
              className={cn(
                'relative flex flex-shrink-0 items-center gap-1.5 px-3 text-[12.5px] font-semibold transition-colors',
                pathname.startsWith('/portal/admin')
                  ? 'text-brand-yellow'
                  : 'text-brand-yellow/70 hover:text-brand-yellow'
              )}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
              {pathname.startsWith('/portal/admin') && (
                <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-brand-yellow" />
              )}
            </Link>
          )}
        </nav>

        <div className="flex flex-shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-bg-raised font-display text-[12px] font-extrabold text-text-secondary">
            {inicial}
          </span>
          <span className="hidden text-[12.5px] font-semibold text-text-secondary lg:inline">
            {name.split(' ')[0]}
          </span>
          <button
            type="button"
            disabled={pending}
            onClick={() => startTransition(() => logoutAction())}
            className="flex h-8 w-8 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-white/5 hover:text-brand-danger"
            aria-label="Cerrar sesión"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
