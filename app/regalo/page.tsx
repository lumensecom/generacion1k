import type { Metadata } from 'next';
import { Regalo } from '@/components/regalo/Regalo';

export const metadata: Metadata = {
  title: 'Tienes un regalo 🎁 | Generación 1K',
  description: 'Tu invitación a la Masterclass de Navidad. Escribe tu nombre y ábrelo.',
  openGraph: {
    title: 'Tienes un regalo de Navidad 🎁',
    description: 'Masterclass gratis: cómo empezar en ecommerce desde cero. Escribe tu nombre y ábrelo.',
  },
  robots: { index: false, follow: false },
};

export default function RegaloPage() {
  return <Regalo />;
}
