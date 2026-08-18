import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { blogs } from '../data/blogs';
import { formatDate } from '../utils/formatters';

export function BlogDetails() {
  const { slug } = useParams();
  const post = blogs.find((b) => b.slug === slug);

  useEffect(() => {
    if (post) document.title = `${post.title} | Ankit Kumar`;
  }, [post]);

  if (!post) return <Navigate to="/404" replace />;

  return (
    <article className="py-16 sm:py-24">
      <Container className="max-w-2xl">
        <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-green">
          <ArrowLeft size={15} /> Back to blog
        </Link>

        <Badge tone="accent">{post.category}</Badge>
        <h1 className="mb-3 mt-3 text-3xl font-extrabold text-text-primary sm:text-4xl">{post.title}</h1>
        <div className="mb-8 flex items-center gap-3 text-xs text-text-muted">
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="flex flex-col gap-4 text-base leading-relaxed text-text-secondary">
          {post.content.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
          {post.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
        </div>
      </Container>
    </article>
  );
}
