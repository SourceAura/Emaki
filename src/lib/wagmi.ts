import { createConfig, http, injected } from '@wagmi/core'
import { baseSepolia } from '@wagmi/core/chains'
import { walletConnect } from '@wagmi/connectors'

// Testnet only — never mainnet.
const projectId = typeof import.meta !== 'undefined' && import.meta.env
  ? import.meta.env.PUBLIC_WALLETCONNECT_PROJECT_ID
  : undefined

export const config = createConfig({
  chains: [baseSepolia],
  connectors: [
    injected(),
    ...(projectId ? [walletConnect({ projectId })] : []),
  ],
  transports: {
    [baseSepolia.id]: http(),
  },
})

declare module '@wagmi/core' {
  interface Register {
    config: typeof config
  }
}
