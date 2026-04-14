<script setup lang="ts">
import { computed } from 'vue'

export type ViewMode = 'grid' | 'list'

export interface Props {
  /** Modo de visualização ativo */
  modelValue: ViewMode
}

export interface Emits {
  'update:modelValue': [value: ViewMode]
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const viewMode = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const modes = [
  { id: 'grid', label: 'Grid' },
  { id: 'list', label: 'List' },
] as const

const getButtonClasses = (mode: ViewMode) => [
  'px-6 py-2 rounded-full text-sm font-semibold transition-all',
  viewMode.value === mode
    ? 'bg-surface-container-lowest text-on-surface shadow-sm font-semibold'
    : 'text-on-surface-variant hover:text-on-surface font-medium',
]
</script>

<template>
  <div class="flex gap-2">
    <div class="flex bg-surface-container-low p-1 rounded-full">
      <button
        v-for="mode in modes"
        :key="mode.id"
        @click="viewMode = mode.id as ViewMode"
        :class="getButtonClasses(mode.id as ViewMode)"
      >
        {{ mode.label }}
      </button>
    </div>
  </div>
</template>
