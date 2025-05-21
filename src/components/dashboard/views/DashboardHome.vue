<template>
  <div class="max-w-4xl mx-auto p-6">
    <h1 class="text-2xl font-bold mb-6">Dashboard Tables</h1>
    <div v-if="error" class="text-red-500 mb-4">{{ error }}</div>
    <div v-for="table in tables" :key="table" class="mb-6 p-4 border rounded bg-white dark:bg-gray-900">
      <div class="flex items-center justify-between mb-2">
        <router-link :to="`/${table}`" class="text-lg font-semibold text-blue-600 hover:underline">
          {{ overrides[table]?.name || table }}
        </router-link>
        <button class="btn btn-xs btn-secondary" @click="toggleEdit(table)">
          {{ editing[table] ? 'Cancel' : 'Edit' }}
        </button>
      </div>
      <div v-if="editing[table]" class="mb-2 space-y-2">
        <label class="block text-sm font-medium">Table Name</label>
        <input v-model="editBuffer[table].name" class="input input-bordered w-full" />
        <label class="block text-sm font-medium">Triggers (JSON)</label>
        <textarea v-model="editBuffer[table].triggers" class="input input-bordered w-full" rows="2"></textarea>
        <button class="btn btn-primary btn-sm mt-2" @click="saveEdit(table)">Save</button>
      </div>
      <div v-else>
        <div class="text-sm text-gray-700 dark:text-gray-300">Page ID: <b>{{ table }}</b></div>
        <div class="text-sm text-gray-700 dark:text-gray-300">Label: <b>{{ overrides[table]?.name || table }}</b></div>
        <div class="text-sm text-gray-700 dark:text-gray-300">Triggers: <pre class="inline">{{ JSON.stringify(overrides[table]?.triggers || [], null, 2) }}</pre></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { dashibaseTables } from '@/dashibaseTables'
import { dashibaseConfigOverrides } from '@/dashibaseConfigOverrides'

/**
 * DashboardHome page: lists all tables and allows inline editing of table info
 */
export default defineComponent({
  name: 'DashboardHome',
  setup() {
    const tables = ref<string[]>([])
    const overrides = ref<Record<string, any>>({ ...dashibaseConfigOverrides })
    const editing = ref<Record<string, boolean>>({})
    const editBuffer = ref<Record<string, any>>({})
    const error = ref<string | null>(null)

    onMounted(() => {
      tables.value = dashibaseTables
      dashibaseTables.forEach(table => {
        editing.value[table] = false
        editBuffer.value[table] = {
          name: overrides.value[table]?.name || '',
          triggers: JSON.stringify(overrides.value[table]?.triggers || [], null, 2),
        }
      })
    })

    function toggleEdit(table: string) {
      editing.value[table] = !editing.value[table]
      if (editing.value[table]) {
        editBuffer.value[table] = {
          name: overrides.value[table]?.name || '',
          triggers: JSON.stringify(overrides.value[table]?.triggers || [], null, 2),
        }
      }
    }

    function saveEdit(table: string) {
      try {
        overrides.value[table] = {
          ...overrides.value[table],
          name: editBuffer.value[table].name,
          triggers: JSON.parse(editBuffer.value[table].triggers),
        }
        editing.value[table] = false
      } catch (e: any) {
        error.value = 'Failed to save triggers: ' + e.message
      }
    }

    return {
      tables,
      overrides,
      editing,
      editBuffer,
      error,
      toggleEdit,
      saveEdit,
    }
  },
})
</script> 