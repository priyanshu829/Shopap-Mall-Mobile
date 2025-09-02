import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Store {
  id: string;
  store_name: string;
  business_name: string;
  store_domain: string;
  description: string;
  store_type: string;
  product_categories: string[] | null;
  service_categories: string[] | null;
  icon_url: string | null;
  logo_url: string | null;
  store_online: boolean;
  store_verified: boolean;
  store_rating: number;
  review_count: number;
  distance: number;
  address: string;
  latitude: number;
  longitude: number;
  city: string;
  phone: string;
  whatsapp: string;
  is_open_now: boolean;
  allow_order_delivery: boolean;
  allow_express_delivery: boolean;
}

interface StoresState {
  data: Store[];
  loading: boolean;
  error: string | null;
}

const initialState: StoresState = {
  data: [],
  loading: false,
  error: null,
};

const storesSlice = createSlice({
  name: "stores",
  initialState,
  reducers: {
    setStores: (state, action: PayloadAction<Store[]>) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setStores, setLoading, setError } = storesSlice.actions;
export default storesSlice.reducer;
