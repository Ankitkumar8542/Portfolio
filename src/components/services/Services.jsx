import { Server, Layers, Network, Database, ShieldCheck, Code2 } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { services, workflow } from '../../data/services';

const ICON_MAP = { Server, Layers, Network, Database, ShieldCheck };

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Services" title="What I can help build" />

        <div className="mb-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            return (
              <ScrollReveal key={service.title}>
                <div className="h-full rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent-green/40">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-accent-green/30 bg-accent-green/10 text-accent-green">
                    <Icon size={18} />
                  </div>
                  <h3 className="mb-2 font-semibold text-text-primary">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{service.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <SectionHeading eyebrow="Process" title="How I Build Software" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((item) => (
            <ScrollReveal key={item.step}>
              <div className="rounded-lg border border-border bg-surface p-5">
                <span className="font-mono text-xs text-accent-amber">{item.step}</span>
                <h3 className="mt-1 mb-1.5 font-semibold text-text-primary">{item.title}</h3>
                <p className="text-xs leading-relaxed text-text-secondary">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
