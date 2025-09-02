import { AppState, Location } from '@/types/app'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export const initialState: AppState = {
  isLoading: false,
  location: undefined,
  browser: undefined,
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload
    },
    setLocation(state, action: PayloadAction<Location | undefined>) {
      state.location = action.payload
    },
    setBrowser(state, action: PayloadAction<{ name: string; version: string; os: string }>) {
      state.browser = action.payload
    },
    resetApp(state) {
      return { ...state, ...initialState }
    },
  },
})

export const { setLoading, setLocation, setBrowser, resetApp } = appSlice.actions

export default appSlice.reducer

export const selectors = {
  loadingSelector: (state: { app: AppState }) => state.app.isLoading,
  locationSelector: (state: { app: AppState }) => state.app.location,
  browserSelector: (state: { app: AppState }) => state.app.browser,
}
