'use client'

import { SelectedStoreState, StoreDetail } from '@/types/store'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export const initialState: SelectedStoreState = {
  store: null,
  isLoading: false,
}

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    setStore(state, action: PayloadAction<StoreDetail | null>) {
      state.store = action.payload
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload
    },
    resetStore(state) {
      return { ...state, ...initialState }
    },
    setSelectedLocationId(state, action: PayloadAction<string | undefined>) {
      if (state.store) {
        state.store.selected_location_id = action.payload
      }
    },
  },
})

export const { setStore, setLoading, resetStore, setSelectedLocationId } = storeSlice.actions

export default storeSlice.reducer

export const selectors = {
  storeSelector: (state: { store: SelectedStoreState }) => state.store.store,
  isLoadingSelector: (state: { store: SelectedStoreState }) => state.store.isLoading,
  selectedLocationIdSelector: (state: { store: SelectedStoreState }) => state.store.store?.selected_location_id,
  selectedLocationSelector: (state: { store: SelectedStoreState }) => {
    const store = state.store.store
    const locationId = store?.selected_location_id
    return store?.locations.find(loc => loc.id === locationId) || null
  },
}
