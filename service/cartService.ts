/* eslint-disable @typescript-eslint/no-explicit-any */
import api from '@/lib/api'
import { AddToCartRequest, CustomerCart, UpdateCartItemRequest } from '@/types/cart'

export class CartService {
    static async fetchCart(): Promise<CustomerCart | null> {
        try {
            const response = await api.get('/cart')
            return response as CustomerCart
        } catch (error: any) {
            if (error.response?.status === 401) {
                throw new Error('UNAUTHORIZED')
            }
            throw new Error(error.message || 'Failed to fetch cart')
        }
    }

    static async addToCart(request: AddToCartRequest): Promise<CustomerCart> {
        try {
            const response = await api.post('/cart/add', request)
            return response as CustomerCart
        } catch (error: any) {
            if (error.response?.status === 401) {
                throw new Error('UNAUTHORIZED')
            }
            throw new Error(error.message || 'Failed to add item to cart')
        }
    }

    static async updateCartItem(request: UpdateCartItemRequest): Promise<CustomerCart> {
        try {
            const response = await api.put('/cart/update', request)
            return response as CustomerCart
        } catch (error: any) {
            if (error.response?.status === 401) {
                throw new Error('UNAUTHORIZED')
            }
            throw new Error(error.message || 'Failed to update cart item')
        }
    }

    static async removeCartItem(cartItemId: string): Promise<CustomerCart> {
        try {
            const response = await api.delete(`/cart/remove/${cartItemId}`)
            return response as CustomerCart
        } catch (error: any) {
            throw new Error(error.message || 'Failed to remove item from cart')
        }
    }

    static async clearStoreLocationCart(storeCartId: string): Promise<CustomerCart> {
        try {
            const response = await api.delete(`/cart/store/${storeCartId}`)
            return response as CustomerCart
        } catch (error: any) {
            throw new Error(error.message || 'Failed to clear store cart')
        }
    }

    static async clearCart(): Promise<CustomerCart> {
        try {
            const response = await api.delete('/cart/clear')
            return response as CustomerCart
        } catch (error: any) {
            throw new Error(error.message || 'Failed to clear cart')
        }
    }
}
