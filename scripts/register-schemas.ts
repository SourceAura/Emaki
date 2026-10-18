import { createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { baseSepolia } from 'viem/chains'
import {
  publicClient,
  SCHEMA_REGISTRY_CONTRACT_ADDRESS,
  SCHEMA_REGISTRY_ABI,
  ZERO_ADDRESS,
  getSchemaUrl,
} from '../src/lib/eas'
import { SCHEMAS, isSchemaRegistered } from '../src/lib/schemas'

async function main() {
  console.log('=== Emaki EAS Schema Manager ===')
  console.log(`Network: Base Sepolia (chain ID ${baseSepolia.id})`)
  console.log(`SchemaRegistry: ${SCHEMA_REGISTRY_CONTRACT_ADDRESS}\n`)

  const privateKey = process.env.PRIVATE_KEY as `0x${string}` | undefined

  for (const [key, schema] of Object.entries(SCHEMAS)) {
    console.log(`Checking ${key}...`)
    console.log(`  Schema String: "${schema.schemaString}"`)
    console.log(`  Calculated UID: ${schema.uid}`)

    const registered = await isSchemaRegistered(schema.uid)
    if (registered) {
      console.log(`  Status: ALREADY REGISTERED on Base Sepolia`)
      console.log(`  EASScan URL: ${getSchemaUrl(schema.uid)}\n`)
      continue
    }

    console.log(`  Status: NOT YET REGISTERED`)

    if (!privateKey) {
      console.log(`  -> To register via CLI, run with PRIVATE_KEY=0x... bun run scripts/register-schemas.ts`)
      console.log(`  -> Or connect your wallet at /admin/register-schemas in the browser.\n`)
      continue
    }

    try {
      const account = privateKeyToAccount(privateKey)
      const walletClient = createWalletClient({
        account,
        chain: baseSepolia,
        transport: http(),
      })

      console.log(`  Registering from account ${account.address}...`)
      const hash = await walletClient.writeContract({
        address: SCHEMA_REGISTRY_CONTRACT_ADDRESS,
        abi: SCHEMA_REGISTRY_ABI,
        functionName: 'register',
        args: [schema.schemaString, ZERO_ADDRESS, schema.revocable],
      })

      console.log(`  Transaction sent: https://sepolia.basescan.org/tx/${hash}`)
      console.log(`  Waiting for receipt...`)
      const receipt = await publicClient.waitForTransactionReceipt({ hash })
      console.log(`  Confirmed in block ${receipt.blockNumber}!`)
      console.log(`  EASScan URL: ${getSchemaUrl(schema.uid)}\n`)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error(`  Registration error: ${msg}\n`)
    }
  }
}

void main()
