import { Polar } from '@polar-sh/sdk'

let _client: Polar | null = null

export function getPolarClient(): Polar {
  if (_client) return _client

  const accessToken = process.env.POLAR_ACCESS_TOKEN
  if (!accessToken) {
    throw new Error('Missing POLAR_ACCESS_TOKEN')
  }

  _client = new Polar({
    accessToken,
    server: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox',
  })
  return _client
}
