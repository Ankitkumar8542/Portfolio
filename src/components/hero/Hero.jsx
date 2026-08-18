import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { ProfileImage } from './ProfileImage';
import { RotatingRole } from './RotatingRole';
import { developer } from '../../data/developer';
import { siteConfig } from '../../config/site';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-14 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <Container className="relative grid items-center gap-12 pb-16 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 flex flex-col items-start gap-6 lg:order-1"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent-green">
            Available · {siteConfig.location}
          </span>
          <h1 className="text-4xl font-extrabold leading-tight text-text-primary sm:text-5xl lg:text-6xl">
            Hi, I'm {developer.name}.
          </h1>
          <p className="min-h-[2.5rem] text-xl font-semibold text-text-primary sm:text-2xl">
            <RotatingRole />
          </p>
          <p className="max-w-xl text-base text-text-secondary sm:text-lg">{developer.tagline}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button onClick={scrollToProjects}>
              View My Work <ArrowRight size={16} />
            </Button>
            <Button
              as="a"
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener"
              variant="secondary"
            >
              <Download size={16} /> Download Resume
            </Button>
            <Button onClick={scrollToContact} variant="ghost">
              Let's Talk
            </Button>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-text-secondary transition-colors hover:text-accent-green"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-text-secondary transition-colors hover:text-accent-green"
            >
              <LinkedInIcon size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-1 mx-auto w-full max-w-[320px] lg:order-2 lg:max-w-none"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg border border-border bg-surface shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-accent-green/10 via-transparent to-transparent" aria-hidden="true" />
            <ProfileImage className="h-full w-full object-cover" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
