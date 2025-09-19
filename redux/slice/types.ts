import { Location } from '@/types/app'
import { CustomerCart } from '@/types/cart'
import { Customer, Points } from '@/types/customer'

export interface CustomerState {
    profile: Customer | null
    isAuthenticated: boolean
    loading: boolean
    error: string | null
    token: string | null
    showLoginModal: boolean
    points: Points | null
}

export interface AppState {
    isLoading: boolean
    location: Location | undefined
    browser: { name: string; version: string; os: string } | undefined
}

export interface CartState {
    cart: CustomerCart | null
    loading: boolean
    error: string | null
}

export interface RootState {
    cart: CartState
    customer: CustomerState
    app: AppState
}
