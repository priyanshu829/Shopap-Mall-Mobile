import { ProductType } from './product'

export interface CartState {
  cart: CustomerCart | null
  loading: boolean
  error: string | null
}

export interface CartItem {
  id: string
  product_id: string
  product_option_id?: string
  product_name: string
  product_image: string
  product_type: ProductType
  sku: string
  selling_price: number
  max_retail_price: number
  quantity: number
  total: number
  booking_required: boolean
  document_required: boolean
}

export interface StoreCart {
  store_id: string
  store_name: string
  store_domain: string
  items: CartItem[]
  sub_total: number
  tax_rate: number
  tax_amount: number
  delivery_charge: number
  discount_rate: number
  discount_amount: number
  total: number
}

export interface CustomerCart {
  id: string
  customer_id: string
  store_carts: StoreCart[]
  total_stores: number
  total_items: number
  total_amount: number
}

// API Request types (matching backend exactly)
export interface AddToCartRequest {
  product_id: string
  product_option_id?: string
  quantity: number
}

export interface UpdateCartItemRequest {
  cart_item_id: string
  quantity: number
}

export interface RemoveFromCartRequest {
  cart_item_id: string
}

export interface ClearStoreCartRequest {
  store_id: string
}

// Simplified UI Helper types (no storeId needed)
export interface AddToCartPayload {
  productId: string
  productOptionId?: string
  quantity: number
}

export interface UpdateCartPayload {
  productId: string
  productOptionId?: string
  quantity: number
}
