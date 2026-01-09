// Database types based on Supabase schema

export type UserRole = 'customer' | 'staff' | 'admin'
export type AssetType = 'gold' | 'silver'
export type PaymentFrequency = 'daily' | 'weekly' | 'monthly'
export type PaymentMethod = 'cash' | 'upi' | 'bank_transfer' | 'other'
export type SchemeStatus = 'active' | 'paused' | 'completed' | 'mature' | 'cancelled'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'reversed'
export type WithdrawalStatus = 'pending' | 'approved' | 'processed' | 'rejected' | 'cancelled'
export type WithdrawalType = 'partial' | 'full'

export interface Profile {
  id: string
  user_id: string
  role: UserRole
  phone: string
  name: string
  email?: string
  active: boolean
  created_at: string
  updated_at: string
}

export interface Customer {
  id: string
  profile_id: string
  address?: string
  city?: string
  state?: string
  pincode?: string
  date_of_birth?: string
  pan_number?: string
  aadhaar_number?: string
  nominee_name?: string
  nominee_relation?: string
  nominee_phone?: string
  created_at: string
  updated_at: string
}

export interface StaffMetadata {
  id: string
  profile_id: string
  staff_code: string
  staff_type: 'collection' | 'office'
  daily_target_amount: number
  daily_target_customers: number
  is_active: boolean
  join_date: string
  created_at: string
  updated_at: string
}

export interface Scheme {
  id: string
  scheme_code: string
  name: string
  asset_type: AssetType
  min_daily_amount: number
  max_daily_amount: number
  installment_amount: number
  frequency: PaymentFrequency
  duration_months: number
  entry_fee: number
  expected_grams: number
  metal_accumulation_text: string
  description?: string
  features?: string[]
  how_it_works?: string[]
  active: boolean
  created_at: string
  updated_at: string
}

export interface UserScheme {
  id: string
  customer_id: string
  scheme_id: string
  enrollment_date: string
  status: SchemeStatus
  payment_frequency: PaymentFrequency
  min_amount: number
  max_amount: number
  total_amount_paid: number
  payments_made: number
  payments_missed: number
  accumulated_grams: number
  maturity_date?: string
  completed_date?: string
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  user_scheme_id: string
  customer_id: string
  staff_id?: string
  amount: number
  gst_amount: number
  net_amount: number
  payment_method: PaymentMethod
  payment_date: string
  payment_time?: string
  status: PaymentStatus
  metal_rate_per_gram: number
  metal_grams_added: number
  is_reversal: boolean
  reverses_payment_id?: string
  reversal_reason?: string
  receipt_number?: string
  notes?: string
  created_at: string
  device_id: string
  client_timestamp: string
  server_timestamp: string
}

export interface Withdrawal {
  id: string
  user_scheme_id: string
  customer_id: string
  withdrawal_type: WithdrawalType
  requested_amount?: number
  requested_grams: number
  status: WithdrawalStatus
  approved_by?: string
  approved_at?: string
  processed_at?: string
  rejection_reason?: string
  final_amount?: number
  final_grams?: number
  request_notes?: string
  created_at: string
  updated_at: string
}

export interface MarketRate {
  id: string
  rate_date: string
  asset_type: AssetType
  price_per_gram: number
  change_amount: number
  change_percent: number
  created_by?: string
  created_at: string
}

export interface StaffAssignment {
  id: string
  staff_id: string
  customer_id: string
  is_active: boolean
  assigned_date: string
  unassigned_date?: string
  created_at: string
  updated_at: string
}

export interface Route {
  id: string
  name: string
  description?: string
  area_coverage?: string
  active: boolean
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  name: string
  phone: string
  email?: string
  message?: string
  source?: string
  created_at: string
}

