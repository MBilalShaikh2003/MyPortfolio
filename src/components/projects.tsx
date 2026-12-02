import { AnimatedSection } from "./animated-section";
import { SectionHeading } from "./section-heading";
import { ProjectCard } from "./project-card";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="A selection of production apps I've built and shipped, from booking systems to e-commerce platforms."
        />
      </AnimatedSection>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <AnimatedSection key={project.title} delay={index * 0.08}>
            <ProjectCard project={project} />
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
