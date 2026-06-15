import { base } from 'viem/chains'

export const CHAIN = base
export const CHAIN_ID = base.id

export const USDC_BASE = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as const
export const USDC_DECIMALS = 6

export const MIN_CONFIRMATIONS = 3

export const BUSINESS_WALLET = (process.env.NEXT_PUBLIC_BUSINESS_WALLET ?? '') as `0x${string}`
