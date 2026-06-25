import type { CSSProperties } from 'react';

export type NavLink = {
  href: string;
  label: string;
  id?: string;
  style?: CSSProperties;
};

export type FooterLegalLink = {
  href: string;
  label?: string;
  lines?: string[];
};

export type ProjectItem = {
  name: string;
  count: number;
  image: string;
};

export type ExpertisePhaseItem = {
  title: string;
  description: string;
};

export type ExpertisePhase = {
  roman: string;
  title: string;
  description: string;
  items: ExpertisePhaseItem[];
};

export type Testimonial = {
  initials: string;
  quote: string;
  author: string;
  role: string;
};

export type SocialLink = {
  href: string;
  label: string;
};

export const primaryNavLinks: NavLink[] = [
  { href: '#works', label: 'Works' },
  { href: '#services', label: 'Expertise' },
  { href: '#testimonials', label: 'Testimonials' },
] as const;

export const secondaryNavLinks: NavLink[] = [
  { href: '#contact', label: 'Contact Us' },
  { href: '#contact', label: 'Submit Project', id: 'submit-project-link', style: { fontStyle: 'italic', color: 'rgb(0, 58, 255)' } },
] as const;

export const legalLinks = [
  { href: 'mailto:info@digitalcomets.com?subject=Support', label: 'Support' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms of Service' },
] as const;

export const projectItems: ProjectItem[] = [
  { name: 'ELIASLLC', count: 12, image: 'media/eliasllc.jpg' },
  { name: 'SWEET BEE', count: 7, image: 'media/honey.jpg' },
  { name: 'MANELLIHAIR', count: 9, image: 'media/manellihair.jpg' },
  { name: 'ORION FASHION', count: 5, image: 'media/orion.jpg' },
  { name: 'THE LOGEVITY CLUB', count: 3, image: 'media/longevityclub.jpg' },
  { name: 'ADAM FOSTER FINE', count: 4, image: 'media/Fosteradams.jpg' },
  { name: 'WILOW&STOCK', count: 6, image: 'media/W&S.jpg' },
  { name: 'PEX PLANTS', count: 8, image: 'media/pex plant.jpg' },
  { name: 'HEALO FOODS', count: 11, image: 'media/healo foods.jpg' },
  { name: 'OHIO CONCRETE', count: 10, image: 'media/mitchell-luo-TtX79Vkm8gs-unsplash.jpg' },
] as const;

export const expertisePhases: ExpertisePhase[] = [
  {
    roman: 'I.',
    title: 'Strategy & Design',
    description:
      "Most agencies skip straight to visuals. We don't. Strategy is the foundation that makes design actually work - without it, even the most beautiful site is built on guesswork. We begin by mapping your market position, understanding your audience at a deep level, and defining exactly what your digital presence needs to achieve. Only then do we design - with purpose, clarity, and intent behind every decision.",
    items: [
      {
        title: 'Market & Competitor Research',
        description:
          'We analyse your landscape rigorously - identifying gaps, weaknesses in competitor positioning, and the exact angles that will set you apart.',
      },
      {
        title: 'Brand Identity',
        description:
          'Visual language, colour systems, and typography built on strategic insight - not aesthetic preference alone.',
      },
      {
        title: 'UI / UX Design',
        description:
          'Interfaces engineered around both user behaviour and business goals - every screen designed to guide, convert, and retain.',
      },
      {
        title: 'Motion & Interactions',
        description:
          'Scroll-driven animations and micro-interactions that reinforce your brand narrative and make your site impossible to forget.',
      },
    ],
  },
  {
    roman: 'II.',
    title: 'Development',
    description:
      'There is no single right way to build a website - there is only the right way for you. We are fluent across the full spectrum of modern web development, from hand-crafted custom code to the leading no-code and e-commerce platforms. We choose the stack that delivers the most performance for your goals, not the one that is easiest for us.',
    items: [
      {
        title: 'Custom Code',
        description: 'Bespoke HTML, CSS, and JavaScript built from scratch - maximum performance, zero bloat.',
      },
      {
        title: 'Webflow',
        description: 'Designer-friendly, CMS-powered sites with no-code flexibility and production-grade output.',
      },
      {
        title: 'Shopify',
        description: 'High-converting e-commerce stores built for scale, speed, and seamless checkout.',
      },
      {
        title: 'WordPress',
        description: 'Powerful, fully custom WP builds - far beyond templates, built for editorial and enterprise needs.',
      },
    ],
  },
  {
    roman: 'III.',
    title: 'Growth',
    description:
      'A beautiful, fast website means nothing if nobody finds it. We wire your digital presence into the engine of compounding growth - search visibility, targeted lead pipelines, and data-driven strategy that turns your site into your best-performing sales rep, working 24/7.',
    items: [
      {
        title: 'Technical SEO',
        description: 'Site architecture, Core Web Vitals, structured data, and indexability - built to rank and stay ranked.',
      },
      {
        title: 'Local SEO',
        description: 'Dominate local search and Google Maps to capture high-intent buyers in your exact territory.',
      },
      {
        title: 'Lead Generation',
        description: 'Conversion funnels and landing pages engineered to turn visitors into qualified, paying clients.',
      },
      {
        title: 'Analytics & Reporting',
        description: 'Clear, actionable insights so you always know exactly what is working and where to push harder.',
      },
    ],
  },
] as const;

export const testimonials: Testimonial[] = [
  {
    initials: 'DF',
    quote:
      'We were able to ship high-conversion pages in a fraction of the time. Now we have better lead quality and cleaner handoffs for our entire sales team.',
    author: 'Dan Farrelly',
    role: 'CTO at Framer',
  },
  {
    initials: 'MC',
    quote:
      'Their strategic direction helped us align design, content, and growth in one system. Every release now pushes measurable revenue, not vanity metrics.',
    author: 'Mina Clarke',
    role: 'Director at Sweet Bee',
  },
  {
    initials: 'AR',
    quote:
      'Digital Comets turned our website into an actual conversion asset. Visibility climbed, quality leads doubled, and our brand finally felt premium.',
    author: 'Aamir Rahman',
    role: 'Founder at Orion Fashion',
  },
] as const;

export const footerSocialLinks: SocialLink[] = [
  { href: 'https://www.instagram.com/', label: 'Instagram' },
  { href: 'https://www.linkedin.com/', label: 'LinkedIn' },
  { href: 'https://www.facebook.com/', label: 'Facebook' },
  { href: 'https://x.com/', label: 'X' },
] as const;

export const footerLegalLinks: FooterLegalLink[] = [
  { href: 'mailto:info@digitalcomets.com?subject=Support', label: 'Support' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', lines: ['Return and', 'Refund Policy'] },
  { href: '#', lines: ['Terms of', 'Service'] },
] as const;
