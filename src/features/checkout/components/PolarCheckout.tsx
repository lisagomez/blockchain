'use client'

import { useState } from 'react'

type Props = {
  amountUsd: number
  planSlug: string
  cycle: string
}

export function PolarCheckout({ amountUsd, planSlug, cycle }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function startCheckout() {
    setLoading(true)
    setError(null)
    try {
      // TODO Fase 4: POST /api/checkout/create con method=polar → recibir polar_checkout_url
      // y redirigir.
      throw new Error('Polar checkout aún no implementado (Fase 4 — pendiente de credenciales).')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
    void planSlug
    void cycle
  }

  return (
    <div className="rounded-xl border border-border bg-bg-elevated p-6">
      <p className="text-sm text-text-muted">
        Pago con tarjeta, PayPal, Apple Pay o Link via Polar (Merchant of Record).
      </p>

      <button
        type="button"
        onClick={startCheckout}
        disabled={loading}
        className="mt-4 w-full rounded-xl bg-polar-500 px-6 py-4 font-semibold text-text transition-colors hover:bg-polar-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Redirigiendo…' : `Pagar $${amountUsd} con Polar`}
      </button>

      {error && (
        <p className="mt-3 text-sm text-danger-500">{error}</p>
      )}

      <p className="mt-4 text-xs text-text-dim">
        Polar maneja IVA y compliance fiscal. Tu factura se emite automáticamente.
      </p>
    </div>
  )
}
