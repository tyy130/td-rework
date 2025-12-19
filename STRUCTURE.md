# Project Structure

```
td-rework/
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
├── next.config.ts              # Next.js configuration
├── next-env.d.ts              # Next.js TypeScript declarations
├── package.json                # Project dependencies and scripts
├── postcss.config.mjs          # PostCSS configuration for Tailwind
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
│
├── app/                        # Next.js App Router directory
│   ├── globals.css            # Global styles with Tailwind directives
│   ├── layout.tsx             # Root layout (nav + footer wrapper)
│   ├── page.tsx               # Homepage with hero video
│   ├── robots.ts              # Robots.txt generator
│   ├── sitemap.ts             # Sitemap.xml generator
│   │
│   ├── api/                   # API routes
│   │   ├── contact/
│   │   │   └── route.ts       # Contact form endpoint
│   │   └── newsletter/
│   │       └── route.ts       # Newsletter subscription endpoint
│   │
│   ├── accessibility/         # Accessibility statement page
│   │   └── page.tsx
│   ├── careers/               # Careers page
│   │   └── page.tsx
│   ├── company/               # Company/About page
│   │   └── page.tsx
│   ├── culture/               # Culture page
│   │   └── page.tsx
│   ├── figure/                # Figure 01 product page
│   │   └── page.tsx
│   ├── helix/                 # Helix AI system page
│   │   └── page.tsx
│   ├── master-plan/           # Master plan page
│   │   └── page.tsx
│   ├── news/                  # News page
│   │   └── page.tsx
│   ├── privacy/               # Privacy policy page
│   │   └── page.tsx
│   └── terms/                 # Terms of service page
│       └── page.tsx
│
├── components/                 # Reusable React components
│   ├── ContactForm.tsx        # Contact form with API integration
│   ├── Footer.tsx             # Site footer with links
│   ├── Navigation.tsx         # Sticky navigation with scroll effects
│   └── NewsletterForm.tsx     # Newsletter subscription form
│
└── public/                     # Static assets
    └── hero-video-placeholder.txt  # Note about hero video

## Pages Overview

### Main Pages
- **/** - Homepage with hero video, product teasers, mission, newsletter
- **/figure** - Figure 01 robot specifications and features
- **/helix** - Helix AI vision and manipulation system details
- **/company** - About, mission, values, contact form
- **/news** - Latest news and announcements
- **/careers** - Open positions and career opportunities
- **/culture** - Company culture, principles, and benefits
- **/master-plan** - Roadmap and vision for the future

### Legal Pages
- **/terms** - Terms of Service
- **/privacy** - Privacy Policy
- **/accessibility** - Accessibility Statement

### SEO & Utilities
- **/sitemap.xml** - Auto-generated sitemap
- **/robots.txt** - Auto-generated robots.txt
- **/api/newsletter** - Newsletter subscription API
- **/api/contact** - Contact form submission API

## Key Features

1. **Dark, Premium Design** - Inspired by figure.ai
2. **Sticky Navigation** - Scroll-aware navigation with transparency effects
3. **Hero Video** - Full-screen video background on homepage
4. **Product Teasers** - Interactive cards for Figure and Helix
5. **Newsletter Form** - Email subscription with validation
6. **Contact Form** - Multi-field contact form with API backend
7. **SEO Optimized** - Meta tags, Open Graph, Twitter Cards
8. **Fully Responsive** - Mobile-first design
9. **Accessibility** - WCAG 2.1 Level AA compliant structure

## Technology Stack

- **Framework:** Next.js 16.0.10 (App Router with Turbopack)
- **Language:** TypeScript 5.9.3
- **Styling:** Tailwind CSS 3.4.17
- **Fonts:** Inter (via Google Fonts)
- **Build Tool:** Turbopack
- **Linting:** ESLint with Next.js config
