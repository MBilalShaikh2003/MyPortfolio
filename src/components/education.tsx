import { GraduationCap } from "lucide-react";
import { AnimatedSection } from "./animated-section";
import { SectionHeading } from "./section-heading";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading eyebrow="Education" title="Academic background" />
      </AnimatedSection>

      <div className="flex flex-col gap-4">
        {education.map((item, index) => (
          <AnimatedSection
            key={item.degree}
            delay={index * 0.1}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <GraduationCap size={22} />
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{item.degree}</h3>
                <p className="text-sm text-muted">{item.school}</p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="text-sm font-medium text-accent">
                {item.period}
              </span>
              {item.detail && (
                <span className="text-sm text-muted">{item.detail}</span>
              )}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
