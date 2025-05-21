import { supabase } from './supabase'
import { dashibaseTables } from '../dashibaseTables'
import type { SupabaseClient } from '@supabase/supabase-js'

/**
 * Type describing a column in a Supabase table.
 */
export interface SupabaseColumn {
  table: string
  name: string
  data_type: string
  is_nullable: boolean
  is_primary_key: boolean
  is_unique: boolean
  default_value: string | null
}

/**
 * Type describing a Supabase table and its columns.
 */
export interface SupabaseTable {
  name: string
  columns: SupabaseColumn[]
}

/**
 * Type describing a Supabase storage bucket.
 */
export interface SupabaseBucket {
  id: string
  name: string
  public: boolean
  created_at: string
}

/**
 * Type describing the full Supabase schema info.
 */
export interface SchemaInfo {
  tables: SupabaseTable[]
  buckets: SupabaseBucket[]
}

/**
 * Fetches all tables, columns, and storage buckets from the connected Supabase project.
 * Uses a static list of tables (dashibaseTables).
 *
 * @returns {Promise<SchemaInfo>} Schema info including tables, columns, and buckets.
 * @throws {Error} If fetching schema fails.
 *
 * @example
 * const schema = await fetchSupabaseSchema();
 * console.log(schema.tables, schema.buckets);
 */
export async function fetchSupabaseSchema(): Promise<SchemaInfo> {
  try {
    // For each table, fetch a single row to infer columns and types
    const tablesWithColumns: SupabaseTable[] = []
    for (const table of dashibaseTables) {
      const { data, error } = await supabase.from(table).select('*').limit(1)
      if (error) {
        // If table is empty, try to fetch columns from insert/update API
        if (error.code === 'PGRST116') {
          // Table exists but is empty, so fetch columns from insert/update API
          // We'll use an empty array for columns
          tablesWithColumns.push({ name: table, columns: [] })
          continue
        } else {
          throw new Error(`Failed to fetch columns for table ${table}: ${error.message}`)
        }
      }
      // If table has at least one row, infer columns from the row
      const row = data && data[0] ? data[0] : {}
      const columns: SupabaseColumn[] = Object.keys(row).map((colName) => ({
        table,
        name: colName,
        data_type: typeof row[colName], // JS type, not Postgres type
        is_nullable: true, // Can't infer from data, so default to true
        is_primary_key: colName === 'id', // Heuristic
        is_unique: false, // Can't infer
        default_value: null, // Can't infer
      }))
      tablesWithColumns.push({ name: table, columns })
    }

    // Fetch storage buckets
    const { data: bucketsData, error: bucketsError } = await supabase.storage.listBuckets()
    if (bucketsError) throw new Error('Failed to fetch storage buckets: ' + bucketsError.message)
    const buckets: SupabaseBucket[] = (bucketsData || []).map((b: any) => ({
      id: b.id,
      name: b.name,
      public: b.public,
      created_at: b.created_at,
    }))

    return { tables: tablesWithColumns, buckets }
  } catch (err) {
    console.error('[fetchSupabaseSchema] Error:', err)
    throw err
  }
} 