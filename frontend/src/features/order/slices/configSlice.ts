import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, OrderStep } from "../types";

// Item configuration steps (visible only during item configuration)
const itemConfigSteps: OrderStep[] = [
  {
    id: "menu-type",
    name: "Seul/Menu",
    component: "MenuTypeStep",
    isCompleted: false,
    isActive: true,
  },
  {
    id: "sauces",
    name: "Sauces",
    component: "SaucesStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "fries",
    name: "Frites",
    component: "FriesStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "ingredients",
    name: "Ingrédients",
    component: "IngredientsStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "drinks",
    name: "Boisson",
    component: "DrinksStep",
    isCompleted: false,
    isActive: false,
  },
  {
    id: "cross-sell",
    name: "Suggestions",
    component: "CrossSellStep",
    isCompleted: false,
    isActive: false,
  },
];

interface ConfigState {
  isConfiguring: boolean;
  currentConfigStep: number;
  configSteps: OrderStep[];
  currentItemBeingConfigured: Partial<CartItem> | null;
}

const initialState: ConfigState = {
  isConfiguring: false,
  currentConfigStep: 0,
  configSteps: itemConfigSteps,
  currentItemBeingConfigured: null,
};

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    // Item configuration flow
    startItemConfig: (state, action: PayloadAction<Partial<CartItem>>) => {
      state.isConfiguring = true;
      state.currentConfigStep = 0;
      state.currentItemBeingConfigured = action.payload;
      state.configSteps = state.configSteps.map((step, index) => ({
        ...step,
        isActive: index === 0,
        isCompleted: false,
      }));
    },

    exitItemConfig: (state) => {
      state.isConfiguring = false;
      state.currentConfigStep = 0;
      state.currentItemBeingConfigured = null;
    },

    nextConfigStep: (state) => {
      if (state.currentConfigStep < state.configSteps.length - 1) {
        const nextStep = state.currentConfigStep + 1;
        state.currentConfigStep = nextStep;
        state.configSteps = state.configSteps.map((step, index) => ({
          ...step,
          isActive: index === nextStep,
          isCompleted: index < nextStep,
        }));
      }
    },

    previousConfigStep: (state) => {
      if (state.currentConfigStep > 0) {
        const prevStep = state.currentConfigStep - 1;
        state.currentConfigStep = prevStep;
        state.configSteps = state.configSteps.map((step, index) => ({
          ...step,
          isActive: index === prevStep,
          isCompleted: index < prevStep,
        }));
      }
    },

    goToConfigStep: (state, action: PayloadAction<number>) => {
      state.currentConfigStep = action.payload;
      state.configSteps = state.configSteps.map((step, index) => ({
        ...step,
        isActive: index === action.payload,
        isCompleted: index < action.payload,
      }));
    },

    updateCurrentItem: (state, action: PayloadAction<Partial<CartItem>>) => {
      if (state.currentItemBeingConfigured) {
        state.currentItemBeingConfigured = {
          ...state.currentItemBeingConfigured,
          ...action.payload,
        };
      }
    },

    resetConfig: () => initialState,
  },
});

export const {
  startItemConfig,
  exitItemConfig,
  nextConfigStep,
  previousConfigStep,
  goToConfigStep,
  updateCurrentItem,
  resetConfig,
} = configSlice.actions;

export default configSlice.reducer;
