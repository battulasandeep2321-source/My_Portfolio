# SANDEEP'S PORTFOLIO — Personal Developer Portfolio

Cinematic personal developer portfolio for **Battula Venkata Sandeep** (`CSE Student | Aspiring Software Developer`), built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Framer Motion**, and **Lenis** smooth scrolling.

## Features

- Cinematic boot preloader (`SANDEEP'S PORTFOLIO`) with skip option and `prefers-reduced-motion` support
- Full-screen hero with oversized display typography, interactive character hover states, and circular telemetry aperture framing the real uploaded portrait
- Lenis smooth scrolling synchronized directly with GSAP ScrollTrigger
- Sticky editorial About section (**BEYOND THE CODE.**)
- All **10 verified public GitHub repositories** from `battulasandeep2321-source` with category filtering, subtle 3D tilt cards, live ConversionIQ link, and inspect modal showing verified highlights & repo file structure
- Verified **Skills** universe with marquee band and zero fictional proficiency bars
- Scroll-animated vertical **Experience** timeline (**CodeAlpha** & **DecodeLabs**)
- **Education** journey + verified certifications from the uploaded resume PDF
- Live embedded **Resume PDF** preview, fullscreen modal, View button, and direct Download button (`/public/assets/Sandeep_Resume.pdf`)
- Interactive **Contact** section with one-click email copy, `mailto:`, GitHub, and LinkedIn links
- Floating responsive glass navbar with active section tracking and mobile drawer

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel / Netlify)

- **Vercel**: Connect this repository — `vercel.json` is preconfigured. Build command: `npm run build`, Output directory: `dist`.
- **Netlify**: Build command: `npm run build`, Publish directory: `dist`. `public/_headers` is preconfigured for PDF preview and security headers.

## Content Configuration

All personal information, links, projects, skills, experience, and education entries are centralized under `src/data/`:

- `src/data/portfolio.ts` — identity, links, navigation, internships, education, certifications
- `src/data/projects.ts` — verified GitHub repository metadata & categories
- `src/data/skills.ts` — verified technology categories & marquee list
