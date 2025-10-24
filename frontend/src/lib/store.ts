import { configureStore } from "@reduxjs/toolkit";
import orderReducer from "../features/order/slices/orderSlice";
import configReducer from "../features/order/slices/configSlice";
import authReducer from "../features/auth/slices/authSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      order: orderReducer,
      config: configReducer,
      auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ["persist/PERSIST"],
        },
      }),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
