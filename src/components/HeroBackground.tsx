import { getImageProps } from 'next/image';
import { imageSrc } from '@/lib/api';

/**
 * Fondo del banner de inicio con una imagen distinta para computador y para celular.
 *
 * Usa <picture>: el navegador elige UNA sola fuente según el ancho de la pantalla, así el celular
 * no descarga el banner de computador (y al revés). Las dos pasan por el optimizador de Next,
 * que entrega el tamaño justo para cada pantalla en un formato liviano.
 */
export default function HeroBackground({ desktop, mobile }: { desktop: string; mobile?: string | null }) {
  const desktopSrc = imageSrc(desktop);
  const mobileSrc = imageSrc(mobile || desktop);
  if (!desktopSrc && !mobileSrc) return null;

  const common = { alt: '', priority: true, quality: 80 } as const;
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, src: desktopSrc || mobileSrc, width: 1920, height: 840, sizes: '(min-width: 1280px) 1232px, 100vw' });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, src: mobileSrc || desktopSrc, width: 1080, height: 1440, sizes: '100vw' });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSet} sizes="(min-width: 1280px) 1232px, 100vw" />
      <source media="(max-width: 767px)" srcSet={mobileSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
      <img {...img} className="absolute inset-0 h-full w-full object-cover" style={{}} />
    </picture>
  );
}
