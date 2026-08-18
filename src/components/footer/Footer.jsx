import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { Container } from '../common/Container';
import { siteConfig } from '../../config/site';
import { navLinks } from '../navigation/navLinks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold text-text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent-green/40 bg-accent-green/10 text-accent-green">
              AK
            </span>
            {siteConfig.name}
          </div>
          <p className="max-w-xs text-sm text-text-secondary">
            Java Backend Developer building secure, scalable and production-ready applications.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">Navigate</h3>
          <ul className="flex flex-col gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <Link to={link.to} className="text-text-secondary transition-colors hover:text-accent-green">
                    {link.label}
                  </Link>
                ) : (
                  <a href={`/${link.hash}`} className="text-text-secondary transition-colors hover:text-accent-green">
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">Connect</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-secondary transition-colors hover:text-accent-green">
                <GitHubIcon size={15} /> GitHub
              </a>
            </li>
            <li>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-secondary transition-colors hover:text-accent-green">
                <LinkedInIcon size={15} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-text-secondary transition-colors hover:text-accent-green">
                <Mail size={15} /> Email
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">Resume</h3>
          <Link
            to={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm text-text-primary transition-colors hover:border-accent-green/60 hover:text-accent-green"
          >
            Download Resume
          </Link>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-text-muted sm:flex-row">
          <span>© {year} {siteConfig.name}. All rights reserved.</span>
          <span>Built with React + Vite · Designed & engineered by {siteConfig.name}</span>
        </Container>
      </div>
    </footer>
  );
}
