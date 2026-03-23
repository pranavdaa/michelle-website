# La Petite Table

A production-ready website for **La Petite Table**, a chef-led culinary brand by Michelle Fielding offering savory pastries, private chef services, and boutique catering in San Francisco.

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **TypeScript**

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The development server runs at [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, chef story, services, gallery preview |
| `/about` | Chef Michelle's story and philosophy |
| `/pastries` | Savory pastries offering and ordering info |
| `/private-chef` | Private chef experiences and booking |
| `/catering` | Boutique catering services and event types |
| `/gallery` | Photo gallery |
| `/contact` | Inquiry form and contact information |

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── about/
│   ├── catering/
│   ├── contact/
│   ├── gallery/
│   ├── pastries/
│   ├── private-chef/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/       # Reusable UI components
│   ├── CTASection.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── PageHero.tsx
│   ├── SectionHeading.tsx
│   └── ServiceCard.tsx
└── data/             # Content data (modular, easy to update)
    ├── gallery.ts
    ├── navigation.ts
    └── services.ts
```

## Adding Content

- **New images**: Add to `public/images/` and update `src/data/gallery.ts`
- **New services or menu items**: Update arrays in `src/data/services.ts`
- **Navigation changes**: Edit `src/data/navigation.ts`

## Contact

Primary contact: michefield7@gmail.com
