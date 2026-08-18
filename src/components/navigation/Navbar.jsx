import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, Search } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { navLinks } from './navLinks';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';
import { siteConfig } from '../../config/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Container } from '../common/Container';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact'];

export function Navbar({ onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNavClick = (link) => (e) => {
    if (link.to) return;
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/${link.hash}`);
      return;
    }
    const el = document.querySelector(link.hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled ? 'border-border bg-bg/85 backdrop-blur-md py-2' : 'border-transparent bg-transparent py-4'
        }`}
      >
        <Container className="flex items-center justify-between">
          <Link to="/#home" className="flex items-center gap-2 font-mono text-sm font-semibold text-text-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent-green/40 bg-accent-green/10 text-accent-green">
              AK
            </span>
            <span className="hidden sm:inline">ankit.dev</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = link.hash === `#${activeSection}` && location.pathname === '/';
              return link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    location.pathname.startsWith(link.to)
                      ? 'text-accent-green'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={`/${link.hash}`}
                  onClick={handleNavClick(link)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-accent-green' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSearch}
              className="hidden items-center gap-2 rounded-md border border-border px-3 py-2 text-xs text-text-secondary transition-colors hover:border-accent-green/60 hover:text-text-primary sm:flex"
              aria-label="Open search"
            >
              <Search size={14} />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] lg:inline">Ctrl K</kbd>
            </button>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 w-9 items-center justify-center rounded-md border border-border text-text-secondary transition-colors hover:border-accent-green/60 hover:text-text-primary md:flex"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-9 w-9 items-center justify-center rounded-md border border-border text-text-secondary transition-colors hover:border-accent-green/60 hover:text-text-primary md:flex"
            >
              <LinkedInIcon size={16} />
            </a>
            <ThemeToggle className="hidden md:flex" />
            <Link
              to={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener"
              className="hidden items-center gap-2 rounded-md bg-accent-green px-4 py-2 text-sm font-semibold text-[#08130c] transition hover:brightness-110 md:inline-flex"
            >
              <FileText size={14} /> Resume
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-text-primary md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
