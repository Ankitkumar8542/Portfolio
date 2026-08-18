import { useEffect, useState } from 'react';
import { Star, GitFork } from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Skeleton } from '../common/Skeleton';
import { fetchGithubProfile } from '../../services/githubService';
import { siteConfig, featureFlags } from '../../config/site';

export function GithubActivity() {
  const [state, setState] = useState('loading'); // loading | success | error | disabled

  const [data, setData] = useState(null);

  useEffect(() => {
    if (!featureFlags.githubActivity) {
      setState('disabled');
      return;
    }
    let cancelled = false;
    fetchGithubProfile(siteConfig.githubUsername)
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setState('success');
      })
      .catch(() => {
        if (!cancelled) setState('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state === 'disabled') return null;

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="GitHub" title="Recent activity" />

        {state === 'loading' && (
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-28" />)}
          </div>
        )}

        {state === 'error' && (
          <p className="rounded-md border border-border bg-surface p-5 text-sm text-text-secondary">
            GitHub data isn't available right now. View the profile directly on{' '}
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-accent-green">
              GitHub
            </a>.
          </p>
        )}

        {state === 'success' && data && (
          <div className="grid gap-4 sm:grid-cols-3">
            {data.repos.slice(0, 6).map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent-green/40"
              >
                <div className="mb-2 flex items-center gap-2 font-semibold text-text-primary">
                  <GitHubIcon size={15} /> {repo.name}
                </div>
                <p className="mb-3 line-clamp-2 text-xs text-text-secondary">{repo.description || 'No description provided.'}</p>
                <div className="flex items-center gap-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><Star size={12} /> {repo.stars}</span>
                  {repo.language && <span className="flex items-center gap-1"><GitFork size={12} /> {repo.language}</span>}
                </div>
              </a>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
