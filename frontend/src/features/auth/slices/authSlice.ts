import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  loyaltyPoints: number;
  totalOrders: number;
  memberSince: string;
  hasActiveDiscount: boolean;
  discountPercentage: number;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  discountApplied: boolean;
  showDiscountPopup: boolean;
  showAccountModal: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  discountApplied: false,
  showDiscountPopup: false,
  showAccountModal: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signUp: (
      state,
      action: PayloadAction<{
        email: string;
        firstName: string;
        lastName: string;
        phone: string;
      }>
    ) => {
      const { email, firstName, lastName, phone } = action.payload;
      state.user = {
        id: `user-${Date.now()}`,
        email,
        firstName,
        lastName,
        phone,
        loyaltyPoints: 0,
        totalOrders: 0,
        memberSince: new Date().toISOString(),
        hasActiveDiscount: true,
        discountPercentage: 15,
      };
      state.isAuthenticated = true;
      state.discountApplied = true;
      state.showAccountModal = false;
      state.showDiscountPopup = false;
    },

    signIn: (
      state,
      action: PayloadAction<{
        email: string;
        // In real app, this would come from API response
        userData: User;
      }>
    ) => {
      state.user = action.payload.userData;
      state.isAuthenticated = true;
      state.showAccountModal = false;
      state.showDiscountPopup = false;
    },

    signOut: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.discountApplied = false;
    },

    applyDiscount: (state) => {
      if (state.user?.hasActiveDiscount) {
        state.discountApplied = true;
      }
    },

    removeDiscount: (state) => {
      state.discountApplied = false;
    },

    showDiscountPopup: (state) => {
      if (!state.isAuthenticated && !state.showDiscountPopup) {
        state.showDiscountPopup = true;
      }
    },

    hideDiscountPopup: (state) => {
      state.showDiscountPopup = false;
    },

    showAccountModal: (state) => {
      state.showAccountModal = true;
      state.showDiscountPopup = false;
    },

    hideAccountModal: (state) => {
      state.showAccountModal = false;
    },

    addLoyaltyPoints: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.loyaltyPoints += action.payload;
      }
    },

    incrementOrderCount: (state) => {
      if (state.user) {
        state.user.totalOrders += 1;
      }
    },
  },
});

export const {
  signUp,
  signIn,
  signOut,
  applyDiscount,
  removeDiscount,
  showDiscountPopup,
  hideDiscountPopup,
  showAccountModal,
  hideAccountModal,
  addLoyaltyPoints,
  incrementOrderCount,
} = authSlice.actions;

export default authSlice.reducer;
