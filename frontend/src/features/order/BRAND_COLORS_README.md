# Brand Colors Integration - Order Feature

## Overview

The order feature has been updated to dynamically adapt to restaurant brand colors instead of using hardcoded blue and green colors. This system allows different restaurants to maintain their unique visual identity throughout the ordering experience.

## How It Works

### 1. Brand Context System

The `BrandContext` provides restaurant configuration throughout the order flow:

```tsx
import { useBrand, useBrandColors } from '../context/BrandContext';

function MyComponent() {
  const { restaurantConfig } = useBrand();
  const brandColors = useBrandColors();
  
  return (
    <div style={brandColors.primaryBg}>
      <h1 style={brandColors.primaryText}>{restaurantConfig.name}</h1>
    </div>
  );
}
```

### 2. Available Brand Colors

The `useBrandColors()` hook provides:

- `primary`: Main brand color (e.g., "#00a2d3" for Majestic)
- `accent`: Secondary brand color (e.g., "#c5216a" for Majestic)
- `primaryBg`: { backgroundColor: primary }
- `primaryText`: { color: primary }
- `primaryBorder`: { borderColor: primary }
- `primaryBgLight`: { backgroundColor: primary + "20" } (20% opacity)
- `accentBg`, `accentText`, `accentBorder`, `accentBgLight`: Same variants for accent color

### 3. Usage Examples

#### Basic Color Application
```tsx
// Replace hardcoded blue with dynamic primary color
<div className="p-4 rounded-lg" style={brandColors.primaryBgLight}>
  <h3 style={brandColors.primaryText}>Title</h3>
</div>
```

#### Selected State Styling
```tsx
const isSelected = true;
<Button
  style={
    isSelected
      ? {
          borderColor: brandColors.primary,
          backgroundColor: brandColors.primaryBgLight.backgroundColor,
          boxShadow: `0 0 0 2px ${brandColors.primary}33`,
        }
      : {}
  }
>
  Option
</Button>
```

#### Dynamic Button Colors
```tsx
<Button
  className="text-white"
  style={brandColors.primaryBg}
>
  Primary Action
</Button>

<Button
  className="text-white"
  style={brandColors.accentBg}
>
  Secondary Action
</Button>
```

## Migration Guide

### Before (Hardcoded Colors)
```tsx
// ❌ Old way - hardcoded colors
<div className="bg-blue-50 border-blue-500">
  <h3 className="text-blue-900">Title</h3>
  <p className="text-blue-700">Description</p>
</div>

<Button className="bg-blue-600 hover:bg-blue-700">
  Continue
</Button>
```

### After (Dynamic Brand Colors)
```tsx
// ✅ New way - dynamic brand colors
import { useBrandColors } from '../context/BrandContext';

function Component() {
  const brandColors = useBrandColors();
  
  return (
    <div style={brandColors.primaryBgLight} className="border-2" style={{ borderColor: brandColors.primary }}>
      <h3 style={brandColors.primaryText}>Title</h3>
      <p style={{ color: `${brandColors.primary}dd` }}>Description</p>
    </div>

    <Button className="text-white" style={brandColors.primaryBg}>
      Continue
    </Button>
  );
}
```

## Components Updated

### ✅ Completed
- `MenuTypeStep.tsx` - Fully migrated to brand colors
- `OrderSidebar.tsx` - Order type display uses brand colors
- `OrderContainer.tsx` - Wrapped with BrandProvider

### 🔄 Pending Migration
- `CategoryStep.tsx`
- `MenuItemStep.tsx`
- `FriesStep.tsx`
- `SaucesStep.tsx`
- `IngredientsStep.tsx`
- `DrinksStep.tsx`
- `CrossSellStep.tsx`
- `CartValidationStep.tsx`
- `BranchSelectionStep.tsx`
- `PaymentStep.tsx`
- `OrderTypeStep.tsx`
- `OrderProgress.tsx`
- `AccountModal.tsx`
- `DiscountPopup.tsx`

## Testing Different Brands

To test with different restaurant brands, access:
- `majestic.localhost:3000/order` - Blue (#00a2d3) and Pink (#c5216a)
- `pizzeria.localhost:3000/order` - Orange (#ff6b35) and Green (#004225)

## Benefits

1. **Brand Consistency**: Each restaurant maintains its unique identity
2. **Maintainability**: No more hardcoded color values scattered throughout components
3. **Flexibility**: Easy to add new restaurants with different color schemes
4. **User Experience**: Consistent branding throughout the entire ordering flow

## Next Steps

1. Migrate remaining order step components to use brand colors
2. Update modal components (AccountModal, DiscountPopup)
3. Enhance OrderProgress component with brand colors
4. Add animation transitions for color changes
5. Consider adding dark mode support with brand color variants