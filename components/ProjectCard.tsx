'use client';

import { motion, type MotionStyle } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectLinks from './ProjectLinks';
import { parseProjectArticle, projectArticlePath, type ProjectLocale } from '@/lib/project-article';
import { useState } from 'react';
import type { Project } from '@/lib/types';
import type { Dict } from '@/lib/locale';

export default function ProjectCard({ project, dict, index, locale }: { project: Project; dict: Dict; index: number; locale: ProjectLocale }) {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const bundledLogo = project.slug === 'vidrios-veca' ? '/projects/vidrios-veca.svg' : undefined;
  const thumbnail = [project.thumbnail, bundledLogo].find((url) => url && !failedImages.includes(url));
  const color = project.color || '#a9f04d';
  const style = { '--project-accent': color } as MotionStyle;
  const isGameServerExperiment = project.slug === 'game-server-experiments';
  const articlePath = parseProjectArticle(project.i18n.longDescription) ? projectArticlePath(locale, project.slug) : undefined;
  const href = articlePath ?? project.links?.web;
  const VisualTag = href ? 'a' : 'div';
  const VisualArrow = articlePath ? ArrowRight : ArrowUpRight;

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
        target={!articlePath && href ? '_blank' : undefined}
        rel={!articlePath && href ? 'noopener noreferrer' : undefined}
        aria-label={href ? `${articlePath ? dict.readProject : dict.viewSite}: ${project.i18n.name}` : undefined}
      >
        <div className="project-visual-grid" aria-hidden="true" />
        <span className="project-visual-index">{String(index + 1).padStart(2, '0')} / {project.year || (isGameServerExperiment ? 'LAB' : project.isMobile ? 'APP' : 'WEB')}</span>
        {thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={thumbnail} className="project-image" src={thumbnail} alt={`${project.i18n.name} logo`} loading="lazy" decoding="async" onError={() => setFailedImages((failed) => [...failed, thumbnail])} />
        ) : (
          <span className="project-fallback" aria-hidden="true">{project.i18n.name?.slice(0, 2).toUpperCase()}</span>
        )}
        <span className="project-visual-corner" aria-hidden="true"><VisualArrow size={25} strokeWidth={1.4} /></span>
      </VisualTag>

      <div className="project-copy">
        <div className="project-meta"><span className="project-meta-line" />{isGameServerExperiment ? 'OPEN SOURCE EXPERIMENT' : project.isMobile ? 'APP + WEB' : 'DIGITAL PRODUCT'} <span className="project-meta-separator">/</span> {String(index + 1).padStart(2, '0')}</div>
        <h3>{articlePath ? <a href={articlePath}>{project.i18n.name}</a> : project.i18n.name}</h3>
        {project.i18n.tagline && <p className="project-tagline">{project.i18n.tagline}</p>}
        {project.i18n.description && <p className="project-description">{project.i18n.description}</p>}
        {project.tech?.length > 0 && <div className="project-tech">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>}

        <ProjectLinks project={project} dict={dict} />
      </div>
    </motion.article>
  );
}
