import { ArrowUpRight, BookOpen, Github, Globe2, Apple, MonitorDown, Terminal, ShoppingBag } from 'lucide-react';
import StoreLink from '@/components/StoreLink';
import type { Project } from '@/lib/types';
import type { Dict } from '@/lib/locale';

type ProjectLinkProps = {
  project: Project;
  dict: Dict;
  articlePath?: string;
};

export function ProjectPrimaryLink({ project, dict, articlePath }: ProjectLinkProps) {
  const href = articlePath ?? project.links?.web;
  if (!href) return null;

  const label = articlePath ? dict.readProject : project.slug === 'leasy-ops' ? 'Backoffice' : dict.viewSite;
  const Icon = articlePath ? BookOpen : Globe2;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary" aria-label={`${label}: ${project.i18n.name}`}>
      <Icon size={17} aria-hidden="true" /> {label} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export default function ProjectLinks({ project, dict, articlePath }: ProjectLinkProps) {
  const publicRepos = project.repos?.filter((repo) => repo.isPublic) || [];
  return (
    <>
      <div className="project-links">
        <ProjectPrimaryLink project={project} dict={dict} articlePath={articlePath} />
        {project.links?.playStore && <StoreLink href={project.links.playStore} platform="android" />}
        {project.links?.appStore && <StoreLink href={project.links.appStore} platform="ios" />}
        {project.links?.windows && <a href={project.links.windows} target="_blank" rel="noreferrer" className="project-link project-link-outline">
          <MonitorDown size={17} /> Windows <ArrowUpRight size={16} />
        </a>}
        {project.links?.macOS && <a href={project.links.macOS} target="_blank" rel="noreferrer" className="project-link project-link-outline">
          <Apple size={17} /> macOS <ArrowUpRight size={16} />
        </a>}
        {project.links?.linux && <a href={project.links.linux} target="_blank" rel="noreferrer" className="project-link project-link-outline">
          <Terminal size={17} /> Linux <ArrowUpRight size={16} />
        </a>}
        {project.links?.msStore && <a href={project.links.msStore} target="_blank" rel="noreferrer" className="project-link project-link-outline">
          <ShoppingBag size={17} /> Microsoft Store <ArrowUpRight size={16} />
        </a>}
      </div>
      {publicRepos.length > 0 && <div className="project-repos" role="group" aria-label={dict.repos}>
          {publicRepos.map((repo) => <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer" className="project-repo-link">
            <Github size={14} aria-hidden="true" /> {repo.label || dict.viewRepo} <ArrowUpRight size={12} aria-hidden="true" />
          </a>)}
      </div>}
    </>
  );
}
