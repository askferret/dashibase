<template>
  <div class="p-4 border rounded bg-white dark:bg-gray-900">
    <form @submit.prevent="onSubmit">
      <div
        class="border-2 border-dashed rounded p-4 mb-4 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
        @dragover.prevent
        @drop.prevent="onDrop"
        @click="fileInput?.click()"
      >
        <input
          ref="fileInput"
          type="file"
          class="hidden"
          @change="onFileChange"
        />
        <span v-if="!file">Drag & drop or click to select a file</span>
        <span v-else>{{ file.name }} ({{ (file.size / 1024).toFixed(1) }} KB)</span>
      </div>
      <div class="mb-2">
        <label class="block text-sm font-medium">Title</label>
        <input v-model="title" type="text" class="input input-bordered w-full" />
      </div>
      <div class="mb-2">
        <label class="block text-sm font-medium">Description</label>
        <textarea v-model="description" class="input input-bordered w-full" rows="2"></textarea>
      </div>
      <div class="mb-2">
        <label class="block text-sm font-medium">Bucket</label>
        <input v-model="bucket" type="text" class="input input-bordered w-full" />
      </div>
      <div v-if="uploadProgress > 0" class="mb-2">
        <div class="w-full bg-gray-200 rounded h-2">
          <div class="bg-blue-500 h-2 rounded" :style="{ width: uploadProgress + '%' }"></div>
        </div>
        <div class="text-xs text-gray-500 mt-1">Uploading: {{ uploadProgress }}%</div>
      </div>
      <div v-if="error" class="text-red-500 text-sm mb-2">{{ error }}</div>
      <button type="submit" class="btn btn-primary w-full" :disabled="!file || loading">
        Upload
      </button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { useFileStorage } from '../views/useFileStorage'

/**
 * FileUpload component for uploading files to Supabase Storage
 * @example <FileUpload />
 */
export default defineComponent({
  name: 'FileUpload',
  setup() {
    const fileInput = ref<HTMLInputElement | null>(null)
    const file = ref<File | null>(null)
    const title = ref('')
    const description = ref('')
    const bucket = ref('files') // Default bucket
    const { uploadFile, uploadProgress, loading, error } = useFileStorage()

    /**
     * Handle file input change
     */
    function onFileChange(e: Event) {
      const target = e.target as HTMLInputElement
      if (target.files && target.files[0]) {
        file.value = target.files[0]
      }
    }

    /**
     * Handle drag-and-drop file
     */
    function onDrop(e: DragEvent) {
      if (e.dataTransfer && e.dataTransfer.files.length > 0) {
        file.value = e.dataTransfer.files[0]
      }
    }

    /**
     * Handle form submit
     */
    async function onSubmit() {
      if (!file.value) return
      try {
        await uploadFile(file.value, bucket.value, { title: title.value, description: description.value })
        file.value = null
        title.value = ''
        description.value = ''
      } catch (e) {
        // Error handled in composable
      }
    }

    return {
      fileInput,
      file,
      title,
      description,
      bucket,
      uploadProgress,
      loading,
      error,
      onFileChange,
      onDrop,
      onSubmit,
    }
  },
})
</script> 