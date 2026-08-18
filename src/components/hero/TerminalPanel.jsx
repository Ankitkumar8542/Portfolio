import { motion } from 'framer-motion';

const LINES = [
  { prompt: true, text: 'whoami' },
  { text: 'ankit@developer:~$ ./build-future.sh' },
  { gap: true },
  { text: 'Java', dim: true },
  { text: 'Spring Boot', dim: true },
  { text: 'React', dim: true },
  { text: 'PostgreSQL', dim: true },
  { text: 'Redis', dim: true },
  { gap: true },
  { text: 'Status:', dim: true },
  { text: '✓ Building', check: true },
  { text: '✓ Learning', check: true },
  { text: '✓ Shipping', check: true },
];

export function TerminalPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="w-full max-w-md overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-green/70" />
        <span className="ml-3 font-mono text-[11px] text-text-muted">bash — ankit@developer</span>
      </div>
      <div className="space-y-1.5 px-5 py-5 font-mono text-[13px] leading-relaxed">
        {LINES.map((line, i) =>
          line.gap ? (
            <div key={i} className="h-2" />
          ) : (
            <div key={i} className={line.check ? 'text-accent-green' : line.dim ? 'text-text-secondary' : 'text-text-primary'}>
              {line.prompt && <span className="text-accent-green">$ </span>}
              {line.text}
            </div>
          )
        )}
      </div>
    </motion.div>
  );
}
