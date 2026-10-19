import { writeContract, waitForTransactionReceipt } from '@wagmi/core'
import { decodeEventLog, type Hex } from 'viem'
import { SchemaEncoder, type SchemaItem } from '@ethereum-attestation-service/eas-sdk'
import { config } from './wagmi'
import { EAS_CONTRACT_ADDRESS, EAS_ABI, ZERO_ADDRESS } from './eas'

export interface AttestClaimParams {
  schemaUid: Hex
  schemaString: string
  items: SchemaItem[]
  recipient?: `0x${string}`
  revocable?: boolean
  refUID?: Hex
}

export interface AttestResult {
  uid: Hex
  txHash: Hex
}

const ZERO_BYTES32 = '0x0000000000000000000000000000000000000000000000000000000000000000' as const

export async function attestClaim(params: AttestClaimParams): Promise<AttestResult> {
  const {
    schemaUid,
    schemaString,
    items,
    recipient = ZERO_ADDRESS,
    revocable = true,
    refUID = ZERO_BYTES32,
  } = params

  const encoder = new SchemaEncoder(schemaString)
  const encodedData = encoder.encodeData(items) as Hex

  try {
    const txHash = await writeContract(config, {
      address: EAS_CONTRACT_ADDRESS,
      abi: EAS_ABI,
      functionName: 'attest',
      args: [
        {
          schema: schemaUid,
          data: {
            recipient,
            expirationTime: 0n,
            revocable,
            refUID,
            data: encodedData,
            value: 0n,
          },
        },
      ],
    })

    const receipt = await waitForTransactionReceipt(config, { hash: txHash })

    let attestationUid: Hex | undefined
    for (const log of receipt.logs) {
      try {
        const decoded = decodeEventLog({
          abi: EAS_ABI,
          eventName: 'Attested',
          data: log.data,
          topics: log.topics,
        })
        attestationUid = decoded.args.uid as Hex
        break
      } catch {
        // Continue searching logs
      }
    }

    if (!attestationUid) {
      throw new Error('Attestation UID was not found in transaction receipt')
    }

    return {
      uid: attestationUid,
      txHash,
    }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err)
    if (
      errorMsg.includes('User rejected') ||
      errorMsg.includes('rejected the request') ||
      errorMsg.includes('ACTION_REJECTED')
    ) {
      throw new Error('Signature rejected by user')
    }
    throw new Error(errorMsg)
  }
}
