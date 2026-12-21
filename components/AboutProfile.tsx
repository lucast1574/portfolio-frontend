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
      work: es ? 'Lideré el desarrollo de Leasy Ops. Construí la app de visitas, los servicios en Django y el panel de supervisión en Svelte para los equipos de operaciones.' : 'Led development of Leasy Ops. Built the field app, Django services and Svelte dashboard that operations teams use to supervise site visits.',
      stack: 'Flutter · Dart · Django · PostgreSQL · Svelte'
    },
    {
      company: 'ApturaLabs',
      start: '2025-07', end: '2026-02', Icon: Layers,
      role: es ? 'Desarrollador full stack' : 'Full-stack developer',
      work: es ? 'Desarrollé la interfaz de Bespire en Next.js y su API GraphQL con NestJS y MongoDB. También trabajé en la web de Aptura con Astro.' : 'Built the Bespire interface in Next.js and its GraphQL API with NestJS and MongoDB. Also worked on Aptura’s website with Astro.',
      stack: 'TypeScript · Next.js · NestJS · GraphQL · MongoDB'
    },
    {
      company: 'ElecCorp',
      start: '2024-12', end: '2025-05', Icon: Braces,
      role: es ? 'Desarrollador full stack' : 'Full-stack developer',
      work: es ? 'Implementé servicios en Go para consultar la red Solana y gestionar transacciones desde aplicaciones web en Vue.js.' : 'Implemented Go services to query the Solana network and manage transactions from Vue.js applications.',
      stack: 'Go · Docker · Solana RPC · Vue.js'
    },
    {
      company: 'ElecCorp',
      start: '2024-03', end: '2024-07', Icon: BrainCircuit,
      role: es ? 'Ingeniero de machine learning' : 'Machine learning engineer',
      work: es ? 'Desarrollé y entrené agentes de aprendizaje por refuerzo con Python y PyTorch.' : 'Developed and trained reinforcement learning agents using Python and PyTorch.',
      stack: 'Python · PyTorch'
    },
    {
      company: 'Neopatron Technologies',
      start: '2022-01', end: '2024-02', Icon: Cloud,
      role: es ? 'Desarrollador full stack y móvil' : 'Full-stack and mobile developer',
      work: es
        ? 'Desarrollé Nexode para desplegar servicios y bases de datos. En SheepLink implementé el registro de asistencia, en The Date las confirmaciones de invitados y en Harkai los reportes geolocalizados y las alertas por zona.'
        : 'Built Nexode to deploy services and databases. Developed attendance tracking for SheepLink, guest RSVPs for The Date, and location-based incident reports and alerts for Harkai.',
      stack: 'TypeScript · Next.js · NestJS · Go · Flutter · MongoDB · Docker Swarm'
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
