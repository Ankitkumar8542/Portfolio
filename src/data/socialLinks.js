import { siteConfig } from '../config/site';

export const socialLinks = [
  { label: 'GitHub', url: siteConfig.github, icon: 'Github' },
  { label: 'LinkedIn', url: siteConfig.linkedin, icon: 'Linkedin' },
  { label: 'Email', url: `mailto:${siteConfig.email}`, icon: 'Mail' },
];
