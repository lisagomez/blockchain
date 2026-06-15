import { http, createConfig } from 'wagmi'
import { base } from 'wagmi/chains'
import { injected, coinbaseWallet, walletConnect } from 'wagmi/connectors'

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
const alchemyKey = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY

const connectors = [
  injected({ shimDisconnect: true }),
  coinbaseWallet({ appName: 'Avatar 0 Tech' }),
  ...(projectId ? [walletConnect({ projectId, showQrModal: false })] : []),
]

export const wagmiConfig = createConfig({
  chains: [base],
  connectors,
  transports: {
    [base.id]: http(
      alchemyKey
        ? `https://base-mainnet.g.alchemy.com/v2/${alchemyKey}`
        : undefined
    ),
  },
  ssr: true,
})

export const hasWalletConnect = Boolean(projectId)
