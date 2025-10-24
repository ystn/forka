import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  OrderType,
  CartItem,
  RestaurantBranch,
  PaymentMethod,
  OrderStep,
} from "../types";

// Main order steps (visible in main stepper)
const mainOrderSteps: OrderStep[] = [
  {
    id: "branch-selection",
    name: "Restaurant",
    component: "BranchSelectionStep",
    isCompleted: false,
    isActive: true,
  },
  {
    id: "order-type",
    name: "Type de commande",
    component: "OrderTypeStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "categories",
    name: "Plats",
    component: "CategoryStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "cart-validation",
    name: "Panier",
    component: "CartValidationStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "payment",
    name: "Paiement",
    component: "PaymentStep",
    isCompleted: false,
    isActive: false,
  },
];

interface OrderState {
  currentStep: number;
  steps: OrderStep[];
  orderType: OrderType | null;
  selectedCategory: string | null;
  cart: CartItem[];
  selectedBranch: RestaurantBranch | null;
  paymentMethod: PaymentMethod | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: OrderState = {
  currentStep: 0,
  steps: mainOrderSteps,
  orderType: null,
  selectedCategory: null,
  cart: [],
  selectedBranch: null,
  paymentMethod: null,
  isLoading: false,
  error: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    // Navigation actions
    nextStep: (state) => {
      if (state.currentStep < state.steps.length - 1) {
        const nextStep = state.currentStep + 1;
        state.currentStep = nextStep;
        state.steps = state.steps.map((step, index) => ({
          ...step,
          isActive: index === nextStep,
          isCompleted: index < nextStep,
        }));
      }
    },

    previousStep: (state) => {
      if (state.currentStep > 0) {
        const prevStep = state.currentStep - 1;
        state.currentStep = prevStep;
        state.steps = state.steps.map((step, index) => ({
          ...step,
          isActive: index === prevStep,
          isCompleted: index < prevStep,
        }));
      }
    },

    goToStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
      state.steps = state.steps.map((step, index) => ({
        ...step,
        isActive: index === action.payload,
        isCompleted: index < action.payload,
      }));
    },

    completeStep: (state, action: PayloadAction<number>) => {
      state.steps = state.steps.map((step, index) => ({
        ...step,
        isCompleted: index <= action.payload,
      }));
    },

    // Order data actions
    setOrderType: (state, action: PayloadAction<OrderType>) => {
      state.orderType = action.payload;
    },

    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },

    setBranch: (state, action: PayloadAction<RestaurantBranch>) => {
      state.selectedBranch = action.payload;
    },

    setPaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
      state.paymentMethod = action.payload;
    },

    // Cart actions
    addToCart: (state, action: PayloadAction<CartItem>) => {
      state.cart.push(action.payload);
    },

    updateCartItem: (
      state,
      action: PayloadAction<{ index: number; item: CartItem }>
    ) => {
      const { index, item } = action.payload;
      if (state.cart[index]) {
        state.cart[index] = item;
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart.splice(action.payload, 1);
    },

    clearCart: (state) => {
      state.cart = [];
    },

    // Loading and error actions
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Reset action
    resetOrder: () => initialState,
  },
});

export const {
  nextStep,
  previousStep,
  goToStep,
  completeStep,
  setOrderType,
  setCategory,
  setBranch,
  setPaymentMethod,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  setLoading,
  setError,
  resetOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
