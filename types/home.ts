export interface StoreListingItem {
  id: string // Changed from _id to id
  store_name: string
  business_name: string
  description: string
  store_domain: string
  store_type: string
  product_categories: string[]
  service_categories: string[] | null
  icon_url: string
  logo_url: string
  images: string[] | null
  store_online: boolean
  store_verified: boolean
  kyb_verified: boolean
  store_rating: number
  review_count: number
  distance: number
  address: string
  latitude: number
  longitude: number
  city: string
  area: string
  zip: string
  phone: string
  whatsapp: string
  is_open_now: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  opening_hours: any | null
  is_listed_in_mall: boolean
  marketing_rate: number
  visibility_range: number
}

export interface StoreListingResponse {
  stores: StoreListingItem[]
  pagination: {
    current_page: number
    per_page: number
    total_pages: number
    total_stores: number
    has_next_page: boolean
    has_prev_page: boolean
  }
  filters: {
    location: {
      latitude: number
      longitude: number
      radius: number
    }
    categories: {
      product_categories: string[] | null
      service_categories: string[] | null
      store_types: string[] | null
    }
    status: {
      online_only: boolean
      verified_only: boolean
      open_now: boolean
      mall_listed_only: boolean
    }
    rating: {
      min_rating: number
    }
    sort: {
      sort_by: string
      sort_order: string
    }
  }
}

export interface FilterOptions {
  searchQuery: string
  categories: string[]
  storeTypes: string[]
  onlineOnly: boolean
  verifiedOnly: boolean
  openNow: boolean
  minRating: number
  sortBy: string
  sortOrder: string
  radius?: number
}

export interface StoreListingParams {
  latitude?: number
  longitude?: number
  radius?: number
  product_categories?: string[]
  service_categories?: string[]
  store_types?: string[]
  search_query?: string
  store_name?: string
  online_only?: boolean
  verified_only?: boolean
  open_now?: boolean
  mall_listed_only?: boolean
  min_rating?: number
  sort_by?: 'distance' | 'rating' | 'name' | 'created_date' | 'relevance'
  sort_order?: 'asc' | 'desc'
  page?: number
  per_page?: number
}
