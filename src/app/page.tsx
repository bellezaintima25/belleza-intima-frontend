import type { HeroContent } from '@/lib/api';
import HomeContent from './HomeContent';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

// La página de inicio se guarda ya armada y se renueva como mucho cada 60 segundos: así el banner
// llega dentro de la página (sin una consulta extra desde el celular) y un cambio hecho en el panel
// aparece en la tienda en menos de un minuto.
export const revalidate = 60;

async function getHero(): Promise<HeroContent | null> {
  try {
    const res = await fetch(`${API_URL}/site/hero`, {
      next: { revalidate: 60 },
      // Si el backend está dormido no se espera: la página sale igual y el banner se pide desde el navegador.
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    return (await res.json()) as HeroContent;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const hero = await getHero();
  return <HomeContent initialHero={hero} />;
}
