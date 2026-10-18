import { createPublicClient, http, parseAbi } from 'viem'
import { baseSepolia } from 'viem/chains'
import { EAS } from '@ethereum-attestation-service/eas-sdk'

// Testnet only — Base Sepolia (chain ID 84532)
// Verified against official EAS documentation: https://docs.attest.org/docs/quick--start/contracts
export const EAS_CONTRACT_ADDRESS = '0x4200000000000000000000000000000000000021' as const
export const SCHEMA_REGISTRY_CONTRACT_ADDRESS = '0x4200000000000000000000000000000000000020' as const

export const EAS_SCAN_BASE_URL = 'https://base-sepolia.easscan.org' as const
export const EAS_GRAPHQL_ENDPOINT = 'https://base-sepolia.easscan.org/graphql' as const
export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000' as const

export const SCHEMA_REGISTRY_ABI = parseAbi([
  'function register(string calldata schema, address resolver, bool revocable) external returns (bytes32)',
  'function getSchema(bytes32 uid) external view returns ((bytes32 uid, address resolver, bool revocable, string schema))',
  'event Registered(bytes32 indexed uid, address indexed registerer)',
])

export const EAS_ABI = parseAbi([
  'struct AttestationRequestData { address recipient; uint64 expirationTime; bool revocable; bytes32 refUID; bytes data; uint256 value; }',
  'struct AttestationRequest { bytes32 schema; AttestationRequestData data; }',
  'function attest(AttestationRequest calldata request) external payable returns (bytes32)',
  'function getAttestation(bytes32 uid) external view returns ((bytes32 uid, bytes32 schema, uint64 time, uint64 expirationTime, uint64 revocationTime, bytes32 refUID, address recipient, address attester, bool revocable, bytes data))',
  'function isAttestationValid(bytes32 uid) external view returns (bool)',
  'event Attested(address indexed recipient, address indexed attester, bytes32 uid, bytes32 indexed schemaUID)',
])

export const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: http(),
})

export function getEASInstance() {
  return new EAS(EAS_CONTRACT_ADDRESS)
}

export function getAttestationUrl(uid: string): string {
  return `${EAS_SCAN_BASE_URL}/attestation/view/${uid}`
}

export function getSchemaUrl(uid: string): string {
  return `${EAS_SCAN_BASE_URL}/schema/view/${uid}`
}

export function getAddressUrl(address: string): string {
  return `${EAS_SCAN_BASE_URL}/address/profile/${address}`
}
