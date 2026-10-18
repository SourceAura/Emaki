import { publicClient, SCHEMA_REGISTRY_CONTRACT_ADDRESS, SCHEMA_REGISTRY_ABI, ZERO_ADDRESS } from './eas'
import type { Hex } from 'viem'

export interface SchemaDefinition {
  name: string
  schemaString: string
  uid: Hex
  revocable: boolean
  description: string
}

export const PROJECT_SHIPPED_SCHEMA_STRING = 'string repo,string url,string role,string stack,uint64 date' as const
export const SKILL_CLAIM_SCHEMA_STRING = 'string skill,string evidenceUrl,string level' as const
export const BOUNTY_REPORT_SCHEMA_STRING = 'string finding,string severity,string status' as const
export const EMPLOYMENT_CLAIM_SCHEMA_STRING = 'string org,string role,uint64 from,uint64 to' as const

export const PROJECT_SHIPPED_SCHEMA: Hex = '0xaac7e91ea3dd85e929b58d0d86ef810e32a0292d95e57826f4c5da960203301d'
export const SKILL_CLAIM_SCHEMA: Hex = '0x3b81176c77450d0ee7a5b10fdaa255cf66e1a88a75d9668bcfc144dfb3b0c3d6'
export const BOUNTY_REPORT_SCHEMA: Hex = '0x457c6629f1094b2204fb6d75f3927b1cfd24974fb683505f662e7e717d1d5e15'
export const EMPLOYMENT_CLAIM_SCHEMA: Hex = '0x54ffbb785b674fb67c888a4993fcd68654c77a8d58f649b4017032a5d9c02907'

export const SCHEMAS: Record<string, SchemaDefinition> = {
  ProjectShipped: {
    name: 'ProjectShipped',
    schemaString: PROJECT_SHIPPED_SCHEMA_STRING,
    uid: PROJECT_SHIPPED_SCHEMA,
    revocable: true,
    description: 'Projects shipped by 0xSrcAura: repository, live URL, role, technology stack, completion date.',
  },
  SkillClaim: {
    name: 'SkillClaim',
    schemaString: SKILL_CLAIM_SCHEMA_STRING,
    uid: SKILL_CLAIM_SCHEMA,
    revocable: true,
    description: 'Technical stack claims with cryptographic proof and evidence URL.',
  },
  BountyReport: {
    name: 'BountyReport',
    schemaString: BOUNTY_REPORT_SCHEMA_STRING,
    uid: BOUNTY_REPORT_SCHEMA,
    revocable: true,
    description: 'Security lane reports: findings, severity classification, resolution status.',
  },
  EmploymentClaim: {
    name: 'EmploymentClaim',
    schemaString: EMPLOYMENT_CLAIM_SCHEMA_STRING,
    uid: EMPLOYMENT_CLAIM_SCHEMA,
    revocable: true,
    description: 'Formal organization and role claims with temporal tenure range.',
  },
}

export async function isSchemaRegistered(uid: Hex): Promise<boolean> {
  try {
    const record = await publicClient.readContract({
      address: SCHEMA_REGISTRY_CONTRACT_ADDRESS,
      abi: SCHEMA_REGISTRY_ABI,
      functionName: 'getSchema',
      args: [uid],
    })

    return record.uid !== ZERO_ADDRESS && record.schema !== ''
  } catch {
    return false
  }
}
