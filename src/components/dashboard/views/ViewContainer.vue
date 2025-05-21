<template>
  <div>
    <!-- View Switcher UI -->
    <div class="flex items-center gap-2 mb-4">
      <SecondaryButton
        v-for="option in viewOptions"
        :key="option.mode"
        :class="{'bg-primary text-white': currentMode === option.mode}"
        @click="switchView(option.mode)"
        :aria-pressed="currentMode === option.mode"
      >
        {{ option.label }}
      </SecondaryButton>
    </div>
    <!-- Render the selected view -->
    <component :is="componentMap[currentMode]" :pageId="pageId" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Page } from '@/utils/config'
import { useStore } from '@/utils/store'
import CardView from './CardView.vue'
import ListView from './ListView.vue'
import SingleView from './SingleView.vue'
import SecondaryButton from '../elements/buttons/SecondaryButton.vue'

const store = useStore()
const props = defineProps<{ pageId: string }>()

/**
 * Map of available view components by mode.
 */
const componentMap: { [k: string]: any } = {
  list: ListView,
  card: CardView,
  single: SingleView,
}

/**
 * Options for the view switcher UI.
 */
const viewOptions = [
  { mode: 'list', label: 'List View' },
  { mode: 'card', label: 'Card View' },
]

/**
 * Get the current page config from the store.
 */
const page = computed((): Page => {
  return store.dashboard.pages.find(page => page.page_id === props.pageId) || {} as Page
})

/**
 * The current selected mode for the view (reactive).
 */
const currentMode = ref<string>(getInitialMode())

/**
 * Get the initial mode from localStorage or page config.
 * @returns {string} The initial mode.
 */
function getInitialMode(): string {
  try {
    const saved = localStorage.getItem(`dashibase:viewMode:${props.pageId}`)
    if (saved && ['list', 'card'].includes(saved)) return saved
  } catch (e) {
    console.warn('Could not access localStorage for view mode:', e)
  }
  return page.value.mode || 'list'
}

/**
 * Switch the view mode and persist the choice.
 * @param {string} mode - The mode to switch to ('list' or 'card').
 */
function switchView(mode: string) {
  if (!['list', 'card'].includes(mode)) return
  currentMode.value = mode
  try {
    localStorage.setItem(`dashibase:viewMode:${props.pageId}`, mode)
  } catch (e) {
    console.warn('Could not save view mode to localStorage:', e)
  }
}

// Watch for page changes and update mode accordingly
watch(
  () => props.pageId,
  () => {
    currentMode.value = getInitialMode()
  }
)
</script>

<!--
JSDoc:
- This component wraps ListView and CardView, providing a UI to switch between them.
- The user's choice is persisted in localStorage per pageId.
- Only 'list' and 'card' modes are switchable; 'single' is not included in the switcher.

Usage Example:
<template>
  <ViewContainer :pageId="pageId" />
</template>
-->
