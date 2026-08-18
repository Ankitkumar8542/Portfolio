import { SearchX } from 'lucide-react';

export function EmptyState({ title = 'Nothing here yet.', description, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
      <SearchX size={28} className="text-text-muted" />
      <p className="font-semibold text-text-primary">{title}</p>
      {description && <p className="max-w-sm text-sm text-text-secondary">{description}</p>}
      {action}
    </div>
  );
}
