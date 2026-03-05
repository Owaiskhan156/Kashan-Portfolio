# Muhammad Kashan Portfolio Website

A premium, professional portfolio website built for Muhammad Kashan, a Professional YouTube Thumbnail Designer. The site showcases his work, services, and provides easy contact options via WhatsApp.

## 🚀 Features

- **5 Pages**: Home, About, Portfolio, Services, Contact
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Premium Theme**: White + Royal Blue color scheme
- **WhatsApp Integration**: Click-to-chat with service-specific prefilled messages
- **Auto Image Categorization**: Projects automatically categorized as Thumbnails or Posts based on dimensions
- **SEO Optimized**: Complete metadata, Open Graph tags, and JSON-LD structured data
- **Performance**: Next.js Image optimization, lazy loading, and code splitting
- **Accessibility**: WCAG AA compliant, keyboard navigation, reduced motion support

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository** (or navigate to project directory):

   ```bash
   cd E:\portfolio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables**:

   Copy `.env.local` and update with your values:

   ```env
   WHATSAPP_PHONE_NUMBER=923001234567  # Your WhatsApp number
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```

4. **Add portfolio images**:

   Place your project images in:
   - `/public/projects/thumbnails/` - Landscape images (width > height)
   - `/public/projects/posts/` - Portrait/square images (width <= height)

5. **Generate manifest**:

   ```bash
   npm run generate-manifest
   ```

6. **Start development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
E:\portfolio\
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   ├── about/page.tsx        # About page
│   ├── portfolio/page.tsx    # Portfolio page
│   ├── services/page.tsx     # Services page
│   └── contact/page.tsx      # Contact page
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── layout/               # Layout components (Navbar, Footer)
│   ├── sections/             # Page sections (Hero, etc.)
│   ├── portfolio/            # Portfolio components
│   ├── services/             # Services components
│   └── contact/              # Contact components
├── lib/
│   ├── data/                 # Static data (services, skills, tools, projects)
│   ├── utils/                # Utility functions
│   └── constants/            # Constants (colors, animations, breakpoints)
├── hooks/                    # Custom React hooks
├── types/                    # TypeScript type definitions
├── public/
│   └── projects/             # Portfolio images
├── scripts/
│   └── generate-manifest.js  # Manifest generation script
└── specs/                    # Project specifications and tasks
```

## 🎨 Customization

### Update Content

Edit the following files to customize content:

- **Services**: `lib/data/services.ts`
- **Skills**: `lib/data/skills.ts`
- **Tools**: `lib/data/tools.ts`
- **Social Links**: `components/layout/Footer.tsx`
- **Contact Info**: `components/contact/ContactInfo.tsx`

### Add Portfolio Projects

1. Add images to `/public/projects/thumbnails/` and `/public/projects/posts/`
2. Run `npm run generate-manifest`
3. (Optional) Add descriptions by editing the generated `projects-manifest.json`

### Change Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  'royal-blue': {
    DEFAULT: '#4169E1',  // Change this
    light: '#5B7DEF',
    dark: '#3152C4',
  },
}
```

## 🚢 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (optional):

   ```bash
   npm install -g vercel
   ```

2. **Deploy**:

   ```bash
   vercel
   ```

3. **Set environment variables** in Vercel dashboard:
   - `WHATSAPP_PHONE_NUMBER`
   - `NEXT_PUBLIC_SITE_URL`

4. **Automatic Deployments**: Connect GitHub repo for auto-deploy on push

### Alternative Platforms

- **Netlify**: `netlify deploy`
- **Railway**: Connect GitHub repo
- **Docker**: Build and run with provided Dockerfile

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run generate-manifest  # Generate projects manifest
```

## ✅ Checklist Before Launch

- [ ] Update WhatsApp phone number in `.env.local`
- [ ] Update social media links in `Footer.tsx` and `ContactInfo.tsx`
- [ ] Add at least 6-12 portfolio project images
- [ ] Run `npm run generate-manifest`
- [ ] Update site URL in `metadata` configuration
- [ ] Test all WhatsApp contact buttons
- [ ] Test responsive design on mobile, tablet, desktop
- [ ] Run Lighthouse audit (aim for 90+ in all categories)
- [ ] Update `robots.txt` and `sitemap.ts`

## 📊 Performance Targets

- **Lighthouse Performance**: 90+
- **Lighthouse Accessibility**: 90+
- **Lighthouse SEO**: 90+
- **Lighthouse Best Practices**: 90+
- **Core Web Vitals**:
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1

## 🤝 Support

For questions or issues, contact:
- **Email**: contact@muhammadkashan.com
- **WhatsApp**: +92 300 1234567

## 📄 License

This project is proprietary and confidential. All rights reserved.

---

**Built with ❤️ by Muhammad Kashan**
