import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { GitHubIcon } from '../components/common/BrandIcons';
import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ArchitectureDiagram } from '../components/projects/ArchitectureDiagram';
import { projects } from '../data/projects';

export function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) document.title = `${project.name} | Ankit Kumar`;
  }, [project]);

  if (!project) return <Navigate to="/404" replace />;

  return (
    <article className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Link to="/#projects" className="mb-6 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-green">
          <ArrowLeft size={15} /> Back to projects
        </Link>

        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
        </div>

        <h1 className="mb-4 text-3xl font-extrabold text-text-primary sm:text-4xl">{project.name}</h1>
        <p className="mb-8 text-lg text-text-secondary">{project.description}</p>

        <div className="mb-10 flex flex-wrap gap-3">
          <Button as="a" href={project.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={16} /> View Code
          </Button>
          {project.demo && (
            <Button as="a" href={project.demo} target="_blank" rel="noopener noreferrer" variant="secondary">
              <ExternalLink size={16} /> Live Demo
            </Button>
          )}
        </div>

        <Section title="Overview & Problem">{project.problem}</Section>
        <Section title="Solution">{project.solution}</Section>

        <h2 className="mb-4 mt-10 text-xl font-bold text-text-primary">Architecture</h2>
        <ArchitectureDiagram layers={project.architecture} />

        <h2 className="mb-4 mt-10 text-xl font-bold text-text-primary">Key Features</h2>
        <ul className="mb-8 grid gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm text-text-secondary">
              {feature}
            </li>
          ))}
        </ul>

        <h2 className="mb-4 mt-10 text-xl font-bold text-text-primary">Technology Stack</h2>
        <div className="mb-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-sm bg-surface2 px-3 py-1.5 font-mono text-xs text-text-secondary">
              {tech}
            </span>
          ))}
        </div>

        <Section title="API Design">{project.apiDesign}</Section>
        <Section title="Database Design">{project.databaseDesign}</Section>
        <Section title="Security">{project.security}</Section>
        <Section title="Challenges">{project.challenges}</Section>
        <Section title="How They Were Solved">{project.challengeSolutions}</Section>
      </Container>
    </article>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="mb-2 text-xl font-bold text-text-primary">{title}</h2>
      <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{children}</p>
    </div>
  );
}
