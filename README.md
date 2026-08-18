# Ankit Kumar — Developer Portfolio

A production-ready personal portfolio for a Java Backend / Full-Stack Developer, built with React, Vite and Tailwind CSS.

## Overview

Single-page-app style portfolio with dedicated routes for project case studies and blog posts. All content lives in `src/data/` so the site can be updated without touching UI code.

## Features

- Dark / light / system theme with no flash-of-wrong-theme on load
- Responsive navbar with active-section highlighting and an accessible mobile drawer
- Hero with rotating role typewriter and a terminal-styled signature visual
- Interactive skills panel (click a skill to see a breakdown)
- Filterable project grid + full case-study pages (`/projects/:slug`) with architecture diagrams
- Experience timeline, services, and a real "how I build software" workflow
- Blog with search + category filtering (`/blog`, `/blog/:slug`)
- GitHub activity section that gracefully falls back if the API is unavailable or unconfigured
- Command palette (`Ctrl/Cmd + K`) — search projects, skills, posts, or run commands
- Contact form with real client-side validation, loading/success/error states, and a swappable transport (`src/services/contactService.js`)
- Copy-to-clipboard email, toast notifications, scroll progress bar, back-to-top button
- Respects `prefers-reduced-motion`
- SEO: meta tags, Open Graph/Twitter cards, `robots.txt`, `sitemap.xml`
- Error boundary with a friendly fallback UI
- Route-based code splitting for `/projects/:slug`, `/blog`, `/blog/:slug`, and 404

## Tech Stack

- React 19 + Vite
- React Router
- Tailwind CSS
- Framer Motion
- lucide-react (icons; GitHub/LinkedIn use custom SVGs since lucide-react no longer ships brand marks)

## Folder Structure

```
src/
├── assets/            # images, resume PDF
├── components/         # organized by feature (hero, skills, projects, ...)
├── pages/              # route-level components
├── data/                # all site content — edit these files to update the site
├── hooks/               # useTheme-adjacent reusable hooks
├── services/            # contactService, githubService (API abstractions)
├── utils/               # validators, formatters
├── context/             # ThemeContext, ToastContext
├── config/site.js       # name, email, social links, feature flags
├── App.jsx
└── main.jsx
```

## Installation

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and fill in what you need:

```env
VITE_GITHUB_USERNAME=      # enables the GitHub activity section
VITE_CONTACT_ENDPOINT=     # POST endpoint for the contact form (EmailJS/Formspree/custom backend)
VITE_CONTACT_EMAIL=        # email shown in the Contact section
VITE_SITE_URL=             # canonical URL for SEO tags
```

Without `VITE_CONTACT_ENDPOINT`, the contact form will show a clear error instead of pretending to send — wire up a real transport in `src/services/contactService.js` before going live.

## Build

```bash
npm run build
npm run preview
```

## Deployment

**Vercel** — `vercel.json` already rewrites all routes to `index.html` so deep links like `/projects/music-player` survive a refresh.

**Netlify** — `public/_redirects` handles the same SPA-routing requirement.

## Customization

| What | Where |
|---|---|
| Name, role, bio, principles | `src/data/developer.js` |
| Profile photo | `src/assets/images/profile/ankit-kumar.jpg` (swap the file, keep the name, or update the import in `src/components/hero/ProfileImage.jsx`) |
| Resume PDF | `public/assets/resume/Ankit-Kumar-Resume.pdf` (add the real file — a placeholder note currently lives there) |
| Skills | `src/data/skills.js` |
| Projects | `src/data/projects.js` |
| Experience / education | `src/data/experience.js`, `src/data/education.js` |
| Services + workflow | `src/data/services.js` |
| Blog posts | `src/data/blogs.js` |
| Social links, email, GitHub username | `src/config/site.js` and `.env` |
| Colors / fonts / spacing tokens | CSS variables in `src/index.css`, extended in `tailwind.config.js` |

## Notes

- No fabricated statistics, testimonials, or employment history are included — `developerStats` in `src/data/developer.js` uses honest placeholder labels until real numbers are available.
- The contact form and GitHub activity section are built to fail visibly and gracefully rather than fake success.
