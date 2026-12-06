# Shajalal — AI-Assisted Web Developer

A personal portfolio built with Next.js and the Nino visual design system. The site presents WordPress and Elementor delivery experience alongside modern frontend/full-stack work and a structured AI-assisted development workflow.

## Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Bootstrap grid + custom CSS
- GSAP / ScrollSmoother + WOW.js animations
- Resend API for the contact form

## Local development

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Contact form setup

The contact form posts to `src/app/api/contact/route.ts`. It uses [Resend](https://resend.com) to send email.

1. Copy `.env.example` to `.env.local`.
2. Add your Resend API key and destination inbox:

```bash
RESEND_API_KEY=re_...
CONTACT_EMAIL=you@example.com
CONTACT_FROM_EMAIL="Shajalal Portfolio <hello@yourdomain.com>"
```

`CONTACT_FROM_EMAIL` is optional for local testing; the default `onboarding@resend.dev` sender works with Resend test accounts. For production, verify your sending domain in Resend and use an address on that domain.

Without `RESEND_API_KEY` and `CONTACT_EMAIL`, the form returns a clear "not configured" message instead of failing silently.

## Content

- `src/data/profile.ts` — profile, skills, workflow, experience, achievements, AI projects, tools and journey content.
- `src/data/projects.ts` — featured project cards, filters and live URLs.
- `src/styles/profile.css` — custom section styling and responsive rules built on the existing Nino design tokens.

## Deployment

Deploy to Vercel (or any Next.js host) and add the three environment variables above to the project settings. The included `src/app/sitemap.ts` and `src/app/robots.ts` use `https://shajalal-portfolio.vercel.app` as the canonical base URL; update those files if the production domain changes.

## Scripts

```bash
npm run dev      # local development
npm run build    # production build
npm run start    # start the production server
```
