import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { EmptyState } from '../common/EmptyState';
import { ProjectFilters } from './ProjectFilters';
import { ProjectCard } from './ProjectCard';
import { projects } from '../../data/projects';

export function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.tags.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Backend-first projects with real authentication, data modeling and API design — not just UI shells."
        />

        <ProjectFilters active={filter} onChange={setFilter} />

        {filtered.length === 0 ? (
          <EmptyState title="No projects found." description="Try another category." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </Container>
    </section>
  );
}
