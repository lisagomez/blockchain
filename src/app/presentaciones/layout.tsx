import type { Metadata } from 'next'
// Tokens Titaniumorphism — scoped a esta ruta de presentación (no afecta el resto del app).
import '@/styles/titaniumorphism/index.css'

export const metadata: Metadata = {
  title: 'Avatar 0 Tech — Presentación',
  description: 'Deck Titaniumorphism: pasarela de pago híbrida USDC + Polar.',
}

export default function PresentacionesLayout({ children }: { children: React.ReactNode }) {
  return children
}
