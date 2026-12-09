import { ArrowUpRight, Github, Globe2, Apple, MonitorDown, Terminal, ShoppingBag } from 'lucide-react';
import StoreLink from '@/components/StoreLink';
import type { Project } from '@/lib/types';
import type { Dict } from '@/lib/locale';

export default function ProjectLinks({ project, dict }: { project: Project; dict: Dict }) {
  const publicRepos = project.repos?.filter((repo) => repo.isPublic) || [];
  return (
    <>
      <div className="project-links">
        {project.links?.web && <a href={project.links.web} target="_blank" rel="noreferrer" className="project-link project-link-primary">
          <Globe2 size={17} /> {project.slug === 'leasy-ops' ? 'Backoffice' : dict.viewSite} <ArrowUpRight size={16} />
        </a>}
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
