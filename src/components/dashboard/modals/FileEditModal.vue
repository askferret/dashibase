<template>
  <div v-if="visible" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div class="bg-white dark:bg-gray-900 rounded p-6 w-full max-w-md relative">
      <button class="absolute top-2 right-2 btn btn-sm btn-ghost" @click="$emit('close')">✕</button>
      <h2 class="text-lg font-bold mb-4">Edit File</h2>
      <form @submit.prevent="onSubmit">
        <div class="mb-2">
          <label class="block text-sm font-medium">Title</label>
          <input v-model="title" type="text" class="input input-bordered w-full" />
        </div>
        <div class="mb-2">
          <label class="block text-sm font-medium">Description</label>
          <textarea v-model="description" class="input input-bordered w-full" rows="2"></textarea>
        </div>
        <div class="mb-2">
          <label class="block text-sm font-medium">Replace File</label>
          <input type="file" @change="onFileChange" />
        </div>
        <div v-if="uploadProgress > 0" class="mb-2">
          <div class="w-full bg-gray-200 rounded h-2">
            <div class="bg-blue-500 h-2 rounded" :style="{ width: uploadProgress + '%' }"></div>
          </div>
          <div class="text-xs text-gray-500 mt-1">Uploading: {{ uploadProgress }}%</div>
        </div>
        <div v-if="error" class="text-red-500 text-sm mb-2">{{ error }}</div>
        <button type="submit" class="btn btn-primary w-full" :disabled="loading">Save</button>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue'
import { useFileStorage } from '../views/useFileStorage'
import type { FileMeta } from '../views/useFileStorage'

/**
 * FileEditModal for editing file metadata and replacing file
 * @example <FileEditModal :file="file" :visible="visible" @close="onClose" />
 */
export default defineComponent({
  name: 'FileEditModal',
  props: {
    file: { type: Object as () => FileMeta, required: true },
    visible: { type: Boolean, required: true },
  },
  emits: ['close', 'updated'],
  setup(props, { emit }) {
    const { updateFileMeta, replaceFile, uploadProgress, loading, error } = useFileStorage()
    const title = ref(props.file.title)
    const description = ref(props.file.description)
    const newFile = ref<File | null>(null)

    watch(() => props.file, (f) => {
      title.value = f.title
      description.value = f.description
      newFile.value = null
    })

    function onFileChange(e: Event) {
      const target = e.target as HTMLInputElement
      if (target.files && target.files[0]) {
        newFile.value = target.files[0]
      }
    }

    async function onSubmit() {
      try {
        if (title.value !== props.file.title || description.value !== props.file.description) {
          await updateFileMeta(props.file.id, { title: title.value, description: description.value })
        }
        if (newFile.value) {
          await replaceFile(newFile.value, props.file)
        }
        emit('updated')
        emit('close')
      } catch (e) {
        // Error handled in composable
      }
    }

    return {
      title,
      description,
      newFile,
      uploadProgress,
      loading,
      error,
      onFileChange,
      onSubmit,
    }
  },
})
</script> 