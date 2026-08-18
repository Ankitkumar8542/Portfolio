import { Link } from 'react-router-dom';
import { Home, FolderGit2 } from 'lucide-react';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center py-20">
      <Container className="max-w-lg text-center">
        <p className="font-mono text-6xl font-extrabold text-accent-green">404</p>
        <h1 className="mt-4 text-xl font-bold text-text-primary">Looks like this route doesn't exist.</h1>
        <p className="mt-3 rounded-md border border-border bg-surface px-4 py-2 font-mono text-sm text-text-secondary">
          $ cd /home
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button as={Link} to="/">
            <Home size={16} /> Return Home
          </Button>
          <Button as={Link} to="/#projects" variant="secondary">
            <FolderGit2 size={16} /> View Projects
          </Button>
        </div>
      </Container>
    </div>
  );
}
