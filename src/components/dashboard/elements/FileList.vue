<template>
  <div>
    <table class="min-w-full divide-y divide-gray-200">
      <thead>
        <tr>
          <th class="px-4 py-2">File</th>
          <th class="px-4 py-2">Title</th>
          <th class="px-4 py-2">Description</th>
          <th class="px-4 py-2">Size</th>
          <th class="px-4 py-2">Type</th>
          <th class="px-4 py-2">Uploaded</th>
          <th class="px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="file in files" :key="file.id">
          <td class="px-4 py-2">
            <a :href="getPublicUrl(file.bucket, file.path)" target="_blank" class="text-blue-600 underline">{{ file.filename }}</a>
          </td>
          <td class="px-4 py-2">{{ file.title }}</td>
          <td class="px-4 py-2">{{ file.description }}</td>
          <td class="px-4 py-2">{{ (file.size / 1024).toFixed(1) }} KB</td>
          <td class="px-4 py-2">{{ file.type }}</td>
          <td class="px-4 py-2">{{ new Date(file.created_at).toLocaleString() }}</td>
          <td class="px-4 py-2 flex gap-2">
            <button class="btn btn-sm btn-secondary" @click="$emit('edit', file)">Edit</button>
            <button class="btn btn-sm btn-error" @click="$emit('delete', file)">Delete</button>
            <a :href="getPublicUrl(file.bucket, file.path)" target="_blank" class="btn btn-sm btn-primary">Download</a>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="loading" class="text-gray-500 mt-2">Loading files...</div>
    <div v-if="error" class="text-red-500 mt-2">{{ error }}</div>
    <div v-if="files.length === 0 && !loading" class="text-gray-400 mt-2">No files found.</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue'
import { useFileStorage } from '../views/useFileStorage'

/**
 * FileList component for listing files and actions
 * @example <FileList @edit="onEdit" @delete="onDelete" />
 */
export default defineComponent({
  name: 'FileList',
  emits: ['edit', 'delete'],
  setup(_, { emit }) {
    const { files, loading, error, listFiles, getPublicUrl } = useFileStorage()
    onMounted(() => {
      listFiles()
    })
    return {
      files,
      loading,
      error,
      getPublicUrl,
    }
  },
})
</script> 