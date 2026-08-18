import { projectFilters } from '../../data/projects';

export function ProjectFilters({ active, onChange }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
      {projectFilters.map((filter) => (
        <button
          key={filter}
          role="tab"
          aria-selected={active === filter}
          onClick={() => onChange(filter)}
          className={`rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors ${
            active === filter
              ? 'border-accent-green/50 bg-accent-green/10 text-accent-green'
              : 'border-border text-text-secondary hover:text-text-primary'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
