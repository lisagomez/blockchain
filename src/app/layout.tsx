import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Avatar 0 Tech — Pasarela USDC + Polar',
  description: 'Stack web3 con agentes IA automatizados. Pago USDC on-chain o Polar.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
