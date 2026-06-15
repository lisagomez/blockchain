'use client'

import { useMemo, useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { erc20Abi } from 'viem'
import { USDC_BASE, BUSINESS_WALLET, CHAIN_ID } from '../lib/chain'
import { usdcAmount } from '../lib/usdc'

type Props = {
  amountUsd: number
  planSlug: string
  cycle: string
}

export function UsdcCheckout({ amountUsd, planSlug, cycle }: Props) {
  const { isConnected, chainId } = useAccount()
  const [error, setError] = useState<string | null>(null)

  const wrongChain = isConnected && chainId !== CHAIN_ID
  const businessWalletConfigured = useMemo(
    () =>
      BUSINESS_WALLET.length === 42 &&
      BUSINESS_WALLET !== '0x0000000000000000000000000000000000000000',
    []
  )

  const { writeContract, data: txHash, isPending: isSigning } = useWriteContract()
  const { isLoading: isMining, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
    confirmations: 3,
  })

  function pay() {
    setError(null)
    if (!businessWalletConfigured) {
      setError('Business wallet no configurada (NEXT_PUBLIC_BUSINESS_WALLET).')
      return
    }
    writeContract(
      {
        address: USDC_BASE,
        abi: erc20Abi,
        functionName: 'transfer',
        args: [BUSINESS_WALLET, usdcAmount(amountUsd)],
        chainId: CHAIN_ID,
      },
      {
        onError: (e) => setError(e.message),
      }
    )
  }

  // TODO Fase 5: cuando isSuccess, POST a /api/checkout/verify-tx con txHash + license_id
  const _placeholder = { planSlug, cycle, isSuccess }

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-border bg-bg-elevated p-6">
        <p className="text-sm text-text-muted">
          Conecta tu wallet para pagar ${amountUsd} USDC en Base.
        </p>
        <div className="mt-4">
          <ConnectButton />
        </div>
      </div>
    )
  }

  if (wrongChain) {
    return (
      <div className="rounded-xl border border-warning-500 bg-warning-500/5 p-6">
        <p className="text-sm text-warning-500">
          Cambia la red a <strong>Base</strong> para continuar.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-bg-elevated p-6">
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="text-text-muted">Wallet conectada</span>
        <ConnectButton showBalance={false} />
      </div>

      <button
        type="button"
        onClick={pay}
        disabled={isSigning || isMining}
        className="w-full rounded-xl bg-crypto-500 px-6 py-4 font-semibold text-bg transition-colors hover:bg-crypto-600 disabled:cursor-not-allowed disabled:bg-crypto-700"
      >
        {isSigning && 'Firma en tu wallet…'}
        {isMining && 'Esperando confirmaciones (Base ~12s)…'}
        {!isSigning && !isMining && `Pagar $${amountUsd} USDC`}
      </button>

      {txHash && (
        <p className="mt-3 break-all text-xs text-text-dim">
          tx: <span className="text-text-muted">{txHash}</span>
        </p>
      )}

      {error && (
        <p className="mt-3 text-sm text-danger-500">{error}</p>
      )}

      <p className="mt-4 text-xs text-text-dim">
        Pagas directo a la wallet del negocio. Modelo no-custodial — nadie más
        toca tus fondos.
      </p>
    </div>
  )
}
