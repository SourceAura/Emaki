import { createWalletClient, http, decodeEventLog, type Hex } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { baseSepolia } from 'viem/chains'
import { SchemaEncoder } from '@ethereum-attestation-service/eas-sdk'
import {
  publicClient,
  EAS_CONTRACT_ADDRESS,
  EAS_ABI,
  ZERO_ADDRESS,
  getAttestationUrl,
} from '../src/lib/eas'
import {
  PROJECT_SHIPPED_SCHEMA,
  PROJECT_SHIPPED_SCHEMA_STRING,
  SKILL_CLAIM_SCHEMA,
  SKILL_CLAIM_SCHEMA_STRING,
} from '../src/lib/schemas'
import { SEED_PROJECTS, SEED_SKILLS } from '../src/lib/seed'

const ZERO_BYTES32 = '0x0000000000000000000000000000000000000000000000000000000000000000' as const

async function main() {
  console.log('=== Emaki Seed Claims Attester ===')
  console.log(`Network: Base Sepolia (chain ID ${baseSepolia.id})`)
  console.log(`EAS Contract: ${EAS_CONTRACT_ADDRESS}\n`)

  const privateKey = process.env.PRIVATE_KEY as `0x${string}` | undefined
  if (!privateKey) {
    console.log('No PRIVATE_KEY provided in environment.')
    console.log('To attest seed claims:')
    console.log('1. Visit /attest in the browser and use the pre-filled presets.')
    console.log('2. Or run: PRIVATE_KEY=0x... bun run scripts/attest-seeds.ts\n')
    return
  }

  const account = privateKeyToAccount(privateKey)
  const walletClient = createWalletClient({
    account,
    chain: baseSepolia,
    transport: http(),
  })

  console.log(`Signing from author account: ${account.address}\n`)

  const projectEncoder = new SchemaEncoder(PROJECT_SHIPPED_SCHEMA_STRING)
  for (const project of SEED_PROJECTS) {
    console.log(`Attesting Project: ${project.repo}...`)
    try {
      const encoded = projectEncoder.encodeData([
        { name: 'repo', value: project.repo, type: 'string' },
        { name: 'url', value: project.url, type: 'string' },
        { name: 'role', value: project.role, type: 'string' },
        { name: 'stack', value: project.stack, type: 'string' },
        { name: 'date', value: BigInt(project.date), type: 'uint64' },
      ]) as Hex

      const txHash = await walletClient.writeContract({
        address: EAS_CONTRACT_ADDRESS,
        abi: EAS_ABI,
        functionName: 'attest',
        args: [
          {
            schema: PROJECT_SHIPPED_SCHEMA,
            data: {
              recipient: ZERO_ADDRESS,
              expirationTime: 0n,
              revocable: true,
              refUID: ZERO_BYTES32,
              data: encoded,
              value: 0n,
            },
          },
        ],
      })

      console.log(`  Tx: https://sepolia.basescan.org/tx/${txHash}`)
      const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash })

      let uid: string | undefined
      for (const log of receipt.logs) {
        try {
          const decoded = decodeEventLog({
            abi: EAS_ABI,
            eventName: 'Attested',
            data: log.data,
            topics: log.topics,
          })
          uid = decoded.args.uid
          break
        } catch {}
      }

      console.log(`  Attestation UID: ${uid}`)
      if (uid) console.log(`  Verify URL: ${getAttestationUrl(uid)}\n`)
    } catch (err: unknown) {
      console.error(`  Error:`, err instanceof Error ? err.message : err)
    }
  }

  const skillEncoder = new SchemaEncoder(SKILL_CLAIM_SCHEMA_STRING)
  for (const skill of SEED_SKILLS) {
    console.log(`Attesting Skill: ${skill.skill}...`)
    try {
      const encoded = skillEncoder.encodeData([
        { name: 'skill', value: skill.skill, type: 'string' },
        { name: 'evidenceUrl', value: skill.evidenceUrl, type: 'string' },
        { name: 'level', value: skill.level, type: 'string' },
      ]) as Hex

      const txHash = await walletClient.writeContract({
        address: EAS_CONTRACT_ADDRESS,
        abi: EAS_ABI,
        functionName: 'attest',
        args: [
          {
            schema: SKILL_CLAIM_SCHEMA,
            data: {
              recipient: ZERO_ADDRESS,
              expirationTime: 0n,
              revocable: true,
              refUID: ZERO_BYTES32,
              data: encoded,
              value: 0n,
            },
          },
        ],
      })

      console.log(`  Tx: https://sepolia.basescan.org/tx/${txHash}`)
      const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash })

      let uid: string | undefined
      for (const log of receipt.logs) {
        try {
          const decoded = decodeEventLog({
            abi: EAS_ABI,
            eventName: 'Attested',
            data: log.data,
            topics: log.topics,
          })
          uid = decoded.args.uid
          break
        } catch {}
      }

      console.log(`  Attestation UID: ${uid}`)
      if (uid) console.log(`  Verify URL: ${getAttestationUrl(uid)}\n`)
    } catch (err: unknown) {
      console.error(`  Error:`, err instanceof Error ? err.message : err)
    }
  }
}

void main()
