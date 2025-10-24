export type OrderType = "dine-in" | "takeaway" | "delivery";

export type PaymentMethod =
  | "paypal"
  | "card"
  | "visa"
  | "mastercard"
  | "cash"
  | "apple-pay"
  | "google-pay";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "in-delivery"
  | "completed"
  | "cancelled";

export interface RestaurantBranch {
  id: string;
  name: string;
  address: string;
  phone: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  deliveryZones: string[];
  openingHours: {
    [key: string]: {
      open: string;
      close: string;
      isOpen: boolean;
    };
  };
}

export interface Sauce {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isSpicy: boolean;
  isPopular: boolean;
  image?: string;
}

export interface FriesType {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export interface Drink {
  id: string;
  name: string;
  price: number;
  size: "small" | "medium" | "large";
  image?: string;
  category: "soft-drink" | "juice" | "water" | "hot-drink";
}

export interface RemovableIngredient {
  id: string;
  name: string;
  canRemove: boolean;
}

export interface CrossSellItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category:
    | "starter"
    | "side"
    | "snack"
    | "dessert"
    | "chicken-wings"
    | "nuggets";
  isPopular?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isAvailable: boolean;
  preparationTime: number;
  allergens: string[];
  nutritionInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  removableIngredients: RemovableIngredient[];
  canBeMenu: boolean;
  menuPrice?: number;
  includedSauces: number; // Number of free sauces
}

export interface MenuConfig {
  drink: Drink | null;
  fries: FriesType | null;
  drinkIncluded: boolean;
  friesIncluded: boolean;
  extraPrice: number;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  isMenu: boolean;
  menuConfig?: MenuConfig;
  selectedSauces: Sauce[];
  removedIngredients: string[];
  crossSellItems: CrossSellItem[];
  specialInstructions?: string;
  totalPrice: number;
}

export interface OrderDetails {
  id: string;
  type: OrderType;
  items: CartItem[];
  selectedBranch: RestaurantBranch;
  subtotal: number;
  deliveryFee: number;
  taxAmount: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  estimatedTime: number;
  createdAt: Date;
  customerInfo: {
    name: string;
    phone: string;
    email: string;
    address?: string;
  };
  deliveryAddress?: {
    street: string;
    city: string;
    postalCode: string;
    instructions?: string;
  };
}

export interface OrderStep {
  id: string;
  name: string;
  component: string;
  isCompleted: boolean;
  isActive: boolean;
  data?: Record<string, unknown>;
}

export interface OrderState {
  currentStep: number;
  steps: OrderStep[];
  orderType: OrderType | null;
  selectedCategory: string | null;
  cart: CartItem[];
  orderDetails: Partial<OrderDetails>;
  isLoading: boolean;
  error: string | null;
  // Item configuration mode
  isConfiguring: boolean;
  configSteps: OrderStep[];
  currentConfigStep: number;
  currentItemBeingConfigured?: Partial<CartItem>;
}
