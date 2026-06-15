import { erc20Abi, parseUnits, formatUnits } from 'viem'
import { USDC_DECIMALS } from './chain'

export const USDC_ABI = erc20Abi

export function usdcAmount(usd: number): bigint {
  return parseUnits(usd.toString(), USDC_DECIMALS)
}

export function usdcToNumber(value: bigint): number {
  return Number(formatUnits(value, USDC_DECIMALS))
}

export function isAddressEqual(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase()
}
