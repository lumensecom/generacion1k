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
