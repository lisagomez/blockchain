// Avatar 0 Tech — DB types matching supabase/migrations/20260503000001_init_core_tables.sql
// Regenerar con: npx supabase gen types typescript (cuando MCP esté autorizado)

export type LicenseStatus = 'pending' | 'active' | 'expired' | 'cancelled'
export type BillingCycle = 'monthly' | 'annual'
export type PaymentMethod = 'usdc' | 'polar'
export type TransactionStatus = 'pending' | 'confirmed' | 'failed'
export type AccountType = 'eoa' | 'smart_account'

export interface Profile {
  id: string
  email: string
  account_address: string | null
  account_type: AccountType
  created_at: string
  updated_at: string
}

export interface Plan {
  id: string
  slug: 'starter' | 'pro' | 'scale'
  name: string
  price_usd_monthly: number
  price_usd_annual: number
  polar_product_id_monthly: string | null
  polar_product_id_annual: string | null
  features: string[]
  sort_order: number
  active: boolean
  created_at: string
}

export interface License {
  id: string
  user_id: string
  plan_id: string
  status: LicenseStatus
  billing_cycle: BillingCycle
  payment_method: PaymentMethod
  expires_at: string | null
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: string
  license_id: string
  amount_usd: number
  method: PaymentMethod
  status: TransactionStatus
  tx_hash: string | null
  chain: string | null
  from_address: string | null
  polar_payment_id: string | null
  uif_reportable: boolean
  created_at: string
  confirmed_at: string | null
}
