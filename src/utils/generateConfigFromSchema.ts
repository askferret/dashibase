import { AttributeType, Page, Attribute, Trigger } from './config'
import type { SchemaInfo, SupabaseTable, SupabaseColumn } from './fetchSchema'

/**
 * Infers Dashibase AttributeType from a Postgres column type.
 * @param {string} dataType - The Postgres data type
 * @returns {AttributeType}
 */
function inferAttributeType(dataType: string): AttributeType {
  switch (dataType) {
    case 'text':
    case 'character varying':
    case 'varchar':
    case 'uuid':
      return AttributeType.Text
    case 'boolean':
      return AttributeType.Bool
    case 'date':
    case 'timestamp':
    case 'timestamp with time zone':
    case 'timestamp without time zone':
      return AttributeType.Date
    case 'json':
    case 'jsonb':
      return AttributeType.LongText
    case 'USER-DEFINED':
      return AttributeType.Enum // Could be enum or custom type
    // Add more mappings as needed
    default:
      return AttributeType.Text
  }
}

/**
 * Generates Dashibase Attribute objects from Supabase columns.
 * @param {SupabaseColumn[]} columns
 * @returns {Attribute[]}
 */
function generateAttributes(columns: SupabaseColumn[]): Attribute[] {
  return columns.map((col) => ({
    id: col.name,
    label: col.name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    required: !col.is_nullable,
    readonly: false, // Could infer from default or PK
    hidden: false, // Could infer from naming
    type: inferAttributeType(col.data_type),
    // enumOptions: [], // TODO: fetch enum options if needed
  }))
}

/**
 * Generates Dashibase Page objects from Supabase schema info.
 * Only sets user_col and enforce_user_col if user_id column exists.
 * @param {SchemaInfo} schema
 * @returns {Page[]}
 * @throws {Error} If schema is invalid
 *
 * @example
 * import { fetchSupabaseSchema } from './fetchSchema'
 * const schema = await fetchSupabaseSchema();
 * const pages = generateDashibaseConfigFromSchema(schema);
 * console.log(pages);
 */
export function generateDashibaseConfigFromSchema(schema: SchemaInfo): Page[] {
  if (!schema || !Array.isArray(schema.tables)) throw new Error('Invalid schema')
  return schema.tables.map((table) => {
    const attributes = generateAttributes(table.columns)
    // Check if user_id column exists
    const hasUserId = table.columns.some(col => col.name === 'user_id')
    const page: Page = {
      name: table.name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      page_id: table.name,
      table_id: table.name,
      mode: 'list',
      readonly: false,
      user_col: hasUserId ? 'user_id' : '',
      enforce_user_col: hasUserId,
      attributes,
      triggers: [] as Trigger[],
    }
    return page
  })
} 