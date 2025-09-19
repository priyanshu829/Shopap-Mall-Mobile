export interface Currency {
  code: string // e.g., "INR", "USD"
  symbol: string // e.g., "₹", "$"
  name: string // e.g., "Indian Rupee", "US Dollar"
  decimal_digits: number
  rounding: number
  symbol_position: 'before' | 'after'
  decimal_separator: string
  thousand_separator: string
}

export const DEFAULT_CURRENCY: Currency = {
  code: 'INR',
  symbol: '₹',
  name: 'Indian Rupee',
  decimal_digits: 2,
  rounding: 0,
  symbol_position: 'before',
  decimal_separator: '.',
  thousand_separator: ',',
}


export interface Location {
  formattedAddress: string
  pincode?: string
  lat: number
  lng: number
  accuracy: number | null
}

export interface LocationDetail {
  placeId: string
  formattedAddress: string
  accuracy: number
  latitude: number
  longitude: number
  name?: string
  phoneNumber?: string
  street1?: string
  street2?: string
  city?: string
  state?: string
  zip?: string
  pincode?: string
  country?: string
  photos?: string[]
  rating?: number
  userRatingsTotal?: number
  website?: string
  openingHours?: {
    open_now?: boolean
    weekday_text?: string[]
  }
}

export interface DeviceInfo {
  brand: string;
  model: string;
  os: string;
  osVersion: string;
}

export interface AppState {
  isLoading: boolean;
  location?: Location;
  device?: DeviceInfo;
}
