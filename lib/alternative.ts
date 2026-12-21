import type { ProjectLocale } from './project-article';
import type { Project } from './types';
import { ORIGIN } from './seo';

const copy = {
  es: {
    tagline: 'Compra y venta de PCs y componentes usados en Perú',
    description: 'La tienda permite buscar piezas, pedir una oferta por un equipo usado o publicar un anuncio con precio propio.',
    longDescription: `# Alternative, dos formas de vender hardware usado

Quien cambia de tarjeta gráfica puede querer vender la anterior cuanto antes o esperar a que alguien pague el precio que tiene en mente. Alternative ofrece un recorrido para cada caso.

## Pedir una oferta a la tienda

El propietario sube una foto y describe el estado de la pieza. Si la tienda confirma la compra, puede entregarla en persona o enviarla por agencia para su revisión.

## Publicar con precio propio

El vendedor solicita acceso, añade fotos y fija el precio. Antes de reservar la venta se acuerda la comisión. Cuando el comprador confirma la entrega, el vendedor puede consultar el importe pendiente en Ganancias.

## Del catálogo al armado de una PC

El catálogo muestra precios en soles y disponibilidad. Quien necesita ayuda para elegir componentes puede solicitar el armado de una PC e indicar su presupuesto.

## Implementación

La interfaz en React y la API en Next.js comparten las reglas de venta. PostgreSQL conserva los datos de productos, anuncios y pedidos.`,
  },
  en: {
    tagline: 'Buying and selling used PCs and components in Peru',
    description: 'Shoppers can search for parts, request a store offer for used hardware or list an item at their own price.',
    longDescription: `# Alternative, two ways to sell used hardware

Someone upgrading a graphics card might want to sell the old one quickly or wait for a buyer willing to meet their price. Alternative supports both approaches.

## Requesting a store offer

The owner uploads a photo and describes the condition of the part. Once the store confirms the purchase, the owner can bring the part in or send it by courier for inspection.

## Setting a price

Sellers request access, add photos and set a price. The commission is agreed before the sale is reserved. Once the buyer confirms delivery, the seller can check the pending payout in the earnings panel.

## From browsing to a custom PC

The catalog shows prices in Peruvian soles and stock availability. Shoppers who need help choosing parts can request a custom build and specify a budget.

## Implementation

The React storefront and Next.js API share the selling rules. PostgreSQL stores product, listing and order data.`,
  },
};

export function alternative(locale: ProjectLocale): Project {
  return {
    id: 'alternative', slug: 'alternative', order: 4, featured: false, visible: true,
    color: '#ff6527', i18n: { name: 'Alternative', ...copy[locale] },
    links: { web: 'https://alternative.lat/' }, tech: ['Next.js', 'React', 'PostgreSQL'],
    repos: [], isMobile: false,
    screenshots: [{
      url: ORIGIN + '/projects/alternative.webp',
      caption: locale === 'es' ? 'Catálogo de Alternative con precios en soles' : 'Alternative catalog with prices in Peruvian soles',
    }],
  };
}
