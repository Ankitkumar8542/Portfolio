export const siteConfig = {
  name: 'Ankit Kumar',
  role: 'Java Backend Developer & Full-Stack Developer',
  url: import.meta.env.VITE_SITE_URL || 'https://ankitkumar.dev',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'ankitkumar854286@gmail.com',
  location: 'India (Remote-friendly)',
  availability: 'Open to backend & full-stack opportunities',
  github: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME || 'Ankitkumar8542'}`,
  linkedin: 'https://www.linkedin.com/in/ankit-kumar-3383b2287/',
  resumeUrl: '/assets/resume/Ankit-Kumar-Resume.pdf',
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'Ankitkumar8542',
};
// https://github.com/Ankitkumar8542?tab=overview&from=2026-07-01&to=2026-07-31

export const featureFlags = {
  githubActivity: Boolean(import.meta.env.VITE_GITHUB_USERNAME),
  contactBackend: Boolean(import.meta.env.VITE_CONTACT_ENDPOINT),
};
