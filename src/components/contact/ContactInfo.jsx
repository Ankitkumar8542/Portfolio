import { Mail, MapPin, Clock, Copy, Check } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { siteConfig } from '../../config/site';
import { useClipboard } from '../../hooks/useClipboard';
import { useToast } from '../../context/ToastContext';

export function ContactInfo() {
  const { copied, copy } = useClipboard();
  const { showToast } = useToast();

  const handleCopy = async () => {
    const success = await copy(siteConfig.email);
    if (success) showToast('Email copied!', 'success');
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between rounded-md border border-border bg-surface p-4">
        <div className="flex items-center gap-3">
          <Mail size={17} className="text-accent-green" />
          <span className="text-sm text-text-primary">{siteConfig.email}</span>
        </div>
        <button
          onClick={handleCopy}
          aria-label="Copy email address"
          className="flex items-center gap-1.5 text-xs text-text-secondary transition-colors hover:text-accent-green"
        >
          {copied ? <Check size={14} className="text-accent-green" /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className="flex items-center gap-3 rounded-md border border-border bg-surface p-4">
        <MapPin size={17} className="text-accent-green" />
        <span className="text-sm text-text-primary">{siteConfig.location}</span>
      </div>

      <div className="flex items-center gap-3 rounded-md border border-border bg-surface p-4">
        <Clock size={17} className="text-accent-green" />
        <span className="text-sm text-text-primary">{siteConfig.availability}</span>
      </div>

      <div className="flex gap-3">
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm text-text-primary transition-colors hover:border-accent-green/50 hover:text-accent-green"
        >
          <GitHubIcon size={16} /> GitHub
        </a>
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm text-text-primary transition-colors hover:border-accent-green/50 hover:text-accent-green"
        >
          <LinkedInIcon size={16} /> LinkedIn
        </a>
      </div>
    </div>
  );
}
