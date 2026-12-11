import { ArrowUpRight, Eye, FolderGit2 } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { isValidHttpUrl } from '../../utils/url';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  layout?: 'featured' | 'horizontal';
}

/**
 * Reusable project card displaying thumbnail, metadata, features,
 * tech stack badges, GitHub/live actions, and View Details trigger.
 */
export function ProjectCard({
  project,
  onViewDetails,
  layout = 'featured',
}: ProjectCardProps) {
  const hasRealRepo = isValidHttpUrl(project.repoUrl);
  const hasRealLive = isValidHttpUrl(project.liveUrl);
  const isHorizontal = layout === 'horizontal';

  return (
    <article
      className={`group flex h-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B1120] transition-colors duration-200 hover:border-[#3B82F6]/40 ${
        isHorizontal ? 'flex-col lg:flex-row' : 'flex-col'
      }`}
    >
      <ProjectThumbnail
        project={project}
        className={
          isHorizontal
            ? 'aspect-[16/10] w-full shrink-0 border-b border-slate-800/90 lg:aspect-auto lg:w-2/5 lg:border-b-0 lg:border-r'
            : 'aspect-[16/9] w-full border-b border-slate-800/90'
        }
      />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="accent">{project.category}</Badge>
            {project.featured && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#60A5FA]">
                Featured Project
              </span>
            )}
          </div>

          <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F8FAFC]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
            {project.description}
          </p>

          {project.features.length > 0 && (
            <div className="mt-5 border-t border-slate-800/80 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Key Features
              </p>
              <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                {project.features.slice(0, 4).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              {project.features.length > 4 && (
                <p className="mt-2 font-mono text-[11px] text-[#94A3B8]">
                  +{project.features.length - 4} more features in details
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 border-t border-slate-800/80 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => onViewDetails(project)}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              View Details
            </Button>

            {hasRealRepo ? (
              <Button
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </Button>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => onViewDetails(project)}
                title="Repository URL pending — view details"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub Link Pending
              </Button>
            )}

            {hasRealLive && project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
