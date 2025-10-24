# Quick Migration Script for All Order Steps

## ✅ Completed Components
1. **MenuTypeStep.tsx** - Fully migrated ✓
2. **CrossSellStep.tsx** - Fully migrated ✓  
3. **FriesStep.tsx** - Fully migrated ✓
4. **SaucesStep.tsx** - Fully migrated ✓
5. **CategoryStep.tsx** - Fully migrated ✓
6. **BranchSelectionStep.tsx** - Fully migrated ✓
7. **CartValidationStep.tsx** - Fully migrated ✓
8. **DrinksStep.tsx** - Partially migrated (continue button updated)
9. **IngredientsStep.tsx** - Partially migrated (current item display and continue button updated)
10. **OrderTypeStep.tsx** - Fully migrated ✓
11. **PaymentStep.tsx** - Fully migrated ✓

## 🔄 Next Components to Migrate

### Remaining Components (2):
12. **MenuItemStep.tsx** - Individual menu item selection
13. **OrderProgress.tsx** - Track order status
14. **OrderTrackingStep.tsx** - Live order tracking

### Modal Components (2):
15. **AccountModal.tsx** - User account management
16. **DiscountPopup.tsx** - Discount/coupon selection

## 🧪 Testing After Each Migration

After migrating each component, test with different restaurant brands:

1. **Majestic**: `http://majestic.localhost:3000/order`
   - Should show blue primary, pink accent colors

2. **Pizzeria Italia**: `http://pizzeria.localhost:3000/order`  
   - Should show orange primary, green accent colors

## 📋 Migration Checklist Template

For each component, copy this checklist:

```
□ Add useBrandColors import
□ Add brandColors hook usage  
□ Replace hover:border-blue-* with mouse events
□ Replace bg-blue-* with brandColors.primaryBg
□ Replace text-blue-* with brandColors.primaryText
□ Replace bg-green-* with brandColors.accentBg
□ Replace text-green-* with brandColors.accentText
□ Replace border-blue-* with brandColors.primary
□ Test with Majestic brand
□ Test with Pizzeria brand
□ Verify no console errors
□ Check all interactive states work
```

## 🔧 Common Patterns

### Button with Brand Colors:
```tsx
<Button
  className="text-white"
  style={brandColors.primaryBg}
  onClick={handleClick}
>
  Continue
</Button>
```

### Selected State:
```tsx
<div
  className="border-2 transition-all"
  style={
    isSelected 
      ? {
          borderColor: brandColors.primary,
          backgroundColor: brandColors.primaryBgLight.backgroundColor,
          boxShadow: `0 0 0 2px ${brandColors.primary}33`,
        }
      : { borderColor: '#e5e7eb' }
  }
>
```

### Check Icon:
```tsx
<div 
  className="w-6 h-6 rounded-full flex items-center justify-center"
  style={brandColors.primaryBg}
>
  <Check className="w-4 h-4 text-white" />
</div>
```

### Price Badge:
```tsx
<div 
  className="px-2 py-1 rounded-full text-xs font-medium text-white"
  style={brandColors.accentBg}
>
  {price}€
</div>
```

## 🎉 After All Migrations Complete

1. Update `MIGRATION_GUIDE.md` with ✅ status
2. Test complete order flow with both brands
3. Document any brand-specific customizations needed
4. Consider adding more restaurant brands to test scalability

## 🚀 Next Steps After Brand Colors

1. **Dynamic Restaurant Themes**: Logo, fonts, layouts
2. **Brand-Specific Components**: Custom order flow variations  
3. **Advanced Branding**: Animations, sounds, micro-interactions
4. **Multi-Brand Analytics**: Track brand performance differences