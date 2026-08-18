import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk"
          description="Have a role, project, or question? I read every message."
        />
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <ScrollReveal className="rounded-lg border border-border bg-surface/60 p-6 sm:p-8">
            <ContactForm />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <ContactInfo />
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
