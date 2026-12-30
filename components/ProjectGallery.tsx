'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Project } from '@/lib/types';
import type { Dict } from '@/lib/locale';
import ProjectCard from './ProjectCard';

const previewCount = 6;

export default function ProjectGallery({ projects, locale, dict }: { projects: Project[]; locale: 'es' | 'en'; dict: Dict }) {
  const [expanded, setExpanded] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const visible = expanded ? projects : projects.slice(0, previewCount);
  const es = locale === 'es';
  const label = expanded
    ? (es ? 'Ver menos proyectos' : 'Show fewer projects')
    : (es ? `Ver los ${projects.length} proyectos` : `View all ${projects.length} projects`);
  const Icon = expanded ? ChevronUp : ChevronDown;

  useEffect(() => {
    if (!expanded) return;
    const firstNew = grid.current?.children[previewCount];
    firstNew?.querySelector<HTMLElement>('a, button, summary')?.focus({ preventScroll: true });
    firstNew?.scrollIntoView({ block: 'nearest' });
  }, [expanded]);

  function toggle() {
    setExpanded(!expanded);
    if (expanded) grid.current?.scrollIntoView({ block: 'start' });
  }

  return <>
    <div ref={grid} id="all-projects" className="project-list">
      {visible.map((project, index) => (
        <ProjectCard key={project.id} project={project} dict={dict} index={index} locale={locale} />
      ))}
    </div>
    {projects.length > previewCount && (
      <button type="button" className="gallery-toggle" aria-expanded={expanded}
        aria-controls="all-projects" onClick={toggle}>
        {label} <Icon size={18} aria-hidden="true" />
      </button>
    )}
  </>;
}
