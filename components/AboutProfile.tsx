import { BriefcaseBusiness, GraduationCap } from 'lucide-react';

export default function AboutProfile({ locale }: { locale: 'es' | 'en' }) {
  const es = locale === 'es';
  const jobs = [
    {
      company: 'Leasy',
      dates: es ? 'Mar 2026 – Actualidad' : 'Mar 2026 – Present',
      role: es ? 'Ingeniero full stack y móvil' : 'Full-stack & mobile engineer',
      work: es ? 'Lideré el desarrollo de Leasy Ops. Construí la app de visitas, los servicios en Django y el panel de supervisión en Svelte para los equipos de operaciones.' : 'Led development of Leasy Ops. Built the field app, Django services and Svelte dashboard that operations teams use to supervise site visits.',
      stack: 'Flutter · Dart · Django · PostgreSQL · Svelte'
    },
    {
      company: 'ApturaLabs',
      dates: 'Jul 2025 – Feb 2026',
      role: es ? 'Desarrollador full stack' : 'Full-stack developer',
      work: es ? 'Desarrollé la interfaz de Bespire en Next.js y su API GraphQL con NestJS y MongoDB. También trabajé en la web de Aptura con Astro.' : 'Built the Bespire interface in Next.js and its GraphQL API with NestJS and MongoDB. Also worked on Aptura’s website with Astro.',
      stack: 'TypeScript · Next.js · NestJS · GraphQL · MongoDB'
    },
    {
      company: 'ElecCorp',
      dates: es ? 'Dic 2024 – May 2025' : 'Dec 2024 – May 2025',
      role: es ? 'Desarrollador full stack' : 'Full-stack developer',
      work: es ? 'Implementé servicios en Go para consultar la red Solana y gestionar transacciones desde aplicaciones web en Vue.js.' : 'Implemented Go services to query the Solana network and manage transactions from Vue.js applications.',
      stack: 'Go · Docker · Solana RPC · Vue.js'
    },
    {
      company: 'ElecCorp',
      dates: 'Mar 2024 – Jul 2024',
      role: es ? 'Ingeniero de machine learning' : 'Machine learning engineer',
      work: es ? 'Desarrollé y entrené agentes de aprendizaje por refuerzo con Python y PyTorch.' : 'Developed and trained reinforcement learning agents using Python and PyTorch.',
      stack: 'Python · PyTorch'
    },
    {
      company: 'Neopatron Technologies',
      dates: es ? 'Ene 2022 – Feb 2024' : 'Jan 2022 – Feb 2024',
      role: es ? 'Desarrollador full stack y móvil' : 'Full-stack and mobile developer',
      work: es
        ? 'Desarrollé Nexode para desplegar servicios y bases de datos. En SheepLink implementé el registro de asistencia, en The Date las confirmaciones de invitados y en Harkai los reportes geolocalizados y las alertas por zona.'
        : 'Built Nexode to deploy services and databases. Developed attendance tracking for SheepLink, guest RSVPs for The Date, and location-based incident reports and alerts for Harkai.',
      stack: 'TypeScript · Next.js · NestJS · Go · Flutter · MongoDB · Docker Swarm'
    }
  ];
  return <section id="experience">
    <h2><BriefcaseBusiness size={19}/>{es ? 'Experiencia profesional' : 'Work experience'}</h2>
    <ol className="dev-history">
      {jobs.map(job => <li key={job.dates}>
        <div><h3>{job.company} <span>· {job.role}</span></h3><span className="dates">{job.dates}</span></div>
        <p>{job.work}</p>
        <small>{job.stack}</small>
      </li>)}
    </ol>
    <h2><GraduationCap size={20}/>{es ? 'Formación' : 'Education'}</h2>
    <p className="education">
      <strong>{es ? 'Titulado en Ingeniería de Sistemas Computacionales' : 'Professional degree in Computer Systems Engineering'}</strong>
      <br />Universidad Privada del Norte · Trujillo, {es ? 'Perú' : 'Peru'}
    </p>
  </section>;
}
