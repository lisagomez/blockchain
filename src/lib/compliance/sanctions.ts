// OFAC sanctions screening — Chainalysis Free Sanctions API.
// https://public.chainalysis.com/api/v1/address/{address}
//
// Política:
// - Si no hay CHAINALYSIS_API_KEY, devolvemos `false` (no bloquear en dev).
// - Si la API falla en prod, devolvemos `true` (fail-closed por seguridad).
// - Llamar SIEMPRE antes de activar una licencia para `from_address`.

type SanctionsResponse = {
  identifications: Array<{
    category: string
    name: string
    description?: string
  }>
}

export async function isAddressSanctioned(address: string): Promise<boolean> {
  const apiKey = process.env.CHAINALYSIS_API_KEY
  if (!apiKey) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('CHAINALYSIS_API_KEY required in production for OFAC screening')
    }
    return false
  }

  try {
    const res = await fetch(
      `https://public.chainalysis.com/api/v1/address/${address}`,
      {
        headers: { 'X-API-Key': apiKey, accept: 'application/json' },
        signal: AbortSignal.timeout(5_000),
      }
    )

    if (!res.ok) {
      if (process.env.NODE_ENV === 'production') return true
      return false
    }

    const data = (await res.json()) as SanctionsResponse
    return data.identifications.length > 0
  } catch {
    if (process.env.NODE_ENV === 'production') return true
    return false
  }
}
