'use client';

import { useRef } from 'react';
import { motion, useInView, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, ChevronDown, DollarSign } from 'lucide-react';
import ProjectLinks from './ProjectLinks';
import ProjectLogo from './ProjectLogo';
import './project-art.css';
import { parseProjectArticle, projectArticlePath, type ProjectLocale } from '@/lib/project-article';
import type { Project } from '@/lib/types';
import type { Dict } from '@/lib/locale';

export default function ProjectCard({ project, dict, index, locale }: { project: Project; dict: Dict; index: number; locale: ProjectLocale }) {
  const preview = useRef<HTMLDivElement>(null);
  const visible = useInView(preview);
  const market = ['fundedhero', 'fundedhero-futures', 'neurafunded', 'umbral'].includes(project.slug);
  const color = project.color || '#a9f04d';
  const style = { '--project-accent': color } as MotionStyle;
  const isGameServerExperiment = project.slug === 'game-server-experiments';
  const articlePath = parseProjectArticle(project.i18n.longDescription) ? projectArticlePath(locale, project.slug) : undefined;
  const href = project.links?.web;
  const VisualTag = href ? 'a' : 'div';

  return (
    <motion.article
      className={`project-card ${index % 2 ? 'project-card-reverse' : ''}`}
      style={style}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.13 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <VisualTag
        className="project-visual"
        href={href || undefined}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        aria-label={href ? `${dict.viewSite}: ${project.i18n.name}` : undefined}
      >
        <div ref={preview} className="project-visual-grid" aria-hidden="true" />
        <div className="project-art" data-project={project.slug} data-visible={visible} aria-hidden="true">
          {market && <svg viewBox="0 0 400 100" preserveAspectRatio="none">
            <path pathLength="100" d="M-5 80 36 62 54 69 90 41 112 57 142 36 191 65 228 51 262 67 309 23 340 38 406 5"/>
          </svg>}
          {project.slug === 'contahub' ? <>
            <span className="ledger"><DollarSign size={24}/></span>
            <span className="ledger credit"><DollarSign size={24}/></span>
          </> : <i/>}
        </div>
        <span className="project-visual-index">{String(index + 1).padStart(2, '0')} / {project.year || (isGameServerExperiment ? 'LAB' : project.isMobile ? 'APP' : 'WEB')}</span>
        <ProjectLogo slug={project.slug} name={project.i18n.name} thumbnail={project.slug === 'nexode' ? '/projects/nexo.webp' : project.thumbnail} locale={locale} />
        <span className="project-visual-corner" aria-hidden="true"><ArrowUpRight size={25} strokeWidth={1.4} /></span>
      </VisualTag>

      <div className="project-copy">
        <div className="project-meta"><span className="project-meta-line" />{isGameServerExperiment ? 'OPEN SOURCE EXPERIMENT' : project.isMobile ? 'APP + WEB' : 'DIGITAL PRODUCT'} <span className="project-meta-separator">/</span> {String(index + 1).padStart(2, '0')}</div>
        <h3>{project.i18n.name}</h3>
        {project.i18n.tagline && <p className="project-tagline">{project.i18n.tagline}</p>}
        {(project.i18n.description || project.tech?.length > 0) && (
          <details className="project-details">
            <summary>{locale === 'es' ? 'Detalles y tecnologías' : 'Details and tech stack'} <ChevronDown size={16} aria-hidden="true"/></summary>
            {project.i18n.description && <p className="project-description">{project.i18n.description}</p>}
            {project.tech?.length > 0 && <div className="project-tech">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>}
          </details>
        )}

        <ProjectLinks project={project} dict={dict} articlePath={articlePath} />
      </div>
    </motion.article>
  );
}
