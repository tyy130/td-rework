# Figure AI Marketing Site

A modern, premium marketing website built with Next.js 14 App Router, TypeScript, and Tailwind CSS. Inspired by figure.ai with a dark, minimal, premium aesthetic.

## Features

- ⚡ **Next.js 14 App Router** - Latest Next.js features with server components
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- 📱 **Responsive Design** - Mobile-first, fully responsive across all devices
- 🎬 **Hero Video Background** - Engaging video background on homepage
- 🧭 **Sticky Navigation** - Persistent navigation with scroll effects
- 📝 **Newsletter Integration** - Newsletter signup with API route
- 📧 **Contact Form** - Contact form with server-side validation
- 🔍 **SEO Optimized** - Meta tags, sitemap, robots.txt
- ♿ **Accessibility** - WCAG 2.1 Level AA compliant
- 🌙 **Dark Theme** - Premium dark theme inspired by figure.ai

## Pages

- **Home** (`/`) - Hero video, product teasers, mission, newsletter
- **Figure** (`/figure`) - Figure 01 robot details and specifications
- **Helix** (`/helix`) - AI vision and manipulation system
- **Company** (`/company`) - About us, mission, values, contact form
- **News** (`/news`) - Latest news and announcements
- **Careers** (`/careers`) - Open positions and career opportunities
- **Culture** (`/culture`) - Company culture and benefits
- **Master Plan** (`/master-plan`) - Roadmap and vision
- **Terms** (`/terms`) - Terms of Service
- **Privacy** (`/privacy`) - Privacy Policy
- **Accessibility** (`/accessibility`) - Accessibility statement

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── accessibility/       # Accessibility page
│   ├── api/                 # API routes
│   │   ├── contact/        # Contact form endpoint
│   │   └── newsletter/     # Newsletter subscription endpoint
│   ├── careers/            # Careers page
│   ├── company/            # Company/About page
│   ├── culture/            # Culture page
│   ├── figure/             # Figure 01 product page
│   ├── helix/              # Helix AI system page
│   ├── master-plan/        # Master plan page
│   ├── news/               # News page
│   ├── privacy/            # Privacy policy page
│   ├── terms/              # Terms of service page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout with nav and footer
│   ├── page.tsx            # Homepage
│   ├── robots.ts           # Robots.txt generator
│   └── sitemap.ts          # Sitemap generator
├── components/             # React components
│   ├── ContactForm.tsx    # Contact form component
│   ├── Footer.tsx         # Footer component
│   ├── Navigation.tsx     # Sticky navigation component
│   └── NewsletterForm.tsx # Newsletter subscription form
├── public/                 # Static assets
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tyy130/td-rework.git
cd td-rework
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Configuration

### Environment Variables

Create a `.env.local` file in the root directory for environment-specific variables:

```env
# Add your environment variables here
# Example: Newsletter service API key
NEWSLETTER_API_KEY=your_api_key_here
```

### Hero Video

Place your hero video file at `public/hero-video.mp4`. Recommended specifications:
- Format: MP4 (H.264 codec)
- Resolution: 1920x1080 or 3840x2160
- Duration: 10-30 seconds
- File size: Optimized for web (< 10MB recommended)

## API Routes

### Newsletter Subscription

**Endpoint:** `POST /api/newsletter`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "Successfully subscribed to newsletter!"
}
```

### Contact Form

**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "Your message here"
}
```

**Response:**
```json
{
  "message": "Message sent successfully! We will get back to you soon."
}
```

## SEO & Performance

- **Sitemap:** Automatically generated at `/sitemap.xml`
- **Robots.txt:** Automatically generated at `/robots.txt`
- **Meta Tags:** Comprehensive meta tags on all pages
- **Open Graph:** Social media sharing optimization
- **Performance:** Optimized images, lazy loading, code splitting

## Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Deploy with one click

### Other Platforms

You can also deploy to:
- Netlify
- AWS Amplify
- Google Cloud Platform
- Your own server

Build the project:
```bash
npm run build
```

Start the production server:
```bash
npm run start
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    },
  },
},
```

### Typography

The site uses Inter font by default. To change fonts, edit `app/layout.tsx`:

```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({ subsets: ["latin"] });
```

### Content

Update page content by editing the respective files in the `app/` directory.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

ISC

## Contact

For questions or support, please use the contact form on the website or email us directly.

---

Built with ❤️ by Figure AI
