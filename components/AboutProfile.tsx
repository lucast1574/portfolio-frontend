import { Braces, ChevronDown, BrainCircuit, Cloud, GraduationCap, Layers, MapPin, Smartphone } from 'lucide-react';
import { monthsWorked } from '@/lib/experience';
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
        ? 'Desarrollé Nexode para desplegar aplicaciones y bases de datos. Trabajé en The Date y Save the Date, dos plataformas web de invitaciones inteligentes, y en SheepLink, un CRM para la gestión de iglesias. Implementé alertas por zona en Harkai y desarrollé funciones de trading simulado para Pearpetuals, NeuraFunded, FundedHero y FundedHero Futures.'
        : 'I built Nexode to deploy applications and databases. I worked on The Date and Save the Date, two web platforms for smart invitations, and on SheepLink, a CRM for church management. I implemented location-based alerts in Harkai and built simulated trading features for Pearpetuals, NeuraFunded, FundedHero and FundedHero Futures.',
      stack: 'TypeScript · Next.js · NestJS · Go · Flutter · Svelte · PostgreSQL · MongoDB · Docker Swarm'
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
