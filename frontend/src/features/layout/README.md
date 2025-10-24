# Layout Feature Documentation

## Overview
The layout feature provides a complete navigation and footer system that dynamically adapts to each restaurant's branding and configuration.

## Features

### 🧭 Dynamic Navbar
The navbar consists of two levels:

#### Level 1: Top Bar
- **Social Media Links**: Instagram, Facebook, Twitter, YouTube, TikTok, Phone
- **Sliding Announcements**: Auto-rotating promotional messages with progress bar
- **Close Button**: Users can dismiss announcements
- **Smooth Animations**: Framer Motion powered transitions

#### Level 2: Main Navigation
- **Dynamic Logo/Brand**: Restaurant logo or initial in branded circle
- **Center Navigation**: Accueil, Menu, À propos
- **Animated Order Button**: Eye-catching CTA with rotating icons and hover effects
- **Mobile Menu**: Responsive hamburger menu with social links
- **Scroll Effects**: Shadow enhancement on scroll

### 🦶 Dynamic Footer
The footer is organized in two levels:

#### Level 1: Main Content (3 Columns)
1. **Brand Column**: 
   - Logo/Icon with restaurant name
   - Headline and description
   - Contact information (address, phone, email)

2. **Navigation Column**:
   - Quick links to main pages
   - Featured "Commander maintenant" button
   - Smooth hover animations

3. **Legal Column**:
   - Legal links (Mentions légales, Privacy, Terms, RGPD)
   - Newsletter signup form
   - Branded styling

#### Level 2: Bottom Bar
- **Copyright Notice**: Dynamic year and restaurant name
- **Powered by Notice**: "Fait avec ❤️ par LeMarket.io"
- **Social Media Icons**: Hover animations and branded colors

## Technical Features

### 🎨 Dynamic Styling
- **Colors**: All components use restaurant's primary and accent colors
- **Branding**: Restaurant name and logo dynamically inserted
- **Responsive**: Mobile-first design with breakpoints

### ⚡ Animations (Framer Motion)
- **Scroll Animations**: Elements animate in on scroll
- **Hover Effects**: Scale, translate, and color transitions
- **Loading States**: Smooth enter/exit animations
- **Auto-rotating Elements**: Announcement carousel and icon animations

### 📱 Mobile Optimization
- **Hamburger Menu**: Smooth slide-in navigation
- **Touch-friendly**: Large tap targets and gestures
- **Responsive Grid**: Adaptive layout for all screen sizes

## Configuration

### Restaurant Layout Config
```typescript
interface RestaurantLayoutConfig {
  name: string;
  primaryColor: string;
  accentColor: string;
  socialMedia: SocialMediaLink[];
  announcement?: {
    text: string;
    isActive: boolean;
  };
  navLinks: NavLink[];
  footer: {
    headline: string;
    description: string;
    address?: string;
    phone?: string;
    email?: string;
    legalLinks: NavLink[];
  };
}
```

### Majestic Example
```typescript
{
  name: "Majestic",
  primaryColor: "#00a2d3",
  accentColor: "#c5216a",
  socialMedia: [
    {
      platform: 'instagram',
      url: 'https://instagram.com/majestic_restaurant',
      label: 'Suivez-nous sur Instagram'
    }
  ],
  announcement: {
    text: 'Livraison gratuite dès 25€ - Nouveau menu disponible ! 🍔',
    isActive: true
  },
  navLinks: [
    { label: 'Accueil', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'À propos', href: '/about' }
  ]
}
```

## Usage

### Basic Implementation
```tsx
import { Layout } from '@/features/layout';

export default function Page() {
  return (
    <Layout restaurantConfig={layoutConfig}>
      <YourPageContent />
    </Layout>
  );
}
```

### Dynamic Integration
The layout automatically receives restaurant configuration based on subdomain detection and adapts all colors, content, and branding accordingly.

## Components

### Navbar Features
- ✅ Sticky positioning with scroll effects
- ✅ Two-level structure (announcement + navigation)
- ✅ Auto-rotating announcements with progress bar
- ✅ Animated order button with attention-grabbing effects
- ✅ Mobile-responsive hamburger menu
- ✅ Social media integration

### Footer Features
- ✅ Three-column layout with company info
- ✅ Contact information with clickable links
- ✅ Newsletter signup form
- ✅ Legal links section
- ✅ Social media icons with hover effects
- ✅ Dynamic copyright with heart animation

## File Structure
```
src/features/layout/
├── components/
│   ├── Layout.tsx           # Main layout wrapper
│   ├── Navbar.tsx          # Two-level dynamic navbar
│   └── Footer.tsx          # Two-level footer with columns
├── types/
│   └── index.ts            # TypeScript interfaces
└── index.ts                # Feature exports
```

## Dependencies
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Icon library for social media and UI icons
- **Next.js**: Image optimization and Link components
- **Tailwind CSS**: Responsive styling and utilities

## Benefits
- **Brand Consistency**: Automatic color and content adaptation
- **User Experience**: Smooth animations and mobile optimization
- **SEO Friendly**: Proper semantic HTML and accessibility
- **Maintainable**: Centralized configuration and reusable components
- **Scalable**: Easy to add new restaurants and customize layouts