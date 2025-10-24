# Order Feature - Redux Integration

## Architecture

L'ordre feature utilise maintenant Redux Toolkit intégré dans le store global de l'application.

### Store Structure

```
src/
├── store/
│   ├── index.ts          # Store global avec order & config slices
│   └── hooks.ts          # Hooks Redux typés (useAppDispatch, useAppSelector)
└── features/order/
    ├── store/slices/
    │   ├── orderSlice.ts     # Gestion du flow principal de commande
    │   └── configSlice.ts    # Gestion de la configuration d'articles
    └── hooks/
        ├── index.ts          # Export principal du hook useOrder
        └── useOrderRedux.ts  # Hook composite qui combine les slices
```

### State Management

#### Order Slice
Gère le flow principal de commande :
- **Steps** : Type de commande → Plats → Panier → Restaurant → Paiement
- **Cart** : Gestion du panier global
- **Order Data** : Type de commande, restaurant sélectionné, méthode de paiement

#### Config Slice
Gère la configuration d'articles individuels :
- **Config Steps** : Seul/Menu → Sauces → Frites → Ingrédients → Boisson → Suggestions
- **Current Item** : Article en cours de configuration
- **Configuration Mode** : État de configuration actif/inactif

### Usage

```typescript
import { useOrder } from '@/features/order/hooks';

export default function MyComponent() {
  const {
    state,                    // État combiné (order + config)
    
    // Navigation flow principal
    nextStep,
    previousStep,
    goToStep,
    
    // Navigation configuration
    nextConfigStep,
    previousConfigStep,
    goToConfigStep,
    
    // Configuration d'articles
    startItemConfig,
    exitItemConfig,
    updateCurrentItem,
    finishItemConfig,
    
    // Gestion du panier
    addToCart,
    updateCartItem,
    removeFromCart,
    
    // Utilities
    calculateTotal,
  } = useOrder();
  
  return (
    // JSX here
  );
}
```

### Two-Stepper System

#### Main Order Stepper
1. **Type de commande** - Sur place, à emporter, livraison
2. **Plats** - Sélection de catégories et articles
3. **Panier** - Validation du panier
4. **Restaurant** - Choix de la succursale
5. **Paiement** - Finalisation de la commande

#### Item Configuration Stepper
1. **Seul/Menu** - Choix du type (article seul ou menu complet)
2. **Sauces** - Sélection des sauces
3. **Frites** - Type de frites (si menu)
4. **Ingrédients** - Suppression d'ingrédients
5. **Boisson** - Choix de boisson (si menu)
6. **Suggestions** - Articles supplémentaires

### Migration des Composants

Pour migrer un composant existant :

```diff
- import { useOrder } from "../../hooks/useOrder";
+ import { useOrder } from "../../hooks";

// Pour les steps de configuration :
- const { previousStep, nextStep, updateCartItem } = useOrder();
+ const { previousConfigStep, nextConfigStep, updateCurrentItem } = useOrder();

// L'état de l'article en cours :
- const currentItem = state.cart[state.cart.length - 1];
+ const currentItem = state.currentItemBeingConfigured;
```

### Benefits

1. **Performance** : Sélecteurs memoïsés automatiquement
2. **DevTools** : Debug avec Redux DevTools
3. **Scalabilité** : Facile d'ajouter de nouveaux features
4. **Type Safety** : TypeScript complet
5. **Testing** : Actions et reducers facilement testables
6. **Global State** : Accessible depuis n'importe où dans l'app