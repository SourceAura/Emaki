import React, { createContext, useContext, useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { reconnect } from '@wagmi/core'
import { config } from '../lib/wagmi'

interface WagmiContextValue {
  config: typeof config
}

const WagmiContext = createContext<WagmiContextValue>({ config })

export function useWagmiConfig() {
  return useContext(WagmiContext).config
}

export function WagmiIslandProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  useEffect(() => {
    reconnect(config).catch(() => {
      // Reconnect may fail if wallet is locked or not yet authorized
    })
  }, [])

  return (
    <WagmiContext.Provider value={{ config }}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiContext.Provider>
  )
}
