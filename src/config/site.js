export const siteConfig = {
  name: 'Ankit Kumar',
  role: 'Java Backend Developer & Full-Stack Developer',
  url: import.meta.env.VITE_SITE_URL || 'https://ankitkumar.dev',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'contact@ankitkumar.dev',
  location: 'India (Remote-friendly)',
  availability: 'Open to backend & full-stack opportunities',
  github: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME || 'ankitkumar'}`,
  linkedin: 'https://linkedin.com/in/ankitkumar',
  resumeUrl: '/assets/resume/Ankit-Kumar-Resume.pdf',
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'ankitkumar',
};

export const featureFlags = {
  githubActivity: Boolean(import.meta.env.VITE_GITHUB_USERNAME),
  contactBackend: Boolean(import.meta.env.VITE_CONTACT_ENDPOINT),
};
