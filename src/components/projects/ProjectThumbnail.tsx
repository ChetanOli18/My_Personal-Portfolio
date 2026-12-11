import { Home, ImageIcon, Newspaper, ShieldCheck } from 'lucide-react';
import type { Project } from '../../types/portfolio';

interface ProjectThumbnailProps {
  project: Project;
  className?: string;
}

const ICON_MAP = {
  shield: ShieldCheck,
  newspaper: Newspaper,
  home: Home,
} as const;

/**
 * Renders the project's real screenshot when `imageUrl` is supplied,
 * framing mobile screenshots inside a centered device showcase and
 * desktop screenshots edge-to-edge. Falls back to a clean placeholder.
 */
export function ProjectThumbnail({
  project,
  className = '',
}: ProjectThumbnailProps) {
  const DomainIcon = ICON_MAP[project.thumbnailIcon];

  if (project.imageUrl) {
    if (project.category === 'Mobile App') {
      return (
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B1120] p-4 ${className}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.14),transparent_70%)]"
          />
          <div className="relative h-full overflow-hidden rounded-xl border border-slate-700/80 bg-[#0B1120] shadow-xl shadow-black/40">
            <img
              src={project.imageUrl}
              alt={`${project.title} mobile app screenshot`}
              className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative overflow-hidden bg-[#0B1120] ${className}`}
      >
        <img
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B1120] p-6 text-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.12),transparent_70%)]"
      />

      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 shadow-inner">
        <DomainIcon className="h-7 w-7 text-[#60A5FA]" aria-hidden="true" />
      </div>

      <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#0B1120]/85 px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
        <ImageIcon className="h-3 w-3 text-[#3B82F6]" aria-hidden="true" />
        <span>{project.thumbnailLabel}</span>
      </div>
    </div>
  );
}
