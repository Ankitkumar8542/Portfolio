import { useState } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollReveal } from '../common/ScrollReveal';
import { skillCategories } from '../../data/skills';
import { SkillDetailPanel } from './SkillDetailPanel';

const PROFICIENCY_DOT = {
  Primary: 'bg-accent-green',
  Strong: 'bg-accent-green/70',
  'Working Knowledge': 'bg-accent-amber',
  Familiar: 'bg-text-muted',
};

export function Skills() {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technical toolkit"
          description="Grouped by area, with an honest proficiency label instead of decorative percentage bars. Click any skill for a breakdown."
        />

        <div className="flex flex-col gap-10">
          {skillCategories.map((category) => (
            <ScrollReveal key={category.category}>
              <h3 className="mb-4 font-mono text-sm uppercase tracking-wide text-text-muted">{category.category}</h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <button
                    key={skill.name}
                    onClick={() => setActiveSkill(skill)}
                    className="group flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-sm text-text-primary transition-colors hover:border-accent-green/50 hover:bg-surface2"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${PROFICIENCY_DOT[skill.proficiency]}`} />
                    {skill.name}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>

      <SkillDetailPanel skill={activeSkill} onClose={() => setActiveSkill(null)} />
    </section>
  );
}
