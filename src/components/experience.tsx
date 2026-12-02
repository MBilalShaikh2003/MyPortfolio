import { AnimatedSection } from "./animated-section";
import { SectionHeading } from "./section-heading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="A quick timeline of my professional journey so far."
        />
      </AnimatedSection>

      <div className="relative ml-2 border-l border-border pl-8">
        {experience.map((item, index) => (
          <AnimatedSection
            key={`${item.company}-${item.period}`}
            delay={index * 0.1}
            className="relative pb-12 last:pb-0"
          >
            <span
              className={`absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background ${
                item.current ? "bg-accent" : "bg-muted"
              }`}
            >
              {item.current && (
                <span className="absolute h-5 w-5 animate-ping rounded-full bg-accent/60" />
              )}
            </span>

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                {item.role} · <span className="text-accent">{item.company}</span>
              </h3>
              <span className="text-sm text-muted">{item.period}</span>
            </div>

            <ul className="mt-3 flex flex-col gap-2">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
