import { useState } from 'react';
import { projectsData } from '../../data/projects';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';
import { SectionHeader } from '../ui/SectionHeader';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="border-b border-[var(--border-hairline)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          code="04 // FEATURED PROJECTS"
          title="Selected engineering work."
          subtitle="Real applications built to solve operational and academic problems—click any project to inspect its full screenshot gallery and architecture."
        />

        <div className="space-y-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
