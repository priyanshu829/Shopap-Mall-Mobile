// redux/slice/locationSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type LocationState = {
  name: string;        // e.g., "Bangalore" or entered by user
  latitude?: number;   // optional for now
  longitude?: number;  // optional for now
};

const initialState: LocationState = {
  name: "Default Location",
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setLocation(state, action: PayloadAction<LocationState>) {
      state.name = action.payload.name;
      state.latitude = action.payload.latitude;
      state.longitude = action.payload.longitude;
    },
  },
});

export const { setLocation } = locationSlice.actions;
export default locationSlice.reducer;
