<script setup lang="ts">
export interface Props {
  /** Término de busca */
  searchQuery?: string
  /** Se o tagging AI está ativo */
  isAiTaggingActive?: boolean
  /** Status do Ollama */
  ollamaStatus?: { available: boolean; models: string[] }
  /** Modelo selecionado */
  selectedModel?: string
}

export interface Emits {
  'update:searchQuery': [value: string]
  'toggle-ai-tagging': []
  'search': []
  'update:selectedModel': [value: string]
}

const props = withDefaults(defineProps<Props>(), {
  searchQuery: '',
  isAiTaggingActive: true,
  ollamaStatus: () => ({ available: false, models: [] }),
  selectedModel: 'gemma4:e2b',
})

const emit = defineEmits<Emits>()

const handleSearchInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:searchQuery', target.value)
}
</script>

<template>
  <!-- TopNavBar -->
  <header
    class="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 h-16 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-surface"
  >
    <div class="flex items-center gap-8">
      <!-- Logo -->
      <span
        class="text-xl font-black bg-gradient-to-br from-blue-700 to-blue-400 bg-clip-text text-transparent font-headline tracking-tight"
      >
        The Digital Curator
      </span>

      <!-- Search Bar -->
      <div class="relative w-80 group">
        <span
          class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
        >
          search
        </span>
        <input
          :value="searchQuery"
          type="text"
          placeholder="Search your memories..."
          class="w-full bg-surface-container-lowest border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-on-surface-variant"
          @input="handleSearchInput"
          @keydown.enter="emit('search')"
        />
      </div>
    </div>

    <div class="flex items-center gap-4">
      <!-- AI Background Tagging Indicator -->
      <div
        v-if="isAiTaggingActive"
        class="flex items-center gap-2 px-3 py-1.5 bg-secondary-container/30 rounded-full"
      >
        <span class="material-symbols-outlined text-secondary ai-pulse">
          auto_awesome
        </span>
        <span
          class="text-xs font-semibold text-on-secondary-container font-headline uppercase tracking-wider"
        >
          AI Tagging Active
        </span>
      </div>

      <!-- Icons -->
      <div class="flex items-center gap-2">
        <!-- Model Selector -->
        <select
          v-if="ollamaStatus.available"
          :value="selectedModel"
          @change="emit('update:selectedModel', ($event.target as HTMLSelectElement).value)"
          class="bg-surface-container-lowest border border-surface-variant rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
        >
          <option v-for="model in ollamaStatus.models" :key="model" :value="model">
            {{ model }}
          </option>
        </select>

        <button 
          v-if="ollamaStatus.available"
          class="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors text-slate-500"
          @click="emit('toggle-ai-tagging')"
        >
          <span class="material-symbols-outlined"> memory </span>
        </button>
      </div>
    </div>
  </header>
</template>
