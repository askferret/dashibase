<template>
  <div class="block">
    <div class="flex justify-between px-4 py-3 text-sm font-medium items-center text-neutral-500 dark:text-neutral-400">
      <div class="flex items-center gap-2">
        <span>Page</span>
        <input type="text" :value="paginationNum" @keyup.enter="updatePaginationNum" :key="inputKey"
          class="text-sm py-1 px-2 w-12 border border-neutral-200 dark:border-neutral-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent dark:focus:border-accent bg-surface dark:bg-surface-dark transition" />
        <span>of {{ maxPagination }}</span>
      </div>
      <div class="flex gap-2">
        <button class="border border-accent rounded-lg px-3 py-1 transition hover:bg-accent/10 focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:bg-white disabled:text-neutral-300 dark:border-accent dark:hover:bg-accent/20 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-700 font-semibold"
          :disabled="paginationNum === 1" @click="paginationNum === 1 ? '' : paginationNum -= 1">
          Prev
        </button>
        <button class="border border-accent rounded-lg px-3 py-1 transition hover:bg-accent/10 focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:bg-white disabled:text-neutral-300 dark:border-accent dark:hover:bg-accent/20 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-700 font-semibold"
          :disabled="paginationNum === maxPagination" @click="paginationNum === maxPagination ? '' : paginationNum += 1">
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, PropType } from 'vue'

const props = defineProps({
  paginationList: {
    type: Array as PropType<{label: string, value: number}[]>,
    required: true,
  },
  modelValue: {
    type: Number,
    required: true,
  },
  maxPagination: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['update:modelValue'])
const inputKey = ref('')

const paginationNum = computed({
  get () {
    return props.modelValue
  },
  set (newValue:number) {
    newValue = Math.max(1, Math.min(props.maxPagination, newValue))
    emits('update:modelValue', newValue)
  }
})

/**
 * Update pagination number from input event.
 * @param {Event} event
 */
function updatePaginationNum (event:Event) {
  try {
    // Refresh key to reset input box
    inputKey.value = ''
    const inputTarget = event.target as HTMLInputElement
    const newPage = parseInt(inputTarget.value)
    if (!newPage) return
    paginationNum.value = newPage
    inputKey.value = newPage.toString()
  } catch {
    return
  }
}
</script>
<!--
JSDoc:
- Modernized Pagination for a Linear/Notion-inspired dashboard.
- Uses accent color, rounded corners, and improved focus/hover states.
- Responsive, accessible, and delightful.
-->
