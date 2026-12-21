import type { ProjectLocale } from './project-article';
import type { Project } from './types';

const copy = {
  es: {
    tagline: 'Lentes de contacto de color en Perú',
    description: 'Tienda para comparar tonos en ojos oscuros, elegir la medida y combinar dos pares en un solo pedido.',
    longDescription: `# CATEYES, del tono a la medida

Elegir lentes de color por internet plantea una pregunta difícil de responder con una muestra de color. ¿Cómo se verá ese tono sobre mis ojos?

## Comparar tonos

El catálogo combina filtros de color y efecto con fotografías de los lentes en ojos oscuros. Así se puede comparar el resultado antes de abrir cada ficha.

## Elegir la medida

La navegación separa los lentes naturales de las opciones con medida para miopía. La ficha permite elegir la graduación antes de agregar los lentes a la bolsa.

## Arma tu dúo

La tienda reúne dos pares en un mismo pedido. El cliente puede combinar tonos y revisar su selección antes de elegir el envío en Perú.`,
  },
  en: {
    tagline: 'Colored contact lenses in Peru',
    description: 'An online store for comparing shades on dark eyes, selecting a prescription and pairing two styles in one order.',
    longDescription: `# CATEYES, from shade to prescription

A color swatch alone can’t answer the first question people ask when shopping for colored contacts online. How will this shade look on my eyes?

## Comparing shades

Shoppers can filter by color and effect, then compare photos of lenses on dark eyes before opening a product page.

## Choosing a prescription

Separate paths lead to natural shades and prescription lenses for nearsightedness. Shoppers select the lens power on the product page before adding a pair to their bag.

## Building a duo

The bundle builder lets customers mix two shades, review both pairs in a single order and choose delivery within Peru.`,
  },
};

export function cateyes(locale: ProjectLocale): Project {
  return {
    id: 'cateyes', slug: 'cateyes', order: 13, featured: false, visible: true,
    color: '#ac4866', i18n: { name: 'CATEYES', ...copy[locale] },
    links: { web: 'https://cateyeslens.com/pe' }, tech: ['Next.js', 'React'],
    repos: [], isMobile: false, screenshots: [],
  };
}
