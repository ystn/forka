# Order Steps Brand Color Migration Guide

## Completed Components ✅
- `MenuTypeStep.tsx` - Fully migrated
- `CrossSellStep.tsx` - Fully migrated  
- `FriesStep.tsx` - Fully migrated
- `SaucesStep.tsx` - Partially migrated (current item display updated)

## Components Requiring Migration 🔄

### Quick Migration Pattern

For each component, apply these changes:

#### 1. Add Brand Colors Import
```tsx
// Add to imports
import { useBrandColors } from "../../context/BrandContext";

// Add to component function
const brandColors = useBrandColors();
```

#### 2. Replace Hardcoded Colors

| **Old Class** | **New Style** |
|---------------|---------------|
| `bg-blue-50` | `style={brandColors.primaryBgLight}` |
| `bg-blue-100` | `style={{ backgroundColor: brandColors.primary + "30" }}` |
| `text-blue-900` | `style={brandColors.primaryText}` |
| `text-blue-700` | `style={{ color: brandColors.primary + "dd" }}` |
| `text-blue-600` | `style={{ color: brandColors.primary + "cc" }}` |
| `border-blue-500` | `style={{ borderColor: brandColors.primary }}` |
| `bg-blue-600` | `style={brandColors.primaryBg}` |
| `bg-green-50` | `style={brandColors.accentBgLight}` |
| `text-green-600` | `style={brandColors.accentText}` |
| `bg-green-600` | `style={brandColors.accentBg}` |

#### 3. Selected State Pattern
```tsx
// Replace
className={isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200"}

// With
style={
  isSelected 
    ? {
        borderColor: brandColors.primary,
        backgroundColor: brandColors.primaryBgLight.backgroundColor,
        boxShadow: `0 0 0 2px ${brandColors.primary}33`,
      }
    : {}
}
```

#### 4. Check Icon Pattern
```tsx
// Replace
<div className="w-6 h-6 bg-blue-500 rounded-full">

// With  
<div className="w-6 h-6 rounded-full" style={brandColors.primaryBg}>
```

#### 5. Continue Button Pattern
```tsx
// Replace
className="bg-blue-600 hover:bg-blue-700"

// With
className="text-white"
style={brandColors.primaryBg}
```

## Specific Components to Update

### CategoryStep.tsx
- Line ~231: `hover:border-blue-500 hover:bg-blue-50`
- Line ~241: `bg-blue-600` (category badge)
- Line ~293: `bg-green-600` (special offer badge)
- Line ~354: `bg-blue-600 hover:bg-blue-700` (continue button)

### MenuItemStep.tsx  
- Line ~169: `border-blue-500 shadow-lg ring-2 ring-blue-200`
- Line ~195: `bg-green-500` (popular badge)
- Line ~233: `text-green-600` (price)
- Line ~239: `bg-blue-500` (check icon)
- Line ~258: `bg-blue-600 hover:bg-blue-700` (continue button)

### IngredientsStep.tsx
- Line ~164: `bg-blue-50`
- Line ~168: `text-blue-900`
- Line ~171: `text-blue-700` 
- Line ~176: `text-blue-900`
- Line ~333: `bg-blue-600 hover:bg-blue-700`

### DrinksStep.tsx
- Similar pattern to FriesStep
- Current item display with blue colors
- Drink option cards with selection states
- Continue button

### CartValidationStep.tsx
- Line ~155: `bg-blue-50` (loyalty section)
- Line ~158: `text-blue-600` (crown icon)
- Line ~160: `text-blue-900`
- Line ~163: `text-blue-700`
- Line ~183: `bg-green-50 border-green-200` (account section)
- Line ~186: `text-green-600` (user icon)
- Line ~188: `text-green-900`
- Line ~191: `text-green-700`
- Line ~199: `bg-green-600 hover:bg-green-700`
- Line ~215: `text-green-600` (discount)
- Line ~244: `bg-blue-600 hover:bg-blue-700`

### BranchSelectionStep.tsx
- Line ~107: `bg-blue-50`
- Line ~110: `text-blue-700`
- Line ~139: `border-blue-500 bg-blue-50`
- Line ~147: `bg-blue-500` (check icon)
- Line ~157: `text-blue-900`
- Line ~168: `text-blue-600`
- Line ~174: `text-blue-700`
- Line ~243: `bg-blue-600 hover:bg-blue-700`

### PaymentStep.tsx
- Line ~121: `border-blue-500 bg-blue-50`
- Line ~132: `bg-blue-500` (check icon)
- Line ~143: `text-blue-900`
- Line ~151: `text-blue-700`
- Line ~166: `bg-blue-50`
- Line ~183: `bg-blue-50`
- Line ~199: `bg-blue-100`
- Line ~205: `text-blue-600`
- Line ~278: `bg-green-600 hover:bg-green-700`

### OrderTypeStep.tsx
- Line ~18: `bg-green-50 border-green-200`
- Line ~19: `text-green-600`
- Line ~27: `bg-blue-50 border-blue-200`
- Line ~28: `text-blue-600`
- Line ~87: `border-blue-500 bg-blue-50`
- Line ~96: `bg-blue-100`
- Line ~102: `text-blue-600`
- Line ~111: `text-blue-900`
- Line ~119: `text-blue-700`
- Line ~129: `bg-blue-200 text-blue-800`
- Line ~156: `text-green-600`
- Line ~160: `text-blue-600`

### OrderProgress.tsx
- Line ~30: `bg-blue-100 text-blue-800`
- Line ~49: `bg-blue-600`
- Line ~51: `bg-green-600 hover:bg-green-700`
- Line ~71: `text-blue-600`
- Line ~73: `text-green-600`
- Line ~97: `bg-blue-600`

### OrderTrackingStep.tsx
- Line ~26: `bg-green-100`
- Line ~27: `text-green-600`
- Line ~33: `text-blue-600`
- Line ~36: `text-blue-600`
- Line ~41: `text-green-600`
- Line ~44: `text-green-600`
- Line ~51: `bg-blue-600 hover:bg-blue-700`

## Modal Components

### AccountModal.tsx
- Line ~87: `bg-green-100`
- Line ~88: `text-green-600`
- Line ~233: `bg-blue-600 hover:bg-blue-700`
- Line ~249: `text-blue-600 hover:text-blue-700`
- Line ~260: `text-blue-600 hover:text-blue-700`
- Line ~270: `bg-blue-50`
- Line ~271: `text-blue-900`
- Line ~274: `text-blue-700`

### DiscountPopup.tsx
- Line ~49: `text-green-500`
- Line ~79: `text-green-700`
- Line ~96: `text-green-600`

## Testing the Changes

After applying these changes, test with different restaurant brands:

1. **Majestic** (`majestic.localhost:3000/order`):
   - Primary: Blue `#00a2d3`
   - Accent: Pink `#c5216a`

2. **Pizzeria Italia** (`pizzeria.localhost:3000/order`):
   - Primary: Orange `#ff6b35`  
   - Accent: Green `#004225`

## Benefits After Migration

- ✅ Consistent brand experience across all restaurants
- ✅ Easy to add new restaurant brands
- ✅ Maintainable color system
- ✅ Type-safe color usage
- ✅ Fallback colors for robustness