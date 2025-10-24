# About Page - Restaurant Feature

## Overview
The About page provides a comprehensive presentation of the restaurant, showcasing its story, mission, team, and customer testimonials with dynamic branding and smooth animations.

## Features

### 📖 **Story Section**
- **Restaurant History**: Founding story and evolution
- **Dynamic Content**: Tailored narrative per restaurant
- **Visual Timeline**: Foundation year prominently displayed
- **Hero Image**: Large, engaging photo with floating year badge

### 📊 **Statistics Section**
- **Years of Experience**: Dynamic calculation from founding year
- **Happy Customers**: Total satisfied clients counter
- **Dishes Served**: Cumulative service statistics
- **Awards**: Recognition and achievements
- **Animated Icons**: Color-coded with restaurant branding

### 🎯 **Mission & Values**
- **Mission Statement**: Restaurant's core purpose and vision
- **Core Values**: Grid of value cards with icons
- **Interactive Cards**: Hover effects and animations
- **Brand Colors**: Dynamic styling per restaurant

### 👥 **Team Section**
- **Team Member Cards**: Photos, roles, and descriptions
- **Hover Effects**: Image zoom and overlay animations
- **Role Highlighting**: Branded accent colors for positions
- **Responsive Grid**: Adapts to different screen sizes

### ⭐ **Customer Testimonials**
- **5-Star Reviews**: Real customer feedback
- **Star Ratings**: Visual rating display
- **Date Information**: Review timestamps
- **Social Proof**: Builds trust and credibility

### 🎨 **Call-to-Action Section**
- **Dual CTAs**: Order now & Contact us buttons
- **Brand Styling**: Restaurant-specific colors
- **Animated Interactions**: Hover and tap effects
- **Background Elements**: Decorative branded circles

## Technical Features

### 🎭 **Framer Motion Animations**
- **Staggered Animations**: Sequential element reveals
- **Scroll Triggers**: Animations on viewport entry
- **Hover States**: Interactive element responses
- **Page Transitions**: Smooth enter/exit effects

### 📱 **Responsive Design**
- **Mobile-First**: Optimized for all devices
- **Flexible Grids**: 1-2-3 column layouts
- **Touch-Friendly**: Large tap targets
- **Adaptive Typography**: Scalable text sizes

### 🎨 **Dynamic Branding**
- **Color Adaptation**: Primary and accent colors
- **Restaurant Names**: Dynamic content insertion
- **Logo Integration**: Brand identity consistency
- **Themed Styling**: Consistent visual language

## Data Structure

### About Page Data Interface
```typescript
interface AboutPageData {
  story: {
    title: string;
    description: string;
    foundedYear: number;
    image: string;
  };
  mission: {
    title: string;
    description: string;
    values: string[];
  };
  team: TeamMember[];
  testimonials: Testimonial[];
  stats: {
    yearsOfExperience: number;
    happyCustomers: number;
    dishesServed: number;
    awards: number;
  };
}
```

### Team Member Interface
```typescript
interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  description: string;
}
```

### Testimonial Interface
```typescript
interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}
```

## Majestic Restaurant Example

### Story
- **Founded**: 2018
- **Vision**: Creating exceptional culinary moments
- **Specialty**: Artisanal burgers and melting gratins
- **Experience**: 6 years of gastronomic excellence

### Team
- **Antoine Dubois**: Executive Chef (15+ years experience)
- **Sophie Martin**: Restaurant Manager 
- **Lucas Petit**: Pastry Chef

### Statistics
- **6 years** of experience
- **15,000+** happy customers
- **50,000+** dishes served
- **3 awards** received

### Values
- Quality Premium
- Culinary Innovation
- Exceptional Service
- Local Ingredients
- Authentic Passion
- Customer Experience

## Usage

### Route Access
- **URL**: `/about`
- **Dynamic**: Works with any restaurant subdomain
- **Layout**: Integrated with dynamic navbar/footer

### Component Usage
```tsx
import { AboutPage } from '@/features/restaurant';

<AboutPage 
  aboutData={aboutData} 
  restaurantConfig={restaurantConfig} 
/>
```

### Data Fetching
```tsx
const aboutData = getRestaurantAboutData(restaurantName);
```

## Animations & Interactions

### Page Load
- **Hero Section**: Fade in with slide up
- **Staggered Content**: Sequential reveal of sections
- **Statistics**: Counter animations on scroll
- **Team Cards**: Cascade effect

### User Interactions
- **Hover Effects**: Image zoom, card lift, color transitions
- **Button States**: Scale, background slide, icon rotation
- **Scroll Animations**: Elements animate in on viewport entry
- **Mobile Touch**: Optimized tap responses

### Performance
- **Lazy Loading**: Images load on demand
- **Optimized Assets**: Next.js image optimization
- **Smooth Scrolling**: CSS scroll behavior
- **Reduced Motion**: Respects user preferences

## SEO & Accessibility

### SEO Features
- **Semantic HTML**: Proper heading hierarchy
- **Meta Information**: Dynamic page titles
- **Structured Data**: Ready for rich snippets
- **Alt Text**: Descriptive image alternatives

### Accessibility
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard access
- **Color Contrast**: WCAG compliant ratios
- **Focus Indicators**: Clear focus states

## File Structure
```
src/features/restaurant/
├── pages/
│   └── AboutPage.tsx           # Main about page component
├── types/
│   └── index.ts               # AboutPageData interfaces
├── services/
│   └── restaurantDataService.ts # About data functions
└── index.ts                   # Feature exports

src/app/
└── about/
    └── page.tsx               # About route handler
```

## Benefits
- **Brand Storytelling**: Engaging narrative presentation
- **Trust Building**: Team and testimonials showcase
- **User Engagement**: Interactive animations and effects
- **Mobile Optimized**: Seamless experience across devices
- **Dynamic Content**: Automatically adapts per restaurant
- **Professional Design**: Modern, clean, and sophisticated