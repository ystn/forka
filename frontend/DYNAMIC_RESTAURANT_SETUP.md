# Dynamic Restaurant System

## Overview
The restaurant feature now supports dynamic restaurant detection based on subdomains, allowing different restaurants to be accessed via `restaurant.domainname.com` URLs.

## How It Works

### 1. Subdomain Detection
- The system extracts the subdomain from the request hostname
- Example: `majestic.domainname.com` → restaurant name: `majestic`
- Valid restaurant names are defined in `restaurantUtils.ts`

### 2. Dynamic Configuration
Each restaurant has its own configuration including:
- Brand name
- Primary and accent colors
- Description
- Logo and images path

### 3. Dynamic Content
Restaurant data (hero slides and categories) are loaded based on the detected restaurant name.

## File Structure

```
src/features/restaurant/
├── utils/
│   └── restaurantUtils.ts      # Subdomain detection & config
├── services/
│   └── restaurantDataService.ts # Restaurant content data
├── components/                  # Now use dynamic colors
├── pages/
│   └── RestaurantPage.tsx      # Accepts props for restaurant config
└── types/
    └── index.ts                # Updated with new interfaces
```

## Usage

### Production Setup
1. Configure DNS to point subdomains to your server
2. Restaurants will be automatically detected:
   - `majestic.domainname.com` → Majestic restaurant
   - `pizzeria.domainname.com` → Pizzeria Italia

### Local Development
For local testing, add to your hosts file:
```
127.0.0.1 majestic.localhost
127.0.0.1 pizzeria.localhost
```

Then access: `http://majestic.localhost:3000`

### Adding New Restaurants

1. **Update `restaurantUtils.ts`**:
   ```typescript
   const validRestaurants = ['majestic', 'pizzeria', 'newrestaurant'];
   
   const restaurants = {
     newrestaurant: {
       name: 'New Restaurant',
       primaryColor: '#ff0000',
       accentColor: '#00ff00',
       // ... other config
     }
   };
   ```

2. **Add data in `restaurantDataService.ts`**:
   ```typescript
   const restaurantData = {
     newrestaurant: {
       heroSlides: [...],
       categories: [...]
     }
   };
   ```

3. **Add images**: Create `/public/images/newrestaurant/` directory

## Features

### Dynamic Branding
- Colors automatically adapt per restaurant
- Restaurant name appears in content
- SEO metadata customized per restaurant

### Responsive Design
- All components remain responsive
- Animations and interactions preserved
- Touch-friendly on mobile

### SEO Optimization
- Dynamic metadata generation
- Restaurant-specific Open Graph tags
- French language optimization

### Fallback Handling
- Localhost shows restaurant selection page
- Invalid subdomains show 404
- Graceful error handling

## Current Restaurants

### Majestic
- **Subdomain**: `majestic`
- **Primary Color**: `#00a2d3` (Cyan blue)
- **Accent Color**: `#c5216a` (Magenta pink)
- **Specialties**: Burgers, gratins, sandwiches

### Pizzeria Italia (Example)
- **Subdomain**: `pizzeria`
- **Primary Color**: `#ff6b35` (Orange)
- **Accent Color**: `#004225` (Dark green)
- **Specialties**: Pizza, Italian cuisine

## Technical Details

### Server Components
- Main page uses `async` server component
- Headers accessed server-side for subdomain detection
- Metadata generation is dynamic

### Type Safety
- Full TypeScript support
- Interfaces for restaurant config and data
- Proper error handling

### Performance
- Server-side rendering
- Image optimization with Next.js
- Efficient component structure

## Testing

1. **Localhost**: Visit `http://localhost:3000` to see fallback page
2. **Subdomain**: Configure hosts and visit `http://majestic.localhost:3000`
3. **Production**: Deploy and access via `majestic.yourdomain.com`

## Migration Notes

- Original `/restaurant/majestic` route still works as fallback
- All existing functionality preserved
- Gradual migration possible