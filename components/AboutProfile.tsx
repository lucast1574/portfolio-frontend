import { Braces, ChevronDown, BrainCircuit, Cloud, GraduationCap, Layers, MapPin, Smartphone } from 'lucide-react';
import { monthsWorked } from '@/lib/experience';
import { projectArticlePath } from '@/lib/project-article';
import Campus from './Campus';
import Counter from './Counter';
import './journey.css';

export default function AboutProfile({ locale }: { locale: 'es' | 'en' }) {
  const es = locale === 'es';
  const jobs = [
    {
      company: 'Leasy',
      start: '2026-03', Icon: Smartphone,
      role: es ? 'Ingeniero full stack y móvil' : 'Full-stack & mobile engineer',
      work: es
        ? 'Lideré el desarrollo de Leasy Ops, la app de inspecciones y el panel que usan los supervisores para coordinar visitas. Automaticé parte de la asignación y permití reprogramar visitas sin perder los datos de campo.'
        : 'I led development of Leasy Ops, the field inspection app and dashboard supervisors use to coordinate visits. I added assignment autofill and made it possible to reschedule visits without losing field data.',
      stack: 'Flutter · Dart · Django · PostgreSQL · Svelte'
    },
    {
      company: 'ApturaLabs',
      start: '2025-07', end: '2026-02', Icon: Layers,
      role: es ? 'Desarrollador full stack' : 'Full-stack developer',
      work: es
        ? 'Construí en Next.js el sitio público de Bespire y el espacio donde las marcas envían solicitudes creativas y siguen sus proyectos. Contribuí a la API GraphQL y al sitio corporativo de Aptura en Astro.'
        : 'I built Bespire’s public site and the workspace where brands submit creative requests and track projects in Next.js. I contributed to the GraphQL API and Aptura’s corporate site in Astro.',
      stack: 'TypeScript · Next.js · NestJS · GraphQL · MongoDB'
    },
    {
      company: 'ElecCorp',
      start: '2024-12', end: '2025-05', Icon: Braces,
      role: es ? 'Desarrollador full stack' : 'Full-stack developer',
      work: es
        ? 'Desarrollé servicios en Go para consultar Solana mediante JSON-RPC y gestionar transacciones con tokens SPL. Creé las interfaces en Vue.js para operar con esos tokens e interactuar con contratos inteligentes.'
        : 'I built Go services to query Solana via JSON-RPC and handle SPL token transactions. I developed Vue.js interfaces for users to transfer tokens and interact with smart contracts.',
      stack: 'Go · Docker · Solana RPC · Vue.js'
    },
    {
      company: 'ElecCorp',
      start: '2024-03', end: '2024-07', Icon: BrainCircuit,
      role: es ? 'Ingeniero de machine learning' : 'Machine learning engineer',
      work: es
        ? 'Creé entornos de simulación para entrenar agentes de aprendizaje por refuerzo. Definí las acciones y recompensas de los agentes y ajusté los algoritmos PPO y DQN en Python y PyTorch.'
        : 'I built simulation environments to train reinforcement learning agents. I defined agent actions and rewards and tuned PPO and DQN using Python and PyTorch.',
      stack: 'Python · PyTorch'
    },
    {
      company: 'Neopatron Technologies',
      start: '2022-01', end: '2024-02', Icon: Cloud,
      role: es ? 'Desarrollador full stack y móvil' : 'Full-stack and mobile developer',
      work: es
        ? 'Desarrollé servicios en la nube, plataformas de trading simulado y aplicaciones móviles. Entre los proyectos de Neopatron están Nexode, Pearpetuals, NeuraFunded, FundedHero y FundedHero Futures.'
        : 'I built cloud services, simulated trading platforms and mobile apps. Neopatron projects include Nexode, Pearpetuals, NeuraFunded, FundedHero and FundedHero Futures.',
      stack: 'TypeScript · Next.js · NestJS · Go · Flutter · Svelte · PostgreSQL · MongoDB · Docker Swarm',
      projects: [
        {
          name: 'Nexode', year: 2026, slug: 'nexode',
          description: es
            ? 'Diseñé una plataforma para desplegar aplicaciones y bases de datos con Docker Swarm. En Nexode Orbit integré respuestas de Claude y Gemini en tiempo real y la recuperación del chat tras una desconexión.'
            : 'I built a platform for deploying applications and databases with Docker Swarm. In Nexode Orbit, I integrated live Claude and Gemini responses and restored active chats after disconnects.'
        },
        {
          name: 'Pearpetuals', slug: 'pearpetuals',
          description: es
            ? 'Construí los paneles de simulación para traders y administradores en Svelte. Una API en Go guarda los saldos, límites de pérdida y consultas de soporte en PostgreSQL y separa los datos de cada visitante.'
            : 'I built the trader and admin dashboards for a trading simulation in Svelte. A Go API stores balances, loss limits and support tickets in PostgreSQL and keeps each visitor’s data separate.'
        },
        {
          name: 'NeuraFunded', year: 2026, slug: 'neurafunded',
          description: es
            ? 'Implementé en Go las reglas de cada fase de evaluación y probé los cambios de objetivos y límites de pérdida. Conecté el pago de invitado en el entorno de pruebas de NMI con el piloto de Volumetrica.'
            : 'I implemented evaluation rules in Go and tested how targets and loss limits change between phases. I connected guest checkout in the NMI sandbox to the Volumetrica pilot.'
        },
        {
          name: 'FundedHero', year: 2026, slug: 'fundedhero',
          description: es
            ? 'Creé un comparador de planes de CFD para móviles que muestra objetivos por fase, límites de pérdida y descuentos. Añadí un cuestionario para recomendar un plan según las respuestas del usuario.'
            : 'I built a mobile CFD plan comparison tool showing targets by phase, loss limits and discounts. I added a questionnaire that recommends a plan based on the trader’s answers.'
        },
        {
          name: 'FundedHero Futures', year: 2026, slug: 'fundedhero-futures',
          description: es
            ? 'Diseñé una vista para comparar las reglas de evaluación y de cuenta financiada sin perder el plan ni el tamaño de cuenta seleccionados. El usuario puede revisar los límites de contratos y pérdidas en cada etapa.'
            : 'I built a view that lets futures traders compare evaluation and funded account rules while keeping the same plan and account size selected. Traders can check contract and loss limits at each stage.'
        },
        {
          name: 'SheepLink', year: 2026, slug: 'sheeplink',
          description: es
            ? 'Implementé el registro de asistencia y la respuesta a turnos de voluntariado en Flutter.'
            : 'I built attendance tracking and volunteer shift responses in Flutter.'
        },
        {
          name: 'The Date', year: 2026, slug: 'the-date',
          description: es
            ? 'Desarrollé la confirmación de asistencia y sincronicé el estado de las conversaciones entre la app y la bandeja web.'
            : 'I built guest RSVPs and synchronized conversation status between the app and web inbox.'
        },
        {
          name: 'Harkai', year: 2026, slug: 'harkai',
          description: es
            ? 'Implementé reportes geolocalizados y alertas por zona en Flutter. El usuario decide si publica su teléfono al enviar un reporte.'
            : 'I built location-based reporting and area alerts in Flutter. Users can choose whether to share a phone number with a report.'
        }
      ]
    }
  ];
  const now = new Date();
  const total = monthsWorked(jobs, now);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const format = new Intl.DateTimeFormat(es ? 'es-PE' : 'en-US', {month:'short', year:'numeric', timeZone:'UTC'});
  const duration = new Intl.NumberFormat(es ? 'es-PE' : 'en-US', {
    style: 'unit', unit: 'month', unitDisplay: 'long'
  });
  function jobDuration(count: number) {
    return <div className="job-duration">
      {duration.format(count)}
      <span aria-hidden="true">
        {Array.from({ length: count }, (_, index) =>
          <i key={index} style={{ animationDelay: index * 28 + 'ms' }}/>)}
      </span>
    </div>;
  }
  const date = (value: string) => format.format(new Date(value + '-01'));
  return <section id="experience">
    <div className="career">
      <div className="career-total">
        <h2>{es ? 'Experiencia profesional' : 'Work experience'}</h2>
        <p><Counter value={years} es={es}/> {es ? 'años' : 'years'}
          {months > 0 && <> <Counter value={months} es={es}/> {es ? (months === 1 ? 'mes' : 'meses') : (months === 1 ? 'month' : 'months')}</>}
        </p>
      </div>
      <ol className="dev-history">
        {jobs.map(({ Icon, ...job }) => <li key={job.start}>
          <details>
            <summary>
              <span className="career-mark" aria-hidden="true"><Icon size={20}/></span>
              <h3>{job.company}</h3>
              <span className="dates">{date(job.start)} – {job.end ? date(job.end) : (es ? 'Actualidad' : 'Present')}</span>
              <ChevronDown aria-hidden="true" size={16}/>
            </summary>
            {jobDuration(monthsWorked([job], now))}
            {job.projects && <div className="career-projects">
              {job.projects.map(project => <div key={project.slug}>
                <a href={projectArticlePath(locale, project.slug)}>{project.name}</a>
                {project.year && <small> · {project.year}</small>}
                <p>{project.description}</p>
              </div>)}
            </div>}
          </details>
          <strong>{job.role}</strong>
          <p>{job.work}</p>
          <small>{job.stack}</small>
        </li>)}
      </ol>
    </div>
    <section className="education" aria-labelledby="education-title">
      <div>
        <h2 id="education-title"><GraduationCap size={21}/> {es ? 'Formación' : 'Education'}</h2>
        <h3>Universidad Privada del Norte</h3>
        <p>{es ? 'Titulado en Ingeniería de Sistemas Computacionales' : 'Professional degree in Computer Systems Engineering'}</p>
        <span><MapPin size={16}/> Trujillo, {es ? 'Perú' : 'Peru'}</span>
      </div>
      <Campus es={es}/>
    </section>
  </section>;
}
