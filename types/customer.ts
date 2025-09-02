import { Metadata } from './common'

export type CustomerType = 'retail' | 'wholesale' | 'corporate' | 'reseller'
export type PaymentTerms = 'due_on_receipt' | 'net_15' | 'net_30' | 'net_60'

export type AddressType = 'home' | 'work' | 'other'

export interface CustomerState {
  profile: Customer | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  token: string | null
  showLoginModal: boolean
  points: Points | null
}

export interface Address {
  id?: string
  type: AddressType
  name: string
  formatted_address: string
  street1: string
  street2?: string
  city: string
  state: string
  country: string
  postal_code: string
  latitude?: number
  longitude?: number
  is_default?: boolean
  metadata?: Metadata
}

export interface Preferences {
  language?: string
  currency?: string
  timezone?: string
  notification_email?: boolean
  notification_sms?: boolean
  notification_push?: boolean
  marketing_emails?: boolean
  marketing_sms?: boolean
  favorite_categories?: string[] | null
  preferred_stores?: string[] | null
}

export interface Customer {
  id: string
  firebase_uid: string
  email: string
  phone: string
  display_name: string
  first_name: string
  last_name: string
  profile_pic_url?: string
  date_of_birth?: string
  gender?: string
  is_active: boolean
  is_verified: boolean
  email_verified: boolean
  phone_verified: boolean
  kyc_status?: string
  referral_code: string
  referred_by?: string
  referred_by_code?: string
  addresses: Address[] | null
  default_address_id?: string
  preferences: Preferences
  last_login_at?: number
  metadata: Metadata
}

export interface Points {
  available_points: number
  earned_points: number
  spent_points: number
}
