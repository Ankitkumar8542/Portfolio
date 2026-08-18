import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { EmptyState } from '../components/common/EmptyState';
import { Badge } from '../components/common/Badge';
import { blogs, blogCategories } from '../data/blogs';
import { formatDate } from '../utils/formatters';
import { useDebounce } from '../hooks/useDebounce';

export function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const debouncedQuery = useDebounce(query, 200);

  const filtered = useMemo(() => {
    return blogs.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category;
      const q = debouncedQuery.trim().toLowerCase();
      const matchesQuery = !q || post.title.toLowerCase().includes(q) || post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [category, debouncedQuery]);

  return (
    <div className="py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Blog" title="Notes on backend engineering" description="Short, practical write-ups on Java, Spring Boot and system design." />

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts..."
              className="w-full rounded-md border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary outline-none focus:border-accent-green"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === cat ? 'border-accent-green/50 bg-accent-green/10 text-accent-green' : 'border-border text-text-secondary hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No posts found." description="Try a different search term or category." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent-green/40"
              >
                <Badge tone="accent">{post.category}</Badge>
                <h2 className="my-3 text-lg font-bold text-text-primary">{post.title}</h2>
                <p className="mb-4 flex-1 text-sm text-text-secondary">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readingTime}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
