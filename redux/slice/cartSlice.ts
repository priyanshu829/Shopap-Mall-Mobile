'use client'
import { CustomerCart } from '@/types/cart'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { CartState, RootState } from './types'

const initialState: CartState = {
    cart: null,
    loading: false,
    error: null,
}

const findCartItem = (state: RootState, productId: string, locationId: string, optionId?: string) => {
    if (!state.cart.cart) return null

    for (const storeCart of state.cart.cart.store_carts) {
        if (storeCart.location_id !== locationId) continue

        const item = storeCart.items.find(item => {
            const productMatch = item.product_id === productId
            const optionMatch = optionId ? item.product_option_id === optionId : !item.product_option_id
            return productMatch && optionMatch
        })

        if (item) return item
    }
    return null
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload
        },
        setCart: (state, action: PayloadAction<CustomerCart | null>) => {
            state.cart = action.payload
            state.loading = false
            state.error = null
        },
        clearCart: state => {
            state.cart = null
            state.error = null
        },
        clearError: state => {
            state.error = null
        },
        resetCart: () => initialState,
    },
})

export const { setLoading, setError, setCart, clearCart, clearError, resetCart } = cartSlice.actions

export const cartSelectors = {
    selectCart: (state: RootState) => state.cart.cart || null,
    selectCartLoading: (state: RootState) => state.cart.loading,
    selectCartError: (state: RootState) => state.cart.error,
    selectTotalItems: (state: RootState) => state.cart.cart?.total_items || 0,
    selectTotalAmount: (state: RootState) => state.cart.cart?.total_amount || 0,

    selectStoreCart: (storeId: string, locationId: string) => (state: RootState) => {
        return state.cart.cart?.store_carts.find(sc => sc.store_id === storeId && sc.location_id === locationId)
    },

    selectLocationCarts: (locationId: string) => (state: RootState) => {
        return state.cart.cart?.store_carts?.filter(sc => sc.location_id === locationId) || []
    },

    selectCartItem: (productId: string, locationId: string, optionId?: string) => (state: RootState) => {
        return findCartItem(state, productId, locationId, optionId)
    },

    selectIsProductInCart: (productId: string, locationId: string, optionId?: string) => (state: RootState) => {
        return !!findCartItem(state, productId, locationId, optionId)
    },

    selectCartItemQuantity: (productId: string, locationId: string, optionId?: string) => (state: RootState) => {
        const cartItem = findCartItem(state, productId, locationId, optionId)
        return cartItem?.quantity || 0
    },

    selectProductStore: (productId: string, locationId: string, optionId?: string) => (state: RootState) => {
        if (!state.cart.cart) return null

        for (const storeCart of state.cart.cart.store_carts) {
            if (storeCart.location_id !== locationId) continue

            const hasItem = storeCart.items.some(item => {
                const productMatch = item.product_id === productId
                const optionMatch = optionId ? item.product_option_id === optionId : !item.product_option_id
                return productMatch && optionMatch
            })
            if (hasItem) return storeCart
        }
        return null
    },

    selectCartsByLocation: (state: RootState) => {
        if (!state.cart.cart) return {}

        return state.cart.cart.store_carts.reduce(
            (acc, storeCart) => {
                if (!acc[storeCart.location_id]) {
                    acc[storeCart.location_id] = {
                        location_id: storeCart.location_id,
                        location_name: storeCart.location_name,
                        stores: [],
                    }
                }
                acc[storeCart.location_id].stores.push(storeCart)
                return acc
            },
            {} as Record<string, { location_id: string; location_name: string; stores: typeof state.cart.cart.store_carts }>,
        )
    },
}

export default cartSlice.reducer
