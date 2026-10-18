import { useState, useEffect, useSyncExternalStore } from 'react'
import {
  getConnection,
  watchConnection,
  writeContract,
  waitForTransactionReceipt,
} from '@wagmi/core'
import { config } from '../lib/wagmi'
import {
  SCHEMA_REGISTRY_CONTRACT_ADDRESS,
  SCHEMA_REGISTRY_ABI,
  ZERO_ADDRESS,
  getSchemaUrl,
} from '../lib/eas'
import { SCHEMAS, isSchemaRegistered, type SchemaDefinition } from '../lib/schemas'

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

export function RegisterSchemas() {
  const mounted = useIsMounted()
  const connection = useConnectionState()
  const [statuses, setStatuses] = useState<Record<string, boolean>>({})
  const [checking, setChecking] = useState<boolean>(true)
  const [pendingKey, setPendingKey] = useState<string | null>(null)
  const [txResults, setTxResults] = useState<Record<string, { hash: string; error?: string }>>({})

  const refreshStatuses = async () => {
    setChecking(true)
    const newStatuses: Record<string, boolean> = {}
    for (const [key, schema] of Object.entries(SCHEMAS)) {
      newStatuses[key] = await isSchemaRegistered(schema.uid)
    }
    setStatuses(newStatuses)
    setChecking(false)
  }

  useEffect(() => {
    if (mounted) {
      void refreshStatuses()
    }
  }, [mounted])

  const handleRegister = async (key: string, schema: SchemaDefinition) => {
    setPendingKey(key)
    setTxResults((prev) => ({ ...prev, [key]: { hash: '' } }))

    try {
      const hash = await writeContract(config, {
        address: SCHEMA_REGISTRY_CONTRACT_ADDRESS,
        abi: SCHEMA_REGISTRY_ABI,
        functionName: 'register',
        args: [schema.schemaString, ZERO_ADDRESS, schema.revocable],
      })

      setTxResults((prev) => ({ ...prev, [key]: { hash } }))

      await waitForTransactionReceipt(config, { hash })
      await refreshStatuses()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Registration failed'
      const cleanError = errorMessage.includes('User rejected')
        ? 'Signature rejected by user'
        : errorMessage
      setTxResults((prev) => ({ ...prev, [key]: { hash: '', error: cleanError } }))
    } finally {
      setPendingKey(null)
    }
  }

  if (!mounted) {
    return (
      <div className="chamfer-box" style={{ padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="mono-label" style={{ color: 'var(--text-muted)' }}>Initializing schema manager...</p>
      </div>
    )
  }

  const { isConnected } = connection

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', color: 'var(--text-main)' }}>
            EAS Schemas on Base Sepolia
          </h2>
          <p className="mono-label" style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            SchemaRegistry: {SCHEMA_REGISTRY_CONTRACT_ADDRESS}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshStatuses()}
          disabled={checking}
          className="chamfer-tag mono-label"
          style={{
            padding: '0.4rem 0.8rem',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: 'var(--text-main)',
            cursor: checking ? 'not-allowed' : 'pointer',
          }}
        >
          {checking ? 'Checking...' : 'Refresh On-Chain'}
        </button>
      </div>

      {!isConnected && (
        <div className="chamfer-box" style={{
          padding: '1.25rem',
          background: 'var(--surface-raised)',
          border: '1px solid rgba(212, 163, 115, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <span className="mono-label" style={{ color: 'var(--accent)' }}>WALLET GATED</span>
            <p className="mono-label" style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Connect your wallet on Base Sepolia testnet to register schemas.
            </p>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {Object.entries(SCHEMAS).map(([key, schema]) => {
          const isRegistered = statuses[key]
          const isPending = pendingKey === key
          const txInfo = txResults[key]

          return (
            <div
              key={key}
              className="chamfer-box"
              style={{
                padding: '1.5rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      {schema.name}
                    </span>
                    <span
                      className="chamfer-tag mono-label"
                      style={{
                        padding: '0.15rem 0.5rem',
                        background: isRegistered ? 'rgba(52, 211, 153, 0.1)' : 'rgba(212, 163, 115, 0.1)',
                        border: `1px solid ${isRegistered ? 'rgba(52, 211, 153, 0.4)' : 'rgba(212, 163, 115, 0.4)'}`,
                        color: isRegistered ? '#34d399' : 'var(--accent)',
                        fontSize: '10px',
                      }}
                    >
                      {checking ? 'CHECKING...' : isRegistered ? 'REGISTERED ON-CHAIN' : 'NOT YET REGISTERED'}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {schema.description}
                  </p>
                </div>

                {isConnected && !isRegistered && (
                  <button
                    type="button"
                    disabled={isPending || checking}
                    onClick={() => void handleRegister(key, schema)}
                    className="chamfer-tag mono-label"
                    style={{
                      padding: '0.5rem 1rem',
                      background: 'var(--surface-raised)',
                      border: '1px solid rgba(212, 163, 115, 0.5)',
                      color: 'var(--accent)',
                      cursor: isPending || checking ? 'not-allowed' : 'pointer',
                      opacity: isPending ? 0.6 : 1,
                    }}
                  >
                    {isPending ? 'Signing & Registering...' : 'Register Schema'}
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ color: 'var(--text-muted)' }}>SCHEMA:</span>
                  <code style={{ color: 'var(--text-main)', background: 'var(--surface-raised)', padding: '0.1rem 0.35rem' }}>
                    {schema.schemaString}
                  </code>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-muted)' }}>UID:</span>
                  <code style={{ color: 'var(--accent)', background: 'var(--surface-raised)', padding: '0.1rem 0.35rem' }}>
                    {schema.uid}
                  </code>
                  {isRegistered && (
                    <a
                      href={getSchemaUrl(schema.uid)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-label"
                      style={{ color: 'var(--teal)', textDecoration: 'underline', marginLeft: '0.5rem' }}
                    >
                      View on EASScan ↗
                    </a>
                  )}
                </div>

                {txInfo?.hash && (
                  <div style={{ marginTop: '0.5rem', color: '#34d399' }}>
                    <span>TX Hash: </span>
                    <a
                      href={`https://sepolia.basescan.org/tx/${txInfo.hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'underline', color: '#34d399' }}
                    >
                      {txInfo.hash} ↗
                    </a>
                  </div>
                )}

                {txInfo?.error && (
                  <div style={{ marginTop: '0.5rem', color: '#f87171' }}>
                    Error: {txInfo.error}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RegisterSchemas
