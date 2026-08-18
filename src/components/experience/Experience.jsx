import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { Badge } from '../common/Badge';
import { experience } from '../../data/experience';
import { education } from '../../data/education';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Experience" title="Timeline" />

        <div className="relative flex flex-col gap-8 border-l border-border pl-8">
          {experience.map((item) => (
            <ScrollReveal key={`${item.organization}-${item.date}`} className="relative">
              <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-accent-green bg-bg" />
              <div className="rounded-lg border border-border bg-surface p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-text-primary">{item.role}</h3>
                  <span className="font-mono text-xs text-text-muted">{item.date}</span>
                </div>
                <p className="mb-1 text-sm font-medium text-accent-green">{item.organization} · {item.type}</p>
                <p className="mb-3 text-sm text-text-secondary">{item.description}</p>
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <ul className="list-inside list-disc space-y-1 text-xs text-text-secondary">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal className="relative">
            <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-accent-amber bg-bg" />
            <div className="rounded-lg border border-border bg-surface p-5">
              <h3 className="mb-1 font-semibold text-text-primary">{education.degree}</h3>
              <p className="mb-1 text-sm font-medium text-accent-amber">{education.institution} · {education.timeline}</p>
              <p className="mb-3 text-sm text-text-secondary">{education.focus}</p>
              <div className="flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <Badge key={course} tone="amber">{course}</Badge>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
