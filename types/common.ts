export type Metadata = {
  created_at: number
  updated_at: number
  created_by: string
  updated_by: string
}

export interface Address {
  id?: string
  street1: string
  name: string
  street2?: string
  city: string
  state: string
  country: string
  formattedAddress: string
  zip: string
  latitude?: number
  longitude?: number
  is_default?: boolean
  label?: string // home, office, etc.
  phone?: string
  alternate_phone?: string
  landmark?: string
}
