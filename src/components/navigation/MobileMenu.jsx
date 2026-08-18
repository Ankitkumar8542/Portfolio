import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { X, FileText } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { navLinks } from './navLinks';
import { siteConfig } from '../../config/site';
import { ThemeToggle } from './ThemeToggle';

export function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('no-scroll');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll('a, button');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    panelRef.current?.querySelector('a, button')?.focus();

    return () => {
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleNavigate = (link) => {
    onClose();
    if (link.to) {
      navigate(link.to);
    } else {
      navigate(`/${link.hash}`);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-xs flex-col justify-between border-l border-border bg-surface p-6 md:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
          >
            <div>
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-sm text-accent-green">menu.jsx</span>
                <button onClick={onClose} aria-label="Close menu" className="text-text-secondary hover:text-text-primary">
                  <X size={22} />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavigate(link)}
                    className="rounded-md px-3 py-3 text-left text-base font-medium text-text-primary transition-colors hover:bg-surface2"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4">
              <Link
                to={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener"
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-md bg-accent-green px-4 py-2.5 text-sm font-semibold text-[#08130c]"
              >
                <FileText size={16} /> Resume
              </Link>
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-text-secondary hover:text-text-primary">
                    <GitHubIcon size={20} />
                  </a>
                  <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-text-secondary hover:text-text-primary">
                    <LinkedInIcon size={20} />
                  </a>
                </div>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
