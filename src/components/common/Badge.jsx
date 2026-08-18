export function Badge({ children, tone = 'default' }) {
  const tones = {
    default: 'border-border bg-surface2 text-text-secondary',
    accent: 'border-accent-green/30 bg-accent-green/10 text-accent-green',
    amber: 'border-accent-amber/30 bg-accent-amber/10 text-accent-amber',
  };
  return (
    <span className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}
