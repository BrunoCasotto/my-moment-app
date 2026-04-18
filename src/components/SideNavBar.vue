<script setup lang="ts">
import { computed } from 'vue'

export interface Props {
  tags?: string[]
  selectedTags?: string[]
  isLoading?: boolean
  ollamaStatus?: { available: boolean; models: string[] }
}

export interface Emits {
  'update:selectedTags': [value: string[]]
  'apply-filters': []
  'update:selectedFolder': [value: string]
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const tags = computed(() => props.tags ?? [])
const selectedTags = computed(() => props.selectedTags ?? [])
const isLoading = computed(() => props.isLoading ?? false)
const ollamaStatus = computed(() => props.ollamaStatus ?? { available: false, models: [] })

const handleSelectFolder = async () => {
  const selectedFolder = await window.electronAPI.scanFolder()
  emit('update:selectedFolder', selectedFolder)
}

const handleToggleTag = (tag: string) => {
  const selected = new Set(selectedTags.value)
  if (selected.has(tag)) {
    selected.delete(tag)
  } else {
    selected.add(tag)
  }
  emit('update:selectedTags', Array.from(selected))
}

const hasTags = computed(() => tags.value.length > 0)
</script>

<template>
  <!-- SideNavBar -->
  <aside
    class="fixed left-0 top-0 h-full flex flex-col pt-20 pb-8 px-4 bg-slate-100 dark:bg-slate-950 w-64 z-40 transition-all duration-300 ease-in-out"
  >
    <div class="mb-8 px-4">
      <h2 class="font-headline font-bold text-lg text-on-surface">Available Tags</h2>
      <p class="text-xs text-on-surface-variant">Filtre suas fotos por tags</p>
    </div>

    <div class="space-y-4 flex-1 overflow-hidden">
      <button
        @click="$emit('apply-filters')"
        :disabled="isLoading"
        class="w-full py-3 px-4 rounded-full bg-primary text-white text-sm font-semibold shadow-elevation-1 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
      >
        Aplicar filtros
      </button>

      <div class="rounded-3xl p-4 h-[calc(100%-4rem)] overflow-y-auto">
        <div v-if="hasTags" class="space-y-3">
          <p class="text-sm font-semibold text-on-surface mb-3">Tags disponíveis</p>
          <div class="space-y-2">
            <label
              v-for="tag in tags"
              :key="tag"
              class="bg-surface-container-lowest flex items-center gap-3 rounded-2xl border border-surface-variant px-3 py-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <input
                type="checkbox"
                :value="tag"
                :checked="selectedTags.includes(tag)"
                @change="() => handleToggleTag(tag)"
                class="rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span class="text-sm text-on-surface">{{ tag }}</span>
            </label>
          </div>
        </div>

        <div v-else class="text-sm text-on-surface-variant">
          <template v-if="!ollamaStatus.available">
            Para gerar tags automaticamente, você precisa instalar e executar o Ollama.
            <a href="https://ollama.ai" target="_blank" class="text-primary underline">Saiba mais</a>
          </template>
          <template v-else>
            Nenhuma tag disponível no momento. Execute o AI scan para gerar tags.
          </template>
        </div>
      </div>
    </div>

    <!-- Upload Photos Button -->
    <div class="mt-6 px-2">
      <button
        @click="handleSelectFolder"
        class="w-full py-3 px-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-primary to-primary-container text-white font-semibold text-sm shadow-elevation-1 hover:scale-[1.02] active:scale-95 transition-all"
      >
        <span class="material-symbols-outlined text-lg"> add_a_photo </span>
        Selecionar pasta
      </button>
    </div>
  </aside>
</template>
