import { Metadata } from './common'

export interface Product {
  id: string
  name: string
  icon_url: string
  url: string
  sku: string
  selling_price: number
  max_retail_price: number
  description: string
  product_type: ProductType
  images: string[]
  videos: string[]
  brands: string[]
  discount_percent: number
  product_options: ProductOption[]
  product_info?: ProductInfo
  service_info?: ServiceInfo
  categories: CategoryInfo[]
  information: ProductInformation[]
  active: boolean
  booking_required: boolean
  return_allowed: boolean
  refund_allowed: boolean
  exchange_allowed: boolean
  tax_info: {
    taxable: boolean
    tax_rate: number
  }
  metadata: Metadata
}

export enum ProductType {
  PRODUCT = 'product',
  SERVICE = 'service',
}
export interface Dimension {
  length: number
  width: number
  height: number
  weight: number
}

export type ProductUnit = string // Define as needed, e.g., "kg", "piece", etc.

export interface ProductInfo {
  unit: ProductUnit
  dimensions: Dimension
}

export type DurationType = 'minutes' | 'hours' | 'days' | 'weeks' | 'months'

export type ServiceLocation = 'in_store' | 'at_home' | 'online'

export interface ServiceInfo {
  locations: ServiceLocation[]
  duration: number
  duration_type: DurationType
}

export interface ProductInformation {
  heading: string
  content: string
}

export interface ProductOption {
  id: string
  name: string
  cost_price: number
  selling_price: number
  max_retail_price: number
  sku: string
  icon_url: string
  active: boolean
  description?: string
}

export interface CategoryInfo {
  id: string
  name: string
  icon_url: string
  url: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  page: number
  limit: number
  has_next: boolean
}

export interface ProductFilters {
  search: string
  min_price: number
  max_price: number
  product_type: string
  brand: string
  sort_by: string
  sort_order: string
}
