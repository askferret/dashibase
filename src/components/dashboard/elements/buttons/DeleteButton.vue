<template>
  <Button :disabled="props.disabled" class="shadow-sm border border-accent bg-overlay text-accent hover:text-red-600 hover:border-red-600 focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:bg-input-disabled disabled:text-tertiary dark:bg-overlay-dark dark:text-accent dark:hover:text-red-400 dark:hover:border-red-400 dark:disabled:text-tertiary-dark dark:disabled:bg-input-disabled-dark rounded-lg px-4 py-2 transition-all font-semibold"
    @click="emit('click')">
    <slot />
  </Button>
</template>

<script setup lang="ts">
import Button from './Button.vue'

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['click'])
</script>

<!--
JSDoc:
- Modernized DeleteButton for a Linear/Notion-inspired dashboard.
- Uses accent color, red hover, rounded corners, and improved focus/hover states.
- Responsive, accessible, and delightful.
-->
