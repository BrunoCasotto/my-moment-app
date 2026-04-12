<script setup lang="ts">
import { ref, computed } from 'vue'

export interface Props {
  /** Rótulo do chip */
  label: string
  /** Se o chip está selecionado */
  modelValue?: boolean
  /** Variante do chip - primary ou secondary */
  variant?: 'primary' | 'secondary'
}

export interface Emits {
  'update:modelValue': [value: boolean]
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  variant: 'primary',
})

const emit = defineEmits<Emits>()

const isSelected = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const chipClasses = computed(() => {
  const base =
    'px-4 py-2 rounded-full font-label text-sm font-medium transition-all duration-200 cursor-pointer'

  if (isSelected.value) {
    return `${base} bg-secondary-container text-on-secondary-container`
  }

  return `${base} bg-surface-container-low text-on-surface hover:bg-surface-container`
})
</script>

<template>
  <button :class="chipClasses" @click="isSelected = !isSelected">
    {{ label }}
  </button>
</template>
