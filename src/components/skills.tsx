import { AnimatedSection } from "./animated-section";
import { SectionHeading } from "./section-heading";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="A toolkit built across frontend, backend, databases, and cloud deployment."
        />
      </AnimatedSection>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <AnimatedSection
            key={group.category}
            delay={index * 0.06}
            className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
          >
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
