<template>
  <main class="flex-1 max-w-4xl mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">My Files</h1>
    <FileUpload @uploaded="onUploaded" />
    <div class="my-6">
      <FileList @edit="onEdit" @delete="onDelete" />
    </div>
    <FileEditModal
      v-if="editFile"
      :file="editFile"
      :visible="editModalVisible"
      @close="editModalVisible = false"
      @updated="onUpdated"
    />
    <DeleteModal
      v-if="deleteFile"
      :visible="deleteModalVisible"
      @close="deleteModalVisible = false"
      @confirm="confirmDelete"
    >
      Are you sure you want to delete <b>{{ deleteFile.filename }}</b>?
    </DeleteModal>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import FileUpload from '../elements/FileUpload.vue'
import FileList from '../elements/FileList.vue'
import FileEditModal from '../modals/FileEditModal.vue'
import DeleteModal from '../modals/DeleteModal.vue'
import { useFileStorage } from './useFileStorage'
import type { FileMeta } from './useFileStorage'

/**
 * FilesView dashboard page for file CRUD
 * @example <FilesView />
 */
export default defineComponent({
  name: 'FilesView',
  components: { FileUpload, FileList, FileEditModal, DeleteModal },
  setup() {
    const { files, deleteFile, listFiles } = useFileStorage()
    const editFile = ref<FileMeta | null>(null)
    const editModalVisible = ref(false)
    const deleteFileRef = ref<FileMeta | null>(null)
    const deleteModalVisible = ref(false)

    function onEdit(file: FileMeta) {
      editFile.value = file
      editModalVisible.value = true
    }
    function onDelete(file: FileMeta) {
      deleteFileRef.value = file
      deleteModalVisible.value = true
    }
    async function confirmDelete() {
      if (deleteFileRef.value) {
        await deleteFile(deleteFileRef.value)
        deleteModalVisible.value = false
        deleteFileRef.value = null
      }
    }
    function onUploaded() {
      listFiles()
    }
    function onUpdated() {
      listFiles()
    }
    return {
      editFile,
      editModalVisible,
      deleteFile: deleteFileRef,
      deleteModalVisible,
      onEdit,
      onDelete,
      confirmDelete,
      onUploaded,
      onUpdated,
    }
  },
})
</script> 