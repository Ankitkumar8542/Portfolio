export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  return (
    <div className={`mb-10 flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-green">{eyebrow}</span>
      )}
      <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">{title}</h2>
      {description && <p className="max-w-2xl text-sm text-text-secondary sm:text-base">{description}</p>}
    </div>
  );
}
