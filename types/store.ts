import { Metadata } from './common'
// import { Currency } from './app'

export interface SelectedStoreState {
  store: StoreDetail | null
  isLoading: boolean
}

export interface StoreDetail {
  id: string
  store_name: string
  product_categories: string[]
  service_categories: string[]
  store_domain: string
  store_type: string
  store_online: boolean
  store_verified: boolean
  locations: StoreLocation[]
  store_settings: StoreSettings
  contact_info: ContactInfo
  store_rating: number
  selected_location_id?: string
}

export interface StoreLocation {
  id: string
  store_id: string
  type: 'head_office' | 'branch' | 'warehouse'
  name: string
  formatted_address: string
  street1: string
  street2: string
  city: string
  state: string
  postal_code: string
  country: string
  landmark: string
  latitude: number
  longitude: number
  placeId: string
  rating: number
  userRatingsTotal: number
  contact_info: ContactInfo
  is_active: boolean
  is_default: boolean
  tags: string[] | null
  metadata: Metadata
}

// export interface StoreDetail {
//   id: string
//   store_name: string
//   business_name: string
//   description: string
//   store_domain: string
//   store_type: StoreType
//   store_online: boolean
//   store_verified: boolean
//   kyb_verified: boolean
//   store_settings: StoreSettings
//   contact_info: ContactInfo
//   currency: Currency
//   locations: StoreLocation[]
//   store_rating: number
//   product_categories: string[]
//   service_categories: string[]
//   pricing_plan: number
//   available_modules: string[]
//   plan_limits: PlanLimits
//   metadata: Metadata
// }

export interface StoreSettings {
  icon_url: string
  logo_url: string
  qr_store_settings: QRStoreSettings
  shopap_mall_settings: ShopapMallSettings
  order_settings: OrderSettings
  delivery_settings: DeliverySettings
  kyb_settings: KYBSettings
  notification_settings: NotificationSettings
  payment_settings: PaymentSettings
  tax_settings: TaxSettings
  opening_hours: OpeningHours[] | null
}

export interface QRStoreSettings {
  store_theme: Theme
  store_layout: string
  store_seo: StoreSeo
  home_page: HomePage
}

export interface Theme {
  mode: string
  primary_color: string
  secondary_color: string
  text_color: string
  font_family: string
}

export interface StoreSeo {
  store_title: string
  store_description: string
  store_keywords: string
  store_image: string
  store_url: string
}

export interface HomePage {
  banners: Banner[]
  featured_categories: string[]
  product_sections: ProductSection[]
}

export interface Banner {
  image: string
  title: string
  button_text: string
  url: string
  enabled: boolean
}

export interface ProductSection {
  title: string
  products: string[]
  enabled: boolean
}

export interface ShopapMallSettings {
  is_listed: boolean
  home_page: HomePage
  marketing_rate: number
  visibility_range: number
}

export interface OpeningHours {
  day_of_week: string
  open_time: string
  close_time: string
}

export interface OrderSettings {
  order_prefix: string
  auto_accept_order: boolean
  allow_out_of_stock_order: boolean
  allow_order_edit: boolean
  allow_order_cancellation: boolean
  order_cancellation_time: number
  order_cancellation_unit: string
  allow_order_return: boolean
  order_return_time: number
  order_return_unit: string
  order_return_charge: number
  allow_order_exchange: boolean
  order_exchange_time: number
  order_exchange_unit: string
}

export interface DeliverySettings {
  allow_order_delivery: boolean
  order_delivery_time: number
  order_delivery_unit: string
  order_delivery_charge: number
  allow_express_delivery: boolean
  express_delivery_time: number
  express_delivery_unit: string
  express_delivery_charge: number
}

export interface KYBSettings {
  aadhar_number: string
  pan_number: string
  pan_proof_url: string
  address_proof_url: string
  gst_number: string
  gst_document_url: string
}

export interface NotificationSettings {
  email_notifications: boolean
  sms_notifications: boolean
  whatsapp_notifications: boolean
}

export interface PaymentSettings {
  cash_enabled: boolean
  cash_on_delivery: boolean
  upi_enabled: boolean
  online_enabled: boolean
  credit_sale_enabled: boolean
  wallet_enabled: boolean
  online_providers: PaymentProvider[] | null
}

export interface TaxSettings {
  is_tax_enabled: boolean
  gstin: string
  is_tax_inclusive: boolean
  tax_percentage: number
}

export interface ContactInfo {
  email: string
  phone: string
  whatsapp: string
  facebook: string
  instagram: string
  twitter: string
  linkedin: string
}

export interface PlanLimits {
  max_products: number
  max_orders: number
  max_customers: number
  max_team_members: number
  max_locations: number
  has_website: boolean
  has_custom_domain: boolean
  has_advanced_seo: boolean
  has_api_access: boolean
  has_white_label: boolean
}

export type StoreType = 'retail' | 'wholesale' | 'ecommerce' | 'service'

export interface PaymentProvider {
  type: string
  is_enabled: boolean
  config?: {
    merchant_id: string
    api_key: string
    api_secret: string
    webhook_secret: string
  }
}
