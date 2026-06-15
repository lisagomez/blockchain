import type { NextConfig } from 'next'

// Security headers — alineados con buenas prácticas web3:
// - CSP permite WalletConnect, Alchemy y Coinbase Wallet (RainbowKit deps).
// - HSTS, X-Frame-Options, etc. para defense in depth.
//
// 'unsafe-inline' / 'unsafe-eval' en script-src se mantienen porque wagmi/RainbowKit
// ejecutan código dinámico. En prod endurecer con nonces si el riesgo lo amerita.

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https: wss: *.walletconnect.com *.walletconnect.org *.alchemy.com *.coinbase.com *.polar.sh",
  "frame-src 'self' *.walletconnect.com *.walletconnect.org *.coinbase.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' *.polar.sh",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  experimental: {
    mcpServer: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
