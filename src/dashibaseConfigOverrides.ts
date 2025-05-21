/**
 * Dashibase config overrides for dynamic config generation.
 *
 * Keyed by table/page name. Allows overriding page name, attribute settings, and triggers.
 *
 * @example
 * import { dashibaseConfigOverrides } from './dashibaseConfigOverrides'
 * const overrides = dashibaseConfigOverrides['files']
 */
export interface AttributeOverride {
  label?: string
  type?: string
  enumOptions?: string[]
  required?: boolean
  readonly?: boolean
  hidden?: boolean
}

export interface PageOverride {
  name?: string
  attributes?: Record<string, AttributeOverride>
  triggers?: { label: string; code: string }[]
}

export const dashibaseConfigOverrides: Record<string, PageOverride> = {
  files: {
    name: 'Files Info',
    attributes: {
      file_type: { label: 'Type of File', type: 'ENUM', enumOptions: ['pdf', 'docx', 'txt'] },
      description: { hidden: true }
    },
    triggers: [
      { label: 'Custom Action', code: "alert('Custom!')" }
    ]
  }
  // Add more table/page overrides as needed
} 