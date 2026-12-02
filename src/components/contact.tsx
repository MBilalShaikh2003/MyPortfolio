import { Mail, MessageCircle } from "lucide-react";
import { AnimatedSection } from "./animated-section";
import { SectionHeading } from "./section-heading";
import { ContactForm } from "./contact-form";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { profile } from "@/data/profile";

const contactLinks = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "WhatsApp", href: profile.whatsapp, icon: MessageCircle },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, icon: GithubIcon },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          description="Have a project in mind or just want to say hi? My inbox is always open."
        />
      </AnimatedSection>

      <div className="grid gap-10 md:grid-cols-5">
        <AnimatedSection delay={0.1} className="flex flex-col gap-4 md:col-span-2">
          {contactLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon size={18} />
              </span>
              <span className="text-sm font-medium text-foreground">
                {label}
              </span>
            </a>
          ))}
        </AnimatedSection>

        <AnimatedSection
          delay={0.2}
          className="rounded-2xl border border-border bg-card p-6 md:col-span-3"
        >
          <ContactForm />
        </AnimatedSection>
      </div>
    </section>
  );
}
