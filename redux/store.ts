import { configureStore } from '@reduxjs/toolkit';
import appReducer from './slice/appSlice';
import cartReducer from "./slice/cartSlice";
import customerReducer from './slice/customerSlice';
import locationReducer from './slice/locationSlice';
import storeReducer from './slice/storesSlice';
import themeReducer from './slice/themeSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    location: locationReducer,
    store: storeReducer,
    app: appReducer,
    cart: cartReducer,
    customer: customerReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
