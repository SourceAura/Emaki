import { EAS_GRAPHQL_ENDPOINT } from './eas'
import { SchemaEncoder } from '@ethereum-attestation-service/eas-sdk'
import { SCHEMAS } from './schemas'

export interface AttestationRecord {
  uid: string
  attester: string
  recipient: string
  time: number
  data: string
  decoded?: Record<string, unknown>
}

export interface DecodedProject {
  repo: string
  url: string
  role: string
  stack: string
  date: number
}

export interface DecodedSkill {
  skill: string
  evidenceUrl: string
  level: string
}

const GET_ATTESTATIONS_QUERY = `
  query GetAttestationsBySchema($schemaId: String!) {
    attestations(
      where: {
        schemaId: { equals: $schemaId }
        revoked: { equals: false }
      }
      orderBy: [{ time: desc }]
      take: 100
    ) {
      id
      attester
      recipient
      time
      data
      decodedDataJson
    }
  }
`

interface GraphQLAttestationItem {
  id: string
  attester: string
  recipient: string
  time: number
  data: string
  decodedDataJson: string
}

interface GraphQLResponse {
  data?: {
    attestations?: GraphQLAttestationItem[]
  }
  errors?: Array<{ message: string }>
}

export async function getAttestations(schemaUid: string): Promise<AttestationRecord[]> {
  try {
    const res = await fetch(EAS_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: GET_ATTESTATIONS_QUERY,
        variables: { schemaId: schemaUid },
      }),
    })

    if (!res.ok) {
      throw new Error(`EAS GraphQL query failed: ${res.statusText}`)
    }

    const json = (await res.json()) as GraphQLResponse
    if (json.errors && json.errors.length > 0) {
      throw new Error(json.errors[0]?.message ?? 'GraphQL error')
    }

    const items = json.data?.attestations ?? []

    // Find schema string for decoding fallback if decodedDataJson is missing
    const schemaDef = Object.values(SCHEMAS).find(
      (s) => s.uid.toLowerCase() === schemaUid.toLowerCase()
    )

    return items.map((item) => {
      let decoded: Record<string, unknown> = {}
      if (item.decodedDataJson) {
        try {
          const parsed = JSON.parse(item.decodedDataJson)
          if (Array.isArray(parsed)) {
            for (const entry of parsed) {
              if (entry.name && entry.value !== undefined) {
                decoded[entry.name] = entry.value?.value ?? entry.value
              }
            }
          }
        } catch {
          // fallback to manual decode
        }
      }

      if (Object.keys(decoded).length === 0 && schemaDef) {
        try {
          const encoder = new SchemaEncoder(schemaDef.schemaString)
          const decodedData = encoder.decodeData(item.data)
          for (const d of decodedData) {
            decoded[d.name] = d.value.value
          }
        } catch {
          // ignore decode errors
        }
      }

      return {
        uid: item.id,
        attester: item.attester,
        recipient: item.recipient,
        time: item.time,
        data: item.data,
        decoded,
      }
    })
  } catch (err: unknown) {
    console.error('Failed to fetch attestations from EAS indexer:', err)
    return []
  }
}
