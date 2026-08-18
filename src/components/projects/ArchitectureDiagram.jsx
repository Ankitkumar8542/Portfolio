import { ChevronDown } from 'lucide-react';

export function ArchitectureDiagram({ layers }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-border bg-surface p-6">
      {layers.map((layer, i) => (
        <div key={layer} className="flex flex-col items-center gap-1">
          <div className="w-full min-w-[200px] rounded-md border border-border bg-surface2 px-4 py-2.5 text-center font-mono text-sm text-text-primary">
            {layer}
          </div>
          {i < layers.length - 1 && <ChevronDown size={16} className="text-text-muted" />}
        </div>
      ))}
    </div>
  );
}
