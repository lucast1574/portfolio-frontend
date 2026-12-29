import type { ProjectLocale } from './project-article';
import type { Project } from './types';
import { ORIGIN } from './seo';

const copy = {
  es: {
    tagline: 'Demo de trading de perpetuos para traders y administradores',
    description: 'Dos paneles conectados para probar desafíos, revisar límites de pérdida y resolver consultas con datos simulados.',
    longDescription: `# Pearpetuals, un desafío desde ambos lados

En el panel del trader se puede elegir un desafío y seguir la evolución del saldo. La curva muestra cómo cambia la cuenta y cuánto margen queda antes de alcanzar el límite de pérdida.

## De una consulta a la respuesta

El trader abre un ticket sobre las reglas de su desafío. Al cambiar al panel de administración en el mismo navegador, se puede revisar la cuenta y responder. La respuesta aparece en las notificaciones del trader.

## Una demo independiente por navegador

Construí los dos paneles con Svelte y TypeScript. Una API en Go guarda los cambios en PostgreSQL y separa los datos de cada visitante. Las operaciones y los retiros son simulados.`,
  },
  en: {
    tagline: 'Perpetuals trading demo for traders and admins',
    description: 'Two connected dashboards for testing challenges, reviewing loss limits and handling support requests with simulated data.',
    longDescription: `# Pearpetuals, a trading challenge from both sides

Traders pick a challenge and track their account balance. The chart shows how the account changes over time and how much room remains before hitting the loss limit.

## From support request to reply

A trader opens a ticket about the challenge rules. Switching to the admin dashboard in the same browser lets you review the account and reply. The response appears in the trader’s notifications.

## A separate demo for each browser

I built both dashboards with Svelte and TypeScript. A Go API saves changes in PostgreSQL and keeps each visitor’s data separate. All trades and payouts are simulated.`,
  },
};

export function pearpetuals(locale: ProjectLocale): Project {
  return {
    id: 'pearpetuals', slug: 'pearpetuals', order: 4, featured: false, visible: true,
    color: '#baf53c', i18n: { name: 'Pearpetuals', ...copy[locale] },
    links: { web: 'https://pearpetuals.com/' }, tech: ['Svelte', 'TypeScript', 'Go', 'PostgreSQL'],
    repos: [], isMobile: false,
    screenshots: [{
      url: ORIGIN + '/projects/pearpetuals.webp',
      caption: locale === 'es' ? 'Saldo simulado y objetivos del desafío' : 'Simulated balance and challenge targets',
    }],
  };
}
