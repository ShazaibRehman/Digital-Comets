# Digital Comets

Digital Comets is a cinematic portfolio-style website rebuilt as a React + TypeScript app while preserving the original visual direction, interactions, and animation-heavy experience.

## Overview

This project combines editorial typography, immersive motion, and custom section transitions to create a high-impact digital brand experience. The site was converted from a legacy static build into a cleaner React component structure without changing the overall design language.

## Special Features

- React-based rebuild with reusable components for hero, works, expertise, testimonials, contact, footer, and shared UI pieces
- TypeScript + Vite setup for a modern frontend workflow
- Full-screen animated loading experience with staged text motion and transition effects
- Large-format hero design with animated heading treatment and interactive comet visuals
- Custom WebGL/canvas-driven 3D visual systems used across the experience
- Works section with an orbital scrolling layout, animated case-study hover system, and motion-linked visual targeting
- Expertise section with a morphing 3D object that transforms through multiple phases as the user scrolls
- Testimonial section with animated navigation and section-based reveal behavior
- Motion-rich footer with oversized branding, live New York clock, newsletter area, and responsive layout adjustments
- Responsive behavior tuned separately for desktop, tablet, and mobile views
- Legacy animation/runtime behavior preserved and integrated into the React app where needed

## Design Direction

The website is intentionally bold and high-contrast, using oversized typography, deep-space visuals, kinetic transitions, and a strong editorial layout style. The overall goal is to make the experience feel premium, immersive, and memorable rather than minimal or template-like.

## Tech Stack

- React 18
- TypeScript
- Vite
- GSAP / ScrollTrigger runtime integration
- Custom canvas / WebGL visual modules

## Project Structure

Key sections are split into focused React components under [`src/components`](./src/components), including smaller subfolders for:

- `header`
- `works`
- `expertise`
- `testimonials`
- `footer`
- `contact`
- `shared`

The main styling and preserved legacy behavior live in:

- [`src/legacy.css`](./src/legacy.css)
- [`src/legacyRuntimeData.ts`](./src/legacyRuntimeData.ts)
- [`src/useLegacyRuntime.ts`](./src/useLegacyRuntime.ts)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- The project includes static media, brand assets, and custom font files inside `public/`.
- Build output is generated in `dist/` and is not tracked in Git.
- The repository is intended to preserve the original Digital Comets website experience inside a maintainable React app structure.
