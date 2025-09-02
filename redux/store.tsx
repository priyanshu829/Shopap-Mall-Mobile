import { configureStore } from '@reduxjs/toolkit';
import appReducer from './slice/appSlice';
import locationReducer from './slice/locationSlice';
import storeReducer from './slice/storesSlice';
import themeReducer from './slice/themeSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    location: locationReducer,
    store: storeReducer,
    app: appReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
