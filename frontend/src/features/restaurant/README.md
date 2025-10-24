# Restaurant Feature - Majestic

## Overview
This feature provides a complete restaurant page for the Majestic brand, featuring a responsive design with interactive animations and modern UI components.

## Features

### Hero Section (Carousel)
- **Full-width responsive carousel** with auto-play functionality
- **3 hero slides** showcasing different menu categories
- **Navigation controls**: arrows, dots indicator, and progress bar
- **Auto-pause on user interaction** with resume after 10 seconds
- **Smooth transitions** with fade and slide animations
- **Call-to-action buttons** linking to relevant menu sections

### Top Categories Section
- **Grid layout** (1 column mobile, 2 tablet, 3 desktop)
- **6 category cards** with hover animations
- **Interactive hover effects**: image zoom, color transitions, animated arrows
- **Item count badges** for each category
- **Gradient overlays** for better text readability
- **Animated bottom borders** on hover

## Brand Identity - Majestic
- **Primary Color**: `#00a2d3` (Cyan blue)
- **Accent Color**: `#c5216a` (Magenta pink)
- **Background**: White
- **Typography**: French copywriting for young audience
- **Animations**: Smooth transitions and hover effects

## File Structure
```
src/features/restaurant/
├── components/
│   ├── HeroSection.tsx       # Carousel hero section
│   └── TopCategories.tsx     # Categories grid with animations
├── pages/
│   └── RestaurantPage.tsx    # Main restaurant page component
├── types/
│   └── index.ts             # TypeScript interfaces
└── index.ts                 # Feature exports
```

## App Integration
```
src/app/restaurant/majestic/
├── layout.tsx               # SEO metadata and layout
└── page.tsx                # Route handler delegating to feature
```

## Usage

### Accessing the Page
Visit: `/restaurant/majestic` to see the complete restaurant page.

### Customizing Content
Edit the mock data in `RestaurantPage.tsx`:
- `heroSlides`: Modify carousel content
- `topCategories`: Update category information

### Styling
The components use:
- **Tailwind CSS** for responsive design
- **Custom animations** with CSS transitions
- **Brand colors** as inline values
- **Responsive breakpoints**: mobile-first approach

## Dependencies Used
- **Next.js**: Image component and routing
- **Lucide React**: Icons for navigation
- **Tailwind CSS**: Styling and animations
- **TypeScript**: Type safety

## SEO Optimization
- French metadata for Majestic restaurant
- Open Graph tags for social sharing
- Semantic HTML structure
- Accessible navigation controls

## Performance Features
- **Image optimization** with Next.js Image component
- **Priority loading** for first hero slide
- **Smooth animations** with CSS transforms
- **Lazy loading** for non-critical images

## Responsive Design
- **Mobile-first** approach
- **Flexible grid layouts**
- **Adaptive typography** scaling
- **Touch-friendly** navigation controls

## Future Enhancements
- Add lazy loading for category images
- Implement skeleton loading states
- Add micro-interactions for better UX
- Connect to real API endpoints
- Add internationalization support