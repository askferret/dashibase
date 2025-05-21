<template>
  <Modal v-model="show">
    <template #icon>
      <ExclamationIcon class="mt-0.5 shrink-0 w-7 text-red-500" />
    </template>
    <template #title>
      <slot name="title">
        Are you sure you want to delete?
      </slot>
    </template>
    <slot>
      <p class="text-neutral-600 dark:text-neutral-300 mt-2">
        Deleting is irreversible
      </p>
    </slot>
    <template #buttons>
      <TertiaryButton @click="_cancel" class="focus:ring-2 focus:ring-accent">Cancel</TertiaryButton>
      <DeleteButton @click="_confirm" class="focus:ring-2 focus:ring-accent">Confirm</DeleteButton>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ExclamationIcon } from '@heroicons/vue/solid'
import TertiaryButton from '../elements/buttons/TertiaryButton.vue'
import DeleteButton from '../elements/buttons/DeleteButton.vue'
import Modal from './Modal.vue'

const show = ref(false)
const resolvePromise = ref<Function|undefined>(undefined)
const rejectPromise = ref<Function|undefined>(undefined)

/**
 * Show the modal and return a promise that resolves to true/false.
 */
function confirm () {
  show.value = true
  return new Promise((resolve, reject) => {
    resolvePromise.value = resolve
    rejectPromise.value = reject
  })
}

function _confirm () {
  show.value = false
  if (resolvePromise.value) resolvePromise.value(true)
}

function _cancel () {
  show.value = false
  if (resolvePromise.value) resolvePromise.value(false)
}

defineExpose({
  confirm,
})
</script>

<!--
JSDoc:
- Modernized DeleteModal for a Linear/Notion-inspired dashboard.
- Uses accent color, improved spacing, and button layout.
- Responsive, accessible, and delightful.
-->
