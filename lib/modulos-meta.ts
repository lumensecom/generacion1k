import {
  Brain,
  Flame,
  Trophy,
  Radar,
  Store,
  Truck,
  HandCoins,
  Megaphone,
  Crosshair,
  Users,
  Clapperboard,
  Rocket,
  TrendingUp,
  Headset,
  ShieldAlert,
  BookOpen,
  type LucideIcon,
} from 'lucide-react';
import { getModuleContent } from '@/lib/modules-content';
import { MODULOS_VIDEOS } from '@/lib/modulos-videos';

/**
 * El color de cada módulo en la lista. Los que tienen contenido propio traen
 * el suyo; los de consulta (mentalidad ganadora, Dropkiller, avatares) lo
 * declaran donde se definen. Cualquier otro cae al morado de la marca.
 */
export function acentoDeModulo(slug: string): string {
  if (slug === 'mentalidad-ganadora') return '#F59E0B';
  return MODULOS_VIDEOS[slug]?.color ?? getModuleContent(slug)?.accentColor ?? '#7C3AED';
}

/** El ícono y el rótulo corto de la portada de cada módulo. */
const PORTADAS: Record<string, { icono: LucideIcon; corto: string }> = {
  'mentalidad-pce': { icono: Brain, corto: 'Mentalidad' },
  'mentalidad-ganadora': { icono: Flame, corto: 'Mentalidad ganadora' },
  'producto-ganador': { icono: Trophy, corto: 'Producto ganador' },
  dropkiller: { icono: Radar, corto: 'Dropkiller' },
  'setup-shopify': { icono: Store, corto: 'Shopify' },
  'dropi-adma': { icono: Truck, corto: 'Dropi' },
  'releasit-cod': { icono: HandCoins, corto: 'Contra entrega' },
  'cuentas-publicitarias': { icono: Megaphone, corto: 'Cuentas de anuncios' },
  'contingencias-tiktok-ads': { icono: ShieldAlert, corto: 'TikTok Ads' },
  'pixel-tracking': { icono: Crosshair, corto: 'Píxel' },
  'problematicas-avatares': { icono: Users, corto: 'Avatares' },
  'primer-creativo': { icono: Clapperboard, corto: 'Creativos' },
  lanzamiento: { icono: Rocket, corto: 'Lanzamiento' },
  escalado: { icono: TrendingUp, corto: 'Escalado' },
  'devoluciones-cs': { icono: Headset, corto: 'Devoluciones' },
};

export function portadaDeModulo(slug: string): { icono: LucideIcon; corto: string } {
  return PORTADAS[slug] ?? { icono: BookOpen, corto: 'Módulo' };
}

/** 1 → "I", 4 → "IV", 14 → "XIV": el número romano de la portada. */
export function romano(n: number): string {
  const tabla: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let resto = n;
  let r = '';
  for (const [v, s] of tabla) {
    while (resto >= v) {
      r += s;
      resto -= v;
    }
  }
  return r || String(n);
}
