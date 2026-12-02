import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5"
    >
      <div
        className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br ${project.gradient} p-5`}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),transparent_60%)]"
        />
        <div
          aria-hidden
          className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10"
        />
        <span className="relative rounded-md bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          Live preview placeholder
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-foreground">
            {project.title}
          </h3>
          <ExternalLink
            size={18}
            className="mt-1 flex-shrink-0 text-muted transition-colors group-hover:text-accent"
          />
        </div>

        <p className="text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
