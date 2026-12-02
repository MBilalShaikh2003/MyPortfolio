import { AnimatedSection } from "./animated-section";
import { SectionHeading } from "./section-heading";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading eyebrow="About" title="A bit about me" />
      </AnimatedSection>

      <div className="grid gap-10 md:grid-cols-5">
        <AnimatedSection delay={0.1} className="md:col-span-3">
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="md:col-span-2">
          <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-6">
            <div>
              <dt className="text-sm text-muted">Experience</dt>
              <dd className="text-xl font-semibold text-foreground">1.5+ yrs</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Based in</dt>
              <dd className="text-xl font-semibold text-foreground">Karachi</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Projects shipped</dt>
              <dd className="text-xl font-semibold text-foreground">4+</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Graduating</dt>
              <dd className="text-xl font-semibold text-foreground">Nov 2026</dd>
            </div>
          </dl>
        </AnimatedSection>
      </div>
    </section>
  );
}
