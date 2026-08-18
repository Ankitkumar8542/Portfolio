import { Container } from '../common/Container';
import { developerStats } from '../../data/developer';

const LABELS = [
  { key: 'projects', label: 'Projects Built' },
  { key: 'technologies', label: 'Technologies' },
  { key: 'apis', label: 'APIs Developed' },
  { key: 'contributions', label: 'GitHub Activity' },
];

export function DeveloperStats() {
  return (
    <div className="border-y border-border bg-surface/40">
      <Container className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
        {LABELS.map(({ key, label }) => (
          <div key={key} className="text-center sm:text-left">
            <div className="font-mono text-2xl font-bold text-accent-green sm:text-3xl">{developerStats[key]}</div>
            <div className="mt-1 text-xs uppercase tracking-wide text-text-muted">{label}</div>
          </div>
        ))}
      </Container>
    </div>
  );
}
