import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { TerminalPanel } from '../hero/TerminalPanel';
import { developer } from '../../data/developer';

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="About" title="Backend engineer, full-stack by necessity" />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <ScrollReveal className="flex flex-col gap-4">
            {developer.bio.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-text-secondary sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2">
              {developer.principles.map((principle) => (
                <div key={principle.title} className="rounded-md border border-border bg-surface p-4">
                  <h3 className="mb-1 text-sm font-semibold text-text-primary">{principle.title}</h3>
                  <p className="text-xs leading-relaxed text-text-secondary">{principle.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="flex items-start justify-center lg:justify-end">
            <TerminalPanel />
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
