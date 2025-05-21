<template>
  <div class="inline-flex whitespace-nowrap rounded-lg items-center py-0.5 pl-2 text-sm font-medium bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200 shadow-sm transition duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
    :class="[props.removable ? 'pr-1' : 'pr-2', props.size === 'sm' ? 'text-xs' : '', props.color === 'accent' ? 'bg-accent/10 text-accent' : '']">
    <slot />
    <button v-if="props.removable" type="button" @click="emit('remove')"
        class="ml-1 flex-shrink-0 h-4 w-4 flex items-center justify-center text-accent dark:text-accent-light hover:text-red-600 dark:hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-accent rounded-full transition">
      <span class="sr-only">Remove</span>
      <svg class="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
        <path stroke-linecap="round" stroke-width="1.5" d="M1 1l6 6m0-6L1 7" />
      </svg>
    </button>
  </div>
</template>
<script setup lang="ts">
const props = defineProps({
  removable: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: 'md',
  },
  color: {
    type: String,
    default: '', // 'accent' for accent color, else neutral
  }
})
const emit = defineEmits(['remove'])
</script>
<!--
JSDoc:
- Modernized Badge for a Linear/Notion-inspired dashboard.
- Uses accent color, rounded corners, and improved removable button.
- Responsive, accessible, and delightful.
-->