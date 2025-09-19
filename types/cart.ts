import { Metadata } from './common'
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
  tax_rate: number
  tax_amount: number
  quantity: number
  total: number
  booking_required: boolean
  document_required: boolean
}

export interface StoreCart {
  id: string
  store_id: string
  store_name: string
  store_domain: string
  location_id: string
  location_name: string
  items: CartItem[]
  total_items: number
  sub_total: number
  total_tax_amount: number
  total: number
  metadata: Metadata
}

export interface CustomerCart {
  id: string
  customer_id: string
  store_carts: StoreCart[]
  total_stores: number
  total_items: number
  total_amount: number
  metadata: Metadata
}

// API Request types (matching backend exactly)
export interface AddToCartRequest {
  product_id: string
  product_option_id?: string
  quantity: number
  location_id: string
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
  location_id: string
}

export interface AddToCartPayload {
  productId: string
  productOptionId?: string
  quantity: number
  locationId: string // Add location ID
}

export interface UpdateCartPayload {
  productId: string
  productOptionId?: string
  quantity: number
  locationId: string
}
