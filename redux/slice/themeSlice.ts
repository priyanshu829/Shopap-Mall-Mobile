import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  themeMode: ThemeMode;
}

const initialState: ThemeState = {
  themeMode: 'system',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.themeMode = action.payload;
    },
    hydrateTheme: (state, action: PayloadAction<ThemeMode>) => {
      // used only once on startup to hydrate from storage
      state.themeMode = action.payload;
    },
  },
});

export const { setThemeMode, hydrateTheme } = themeSlice.actions;
export default themeSlice.reducer;
