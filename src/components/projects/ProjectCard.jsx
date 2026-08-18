import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { Badge } from '../common/Badge';

export function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent-green/40"
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <h3 className="mb-2 text-lg font-bold text-text-primary">{project.name}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">{project.description}</p>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span key={tech} className="rounded-sm bg-surface2 px-2 py-1 font-mono text-[11px] text-text-secondary">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-text-secondary transition-colors hover:text-accent-green"
        >
          <GitHubIcon size={15} /> Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-secondary transition-colors hover:text-accent-green"
          >
            <ExternalLink size={15} /> Live Demo
          </a>
        )}
        <Link
          to={`/projects/${project.slug}`}
          className="ml-auto flex items-center gap-1 font-medium text-accent-green"
        >
          Case Study <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.div>
  );
}
