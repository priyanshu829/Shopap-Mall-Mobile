'use client'
import type { Address, CustomerState } from '@/types/customer'
import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '../store'

const initialState: CustomerState = {
    profile: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    token: null,
    showLoginModal: false,
    points: null,
}

export const customerSlice = createSlice({
    name: 'customer',
    initialState,
    reducers: {
        logout: state => {
            state.profile = null
            state.isAuthenticated = false
            state.error = null
        },
        updateProfile(state, action: PayloadAction<CustomerState['profile']>) {
            state.profile = action.payload
        },
        updatePoints(state, action: PayloadAction<CustomerState['points']>) {
            if (state.points) {
                state.points = {
                    ...state.points,
                    ...action.payload,
                }
            } else {
                state.points = action.payload
            }
        },
        setAuthenticated: (state, action: PayloadAction<boolean>) => {
            state.isAuthenticated = action.payload
        },
        setLoader: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
        setLoginModal: (state, action: PayloadAction<boolean>) => {
            state.showLoginModal = action.payload
        },
        setToken(state, action: PayloadAction<string>) {
            state.token = action.payload
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload
        },
        // Address management reducers (for local state updates)
        addAddress: (state, action: PayloadAction<Address>) => {
            if (state.profile) {
                state.profile.addresses = state.profile.addresses || []
                state.profile.addresses.push(action.payload)
            }
        },
        updateAddress: (state, action: PayloadAction<Address>) => {
            if (state.profile?.addresses) {
                const index = state.profile.addresses.findIndex(addr => addr.id === action.payload.id)
                if (index !== -1) {
                    state.profile.addresses[index] = action.payload
                }
            }
        },
        removeAddress: (state, action: PayloadAction<string>) => {
            if (state.profile?.addresses) {
                state.profile.addresses = state.profile.addresses?.filter(addr => addr.id !== action.payload)
            }
        },
        setDefaultAddress: (state, action: PayloadAction<string>) => {
            if (state.profile?.addresses) {
                state.profile.addresses.forEach(addr => {
                    addr.is_default = addr.id === action.payload
                })
                if (state.profile) {
                    state.profile.default_address_id = action.payload
                }
            }
        },
        resetCustomer: () => initialState,
    },
})

export const {
    logout,
    updateProfile,
    setAuthenticated,
    setLoader,
    setToken,
    resetCustomer,
    setLoginModal,
    updatePoints,
    setError,
    addAddress,
    updateAddress,
    removeAddress,
    setDefaultAddress,
} = customerSlice.actions

export default customerSlice.reducer

export const selectors = {
    selectCustomerProfile: (state: RootState) => state.customer.profile,
    selectCustomerPoints: (state: RootState) => state.customer.points,
    selectIsAuthenticated: (state: RootState) => state.customer.isAuthenticated,
    selectCustomerLoading: (state: RootState) => state.customer.loading,
    selectCustomerError: (state: RootState) => state.customer.error,
    selectToken: (state: RootState) => state.customer.token,
    selectLoginModal: (state: RootState) => state.customer.showLoginModal,
    selectCustomerAddresses: (state: RootState) => state.customer.profile?.addresses || [],
    selectDefaultAddress: (state: RootState) => state.customer.profile?.addresses?.find(addr => addr.is_default),
}
