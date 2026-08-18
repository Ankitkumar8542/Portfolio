import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Home, Code2, FolderGit2, Briefcase, Wrench, FileText, Sun, MessageSquare } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { projects } from '../../data/projects';
import { skillCategories } from '../../data/skills';
import { blogs } from '../../data/blogs';
import { siteConfig } from '../../config/site';
import { useTheme } from '../../context/ThemeContext';

const skillsFlat = skillCategories.flatMap((c) => c.skills.map((s) => ({ ...s, category: c.category })));

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      document.body.classList.add('no-scroll');
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  const commands = useMemo(
    () => [
      { label: 'Go Home', icon: Home, action: () => { navigate('/#home'); } },
      { label: 'View Projects', icon: FolderGit2, action: () => { navigate('/#projects'); } },
      { label: 'View Skills', icon: Code2, action: () => { navigate('/#skills'); } },
      { label: 'Open GitHub', icon: GitHubIcon, action: () => window.open(siteConfig.github, '_blank') },
      { label: 'Open LinkedIn', icon: LinkedInIcon, action: () => window.open(siteConfig.linkedin, '_blank') },
      { label: 'Download Resume', icon: FileText, action: () => window.open(siteConfig.resumeUrl, '_blank') },
      { label: 'Contact Me', icon: MessageSquare, action: () => { navigate('/#contact'); } },
      { label: 'Toggle Theme', icon: Sun, action: toggleTheme },
    ],
    [navigate, toggleTheme]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { commands, projects: [], skills: [], blogs: [] };

    return {
      commands: commands.filter((c) => c.label.toLowerCase().includes(q)),
      projects: projects.filter((p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))),
      skills: skillsFlat.filter((s) => s.name.toLowerCase().includes(q)),
      blogs: blogs.filter((b) => b.title.toLowerCase().includes(q) || b.tags.some((t) => t.toLowerCase().includes(q))),
    };
  }, [query, commands]);

  const flatItems = useMemo(() => {
    const items = [];
    results.commands.forEach((c) => items.push({ type: 'command', data: c }));
    results.projects.forEach((p) => items.push({ type: 'project', data: p }));
    results.skills.forEach((s) => items.push({ type: 'skill', data: s }));
    results.blogs.forEach((b) => items.push({ type: 'blog', data: b }));
    return items;
  }, [results]);

  const runItem = (item) => {
    if (!item) return;
    if (item.type === 'command') item.data.action();
    if (item.type === 'project') navigate(`/projects/${item.data.slug}`);
    if (item.type === 'blog') navigate(`/blog/${item.data.slug}`);
    if (item.type === 'skill') navigate('/#skills');
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, flatItems.length - 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      runItem(flatItems[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed left-1/2 top-24 z-[80] w-[92%] max-w-xl -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
            onKeyDown={handleKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search size={16} className="text-text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
                placeholder="Search projects, skills, posts, or type a command..."
                className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-muted">Esc</kbd>
            </div>

            <div className="max-h-96 overflow-y-auto py-2">
              {flatItems.length === 0 && (
                <p className="px-4 py-6 text-center text-sm text-text-secondary">No results found.</p>
              )}

              {results.commands.length > 0 && (
                <Group title="Commands">
                  {results.commands.map((c) => (
                    <Row
                      key={c.label}
                      icon={c.icon}
                      label={c.label}
                      active={flatItems[activeIndex]?.data === c}
                      onClick={() => runItem({ type: 'command', data: c })}
                    />
                  ))}
                </Group>
              )}

              {results.projects.length > 0 && (
                <Group title="Projects">
                  {results.projects.map((p) => (
                    <Row
                      key={p.slug}
                      icon={FolderGit2}
                      label={p.name}
                      active={flatItems[activeIndex]?.data === p}
                      onClick={() => runItem({ type: 'project', data: p })}
                    />
                  ))}
                </Group>
              )}

              {results.skills.length > 0 && (
                <Group title="Skills">
                  {results.skills.map((s) => (
                    <Row
                      key={s.name}
                      icon={Wrench}
                      label={s.name}
                      active={flatItems[activeIndex]?.data === s}
                      onClick={() => runItem({ type: 'skill', data: s })}
                    />
                  ))}
                </Group>
              )}

              {results.blogs.length > 0 && (
                <Group title="Blog">
                  {results.blogs.map((b) => (
                    <Row
                      key={b.slug}
                      icon={Briefcase}
                      label={b.title}
                      active={flatItems[activeIndex]?.data === b}
                      onClick={() => runItem({ type: 'blog', data: b })}
                    />
                  ))}
                </Group>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Group({ title, children }) {
  return (
    <div className="mb-1">
      <p className="px-4 pb-1 pt-2 font-mono text-[10px] uppercase tracking-wide text-text-muted">{title}</p>
      {children}
    </div>
  );
}

function Row({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
        active ? 'bg-surface2 text-accent-green' : 'text-text-primary hover:bg-surface2'
      }`}
    >
      <Icon size={15} className="text-text-muted" />
      {label}
    </button>
  );
}
