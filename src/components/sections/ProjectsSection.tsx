import { useState } from 'react';
import { PROJECTS } from '../../data/portfolio';
import type { Project } from '../../types/portfolio';
import { ProjectCard } from '../projects/ProjectCard';
import { ProjectDetailModal } from '../projects/ProjectDetailModal';
import { FadeIn } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

/**
 * Featured Projects section with larger featured cards for flagship projects,
 * a balanced grid, and an interactive Project Detail Modal.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = PROJECTS.filter((project) => project.featured);
  const otherProjects = PROJECTS.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/80 bg-[#111827] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="03 / Featured Projects"
            title="Selected software & web projects"
            description="Practical applications built across mobile development, web content management, and academic system design."
          />
        </FadeIn>

        {/* Larger Featured Project Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.06}>
              <ProjectCard
                project={project}
                onViewDetails={setSelectedProject}
                layout="featured"
              />
            </FadeIn>
          ))}
        </div>

        {/* Additional Project Cards */}
        {otherProjects.length > 0 && (
          <div className="mt-6 grid gap-6">
            {otherProjects.map((project, index) => (
              <FadeIn key={project.id} delay={0.12 + index * 0.06}>
                <ProjectCard
                  project={project}
                  onViewDetails={setSelectedProject}
                  layout="horizontal"
                />
              </FadeIn>
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
