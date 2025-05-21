<template>
  <div class="sm:rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-center overflow-y-hidden w-full bg-surface dark:bg-surface-dark transition-all">
    <table class="w-full transition text-primary dark:text-primary-dark overflow-x-auto">
      <thead class="drop-shadow dark:border-b-2 dark:border-b-neutral-750">
        <tr class="transition bg-table-hover dark:bg-table-hover-dark">
          <th class="hidden sm:table-cell px-1 py-2 text-center text-xs font-semibold uppercase tracking-wider w-[1rem] text-tertiary dark:text-tertiary-dark group">
            <span v-if="!selected.length" :class="props.readonly ? '' : 'group-hover:hidden'">#</span>
            <input v-if="!selected.length" type="checkbox"
              class="hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 h-4 w-4 rounded text-neutral-700 border-neutral-300 dark:bg-neutral-900 dark:border-neutral-600"
              @click="selectAll" :checked="selected.length === items.length" :class="props.readonly ? '' : 'group-hover:inline-block'" />
            <input v-if="selected.length" type="checkbox"
              class="cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 h-4 w-4 rounded text-neutral-700 border-neutral-300 dark:bg-neutral-900 dark:border-neutral-600"
              @click="selectAll" :checked="selected.length === items.length" />
          </th>
          <th v-for="attribute in attributes" :key="attribute.id" class="px-2 py-[0.55rem] text-left text-xs font-semibold uppercase tracking-wider min-w-[6rem] whitespace-nowrap">
            <span class="lg:pl-2">{{ attribute.label }}</span>
          </th>
        </tr>
      </thead>
      <tbody class="divide-y transition text-primary divide-neutral-100 bg-surface dark:bg-surface-dark dark:text-primary-dark dark:divide-neutral-750">
        <tr v-if="items.length === 0" class="text-sm bg-input-disabled dark:bg-input-disabled-dark text-secondary dark:text-secondary-dark">
          <td class="py-6 text-center" :colspan="attributes.length + 1">
            <div class="flex flex-col items-center gap-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 32 32" class="text-accent opacity-40 mb-1"><rect x="4" y="8" width="24" height="16" rx="4" fill="currentColor"/><rect x="8" y="12" width="16" height="2" rx="1" fill="#fff"/><rect x="8" y="16" width="10" height="2" rx="1" fill="#fff"/></svg>
              <span>No rows found.</span>
            </div>
          </td>
        </tr>
        <tr v-for="item, i in items" :key="i" tabindex="0" role="button" aria-label="View row details"
          class="group cursor-pointer hover:bg-accent/10 focus:bg-accent/20 focus:outline-none transition text-primary dark:text-primary-dark focus:ring-2 focus:ring-accent"
          @click.exact="event => viewItem(i, event)"
          @keydown.enter="event => viewItem(i, event)"
          @click.shift.left.exact="event => selectRow(i, event)">
          <td class="hidden sm:table-cell w-10 px-1 py-2 whitespace-nowrap text-sm text-center transition group text-tertiary dark:text-tertiary-dark">
            <span v-if="!selected.length" :class="props.readonly ? '' : 'group-hover:hidden'">{{ i + 1 + countFrom }}</span>
            <input type="checkbox"
              class="hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 h-4 w-4 rounded text-neutral-700 border-neutral-300 dark:bg-neutral-900 dark:border-neutral-600"
              :class="props.readonly ? '' : 'group-hover:inline-block'" @click="event => selectRow(i, event)" :checked="selected.includes(i)" />
            <input v-if="selected.length" type="checkbox"
              class="cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 h-4 w-4 rounded text-neutral-700 border-neutral-300 dark:bg-neutral-900 dark:border-neutral-600" :class="props.readonly ? '' : 'group-hover:hidden'"
              :checked="selected.includes(i)" />
          </td>
          <td v-for="attribute, j in attributes" :key="attribute.id"
            class="px-2 py-2 max-w-0 text-sm overflow-hidden sm:table-cell align-top group-hover:bg-accent/5 group-focus:bg-accent/10 rounded transition-all" :class="j === 0 ? 'font-medium' : ''">
            <div class="flex lg:pl-2 pt-1">
              <Badge v-if="(attribute.type === AttributeType.Enum && item[attribute.id]) || (attribute.type === AttributeType.Bool && ['true', 'false'].includes(String(item[attribute.id])))" :size="'sm'">
                {{ item[attribute.id] }}
              </Badge>
              <div v-else-if="attribute.type === AttributeType.Join && item[attribute.id] && item[attribute.id].constructor === Array" class="pt-[0.05rem] w-full">
                <Badge v-for="i in item[attribute.id]" :title="i" :size="'sm'" class="mr-1 mb-1">
                  {{ i }}
                </Badge>
              </div>
              <div v-else-if="item[attribute.id] && linkify.test(item[attribute.id].toString())" class="truncate" :title="item[attribute.id]">
                <a :href="linkify.find(item[attribute.id])[0].href" target="_blank" class="underline hover:text-accent" @click="$event.stopImmediatePropagation()">{{ item[attribute.id] }}</a>
              </div>
              <div v-else class="truncate" :title="item[attribute.id]">
                {{ item[attribute.id] }}
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, PropType } from 'vue'
import * as linkify from 'linkifyjs'
import { Attribute, AttributeType } from '@/utils/config'
import Badge from '../elements/Badge.vue'

const props = defineProps({
  attributes: {
    type: Array as PropType<Attribute[]>,
    default: [],
  },
  items: {
    type: Array as PropType<any[]>,
    default: [],
  },
  countFrom: {
    type: Number,
    default: 0,
  },
  readonly: {
    type: Boolean,
    default: false,
  }
})
const emit = defineEmits(['createItem', 'viewItem', 'deleteItem'])

const selected = ref([] as number[])

/**
 * Emit viewItem event for the given row index.
 * @param {number} itemIdx
 * @param {Event} event
 */
function viewItem (itemIdx:number, event:Event) {
  event.preventDefault()
  emit('viewItem', itemIdx)
}

/**
 * Toggle selection for a row.
 * @param {number} idx
 * @param {Event} event
 */
function selectRow (idx:number, event:Event) {
  event.stopPropagation()
  if (props.readonly) return
  if (!selected.value.includes(idx)) selected.value.push(idx)
  else selected.value.splice(selected.value.indexOf(idx), 1)
}

/**
 * Select or deselect all rows.
 */
function selectAll () {
  if (props.readonly) return
  if (selected.value.length !== props.items.length) selected.value = [...Array(props.items.length).keys()]
  else selected.value = []
}

defineExpose({
  selected,
})
</script>

<!--
JSDoc:
- Modernized Table for a Linear/Notion-inspired dashboard.
- Uses accent color, zebra striping, rounded corners, and improved empty state.
- Responsive, accessible, and delightful.
-->
