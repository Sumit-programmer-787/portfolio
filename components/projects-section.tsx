"use client"

import { AnimatedSection } from "@/components/animated-section"
import { ProjectCard } from "@/components/projects/project-card"
import { projects, type ProjectId } from "@/components/projects/project-data"

export function ProjectsSection({
  screenshots,
}: {
  screenshots: Partial<Record<ProjectId, string | null>>
}) {
  return (
    <section id="projects" className="scroll-mt-16 py-16 px-4 bg-white dark:bg-gray-800 relative">
      <div className="container mx-auto max-w-6xl relative z-10">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Projects</h2>
        </AnimatedSection>

        <div className="space-y-10">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} screenshot={screenshots[project.id]} />
          ))}
        </div>
      </div>
    </section>
  )
}
