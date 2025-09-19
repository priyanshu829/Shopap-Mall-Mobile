// redux/slice/appSlice.ts
import { AppState, DeviceInfo, Location } from "@/types/app";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export const initialState: AppState = {
  isLoading: false,
  location: Location | null,
  device: DeviceInfo | null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setLocation(state, action: PayloadAction<Location | undefined>) {
      state.location = action.payload;
    },
    setDevice(
      state,
      action: PayloadAction<DeviceInfo | undefined>
    ) {
      state.device = action.payload;
    },
    resetApp(state) {
      return { ...state, ...initialState };
    },
  },
});

export const { setLoading, setLocation, setDevice, resetApp } =
  appSlice.actions;

export default appSlice.reducer;

export const selectors = {
  loadingSelector: (state: { app: AppState }) => state.app.isLoading,
  locationSelector: (state: { app: AppState }) => state.app.location,
  deviceSelector: (state: { app: AppState }) => state.app.device,
};

