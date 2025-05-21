// useFileStorage composable for file CRUD with Supabase Storage and files table
import { ref } from 'vue'
import { useStore } from '@/utils/store'
import { supabase } from '@/utils/supabase'

/**
 * File metadata type for files table
 */
export interface FileMeta {
  id: string
  user_id: string
  bucket: string
  path: string
  filename: string
  size: number
  type: string
  title?: string
  description?: string
  created_at: string
}

/**
 * useFileStorage composable for Supabase Storage CRUD
 * @returns File CRUD methods and state
 */
export function useFileStorage() {
  const store = useStore()
  const files = ref<FileMeta[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const uploadProgress = ref<number>(0)

  /**
   * List files for current user from files table
   */
  async function listFiles() {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('files')
        .select('*')
        .eq('user_id', store.user.id)
        .order('created_at', { ascending: false })
      if (err) throw err
      files.value = data as FileMeta[]
      console.log('[FileStorage] Listed files:', files.value)
    } catch (e: any) {
      error.value = e.message
      console.error('[FileStorage] List files error:', e)
    } finally {
      loading.value = false
    }
  }

  /**
   * Upload a file to Supabase Storage and insert metadata in files table
   * @param file File to upload
   * @param bucket Storage bucket name
   * @param meta Optional metadata (title, description)
   */
  async function uploadFile(file: File, bucket: string, meta?: { title?: string; description?: string }) {
    loading.value = true
    error.value = null
    uploadProgress.value = 0
    try {
      const path = `${store.user.id}/${Date.now()}_${file.name}`
      // Upload to storage
      const { data, error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
        upsert: false,
      })
      if (uploadError) throw uploadError
      // Insert metadata in files table
      const { data: row, error: dbError } = await supabase.from('files').insert([
        {
          user_id: store.user.id,
          bucket,
          path,
          filename: file.name,
          size: file.size,
          type: file.type,
          title: meta?.title || '',
          description: meta?.description || '',
        },
      ]).select().single()
      if (dbError) throw dbError
      await listFiles()
      console.log('[FileStorage] Uploaded file:', row)
      return row as FileMeta
    } catch (e: any) {
      error.value = e.message
      console.error('[FileStorage] Upload file error:', e)
      throw e
    } finally {
      loading.value = false
      uploadProgress.value = 0
    }
  }

  /**
   * Get public URL for a file in storage
   * @param bucket Storage bucket name
   * @param path File path in bucket
   * @returns Public URL string
   */
  function getPublicUrl(bucket: string, path: string): string {
    const { publicURL } = supabase.storage.from(bucket).getPublicUrl(path)
    return publicURL || ''
  }

  /**
   * Update file metadata in files table
   * @param id File row id
   * @param updates Metadata updates
   */
  async function updateFileMeta(id: string, updates: Partial<Pick<FileMeta, 'title' | 'description'>>) {
    loading.value = true
    error.value = null
    try {
      const { data, error: dbError } = await supabase.from('files').update(updates).eq('id', id).eq('user_id', store.user.id).select().single()
      if (dbError) throw dbError
      await listFiles()
      console.log('[FileStorage] Updated file meta:', data)
      return data as FileMeta
    } catch (e: any) {
      error.value = e.message
      console.error('[FileStorage] Update file meta error:', e)
      throw e
    } finally {
      loading.value = false
    }
  }

  /**
   * Replace a file in storage and update metadata
   * @param file File to upload
   * @param fileRow File row from files table
   */
  async function replaceFile(file: File, fileRow: FileMeta) {
    loading.value = true
    error.value = null
    uploadProgress.value = 0
    try {
      // Remove old file from storage
      await supabase.storage.from(fileRow.bucket).remove([fileRow.path])
      // Upload new file
      const newPath = `${store.user.id}/${Date.now()}_${file.name}`
      const { data, error: uploadError } = await supabase.storage.from(fileRow.bucket).upload(newPath, file, {
        upsert: false,
      })
      if (uploadError) throw uploadError
      // Update files table
      const { data: row, error: dbError } = await supabase.from('files').update({
        path: newPath,
        filename: file.name,
        size: file.size,
        type: file.type,
      }).eq('id', fileRow.id).eq('user_id', store.user.id).select().single()
      if (dbError) throw dbError
      await listFiles()
      console.log('[FileStorage] Replaced file:', row)
      return row as FileMeta
    } catch (e: any) {
      error.value = e.message
      console.error('[FileStorage] Replace file error:', e)
      throw e
    } finally {
      loading.value = false
      uploadProgress.value = 0
    }
  }

  /**
   * Delete a file from storage and remove from files table
   * @param fileRow File row from files table
   */
  async function deleteFile(fileRow: FileMeta) {
    loading.value = true
    error.value = null
    try {
      // Remove from storage
      const { error: storageError } = await supabase.storage.from(fileRow.bucket).remove([fileRow.path])
      if (storageError) throw storageError
      // Remove from files table
      const { error: dbError } = await supabase.from('files').delete().eq('id', fileRow.id).eq('user_id', store.user.id)
      if (dbError) throw dbError
      await listFiles()
      console.log('[FileStorage] Deleted file:', fileRow)
    } catch (e: any) {
      error.value = e.message
      console.error('[FileStorage] Delete file error:', e)
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    files,
    loading,
    error,
    uploadProgress,
    listFiles,
    uploadFile,
    getPublicUrl,
    updateFileMeta,
    replaceFile,
    deleteFile,
  }
}
// Usage example in a component:
// const { files, uploadFile, deleteFile, ... } = useFileStorage() 