<template>
  <Button class="shadow-center border border-transparent bg-accent text-white hover:bg-accent-light focus:bg-accent-dark focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:bg-input-disabled disabled:text-tertiary dark:disabled:text-tertiary-dark dark:disabled:bg-input-disabled-dark rounded-lg px-4 py-2 transition-all font-semibold"
    :disabled="props.disabled" @click="emit('click')">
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
- Modernized PrimaryButton for a Linear/Notion-inspired dashboard.
- Uses accent color, rounded corners, and improved focus/hover states.
- Responsive, accessible, and delightful.
-->
