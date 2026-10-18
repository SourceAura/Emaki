import { useState, useSyncExternalStore } from 'react'
import {
  getConnection,
  watchConnection,
  connect,
  disconnect,
  getConnectors,
  type Connector,
} from '@wagmi/core'
import { config } from '../lib/wagmi'

const emptySubscribe = () => () => {}

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

function useConnectionState() {
  return useSyncExternalStore(
    (callback) => watchConnection(config, { onChange: () => callback() }),
    () => getConnection(config),
    () => getConnection(config)
  )
}

export function ConnectButton() {
  const mounted = useIsMounted()
  const connection = useConnectionState()
  const [isPending, setIsPending] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)

  if (!mounted) {
    return (
      <div
        className="chamfer-tag mono-label"
        style={{
          padding: '0.35rem 0.75rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
        }}
      >
        Wallet Offline
      </div>
    )
  }

  const { address, isConnected, chain } = connection

  if (isConnected && address) {
    const truncated = `${address.slice(0, 6)}...${address.slice(-4)}`
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span
          className="chamfer-tag mono-label"
          style={{
            padding: '0.25rem 0.6rem',
            background: 'var(--surface-raised)',
            border: '1px solid rgba(212, 163, 115, 0.4)',
            color: 'var(--accent)',
          }}
        >
          {chain?.name ?? 'Base Sepolia'}
        </span>
        <button
          type="button"
          onClick={async () => {
            await disconnect(config)
          }}
          title="Click to disconnect"
          className="chamfer-tag mono-label"
          style={{
            padding: '0.35rem 0.75rem',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: 'var(--text-main)',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          <span style={{ color: '#34d399', fontSize: '10px' }}>●</span>
          {truncated}
        </button>
      </div>
    )
  }

  const connectors = getConnectors(config)
  const primaryConnector = connectors[0]

  const handleConnect = async (connector: Connector) => {
    setIsPending(true)
    setShowDropdown(false)
    try {
      await connect(config, { connector })
    } catch (err) {
      console.error('Connection failed:', err)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          if (connectors.length === 1 && primaryConnector) {
            void handleConnect(primaryConnector)
          } else {
            setShowDropdown((prev) => !prev)
          }
        }}
        className="chamfer-tag mono-label"
        style={{
          padding: '0.45rem 1rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-main)',
          cursor: isPending ? 'not-allowed' : 'pointer',
          opacity: isPending ? 0.6 : 1,
          transition: 'border-color 0.15s ease',
        }}
      >
        {isPending ? 'Connecting...' : 'Connect Wallet'}
      </button>

      {showDropdown && connectors.length > 0 && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            marginTop: '0.5rem',
            width: '12rem',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            zIndex: 50,
            padding: '0.25rem 0',
          }}
        >
          <div
            className="mono-label"
            style={{
              padding: '0.25rem 0.75rem',
              color: 'var(--text-muted)',
              borderBottom: '1px solid var(--border)',
              fontSize: '10px',
            }}
          >
            Select Connector
          </div>
          {connectors.map((c) => (
            <button
              key={c.uid}
              type="button"
              onClick={() => void handleConnect(c)}
              className="mono-label"
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.5rem 0.75rem',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-main)',
                cursor: 'pointer',
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ConnectButton
