'use client'

import { useState, type ReactNode } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit'
import { wagmiConfig } from '@/lib/wagmi/config'

/**
 * Providers de wallet (wagmi + react-query + RainbowKit).
 *
 * Se montan SOLO en el flujo de checkout (ruta dinámica), no en el root layout.
 * Tenerlos en el root rompía el prerender estático (`/_not-found`, `/pricing`…)
 * con `Cannot read properties of null (reading 'useState')` — RainbowKit/wagmi
 * no son SSG-safe bajo React 19. Scoparlos al checkout elimina el fallo de build.
 */
export function WalletProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 30_000, refetchOnWindowFocus: false },
        },
      })
  )

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: '#00e5a0',
            accentColorForeground: '#0a0e14',
            borderRadius: 'medium',
          })}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
