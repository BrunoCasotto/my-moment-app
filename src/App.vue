<template>
  <div class="bg-surface min-h-screen overflow-x-hidden">
    <!-- Top Navigation Bar -->
    <TopNavBar
      :search-query="searchQuery"
      :is-ai-tagging-active="isAiTaggingActive"
      :ollama-status="ollamaStatus"
      :selected-model="selectedModel"
      @update:search-query="handleSearchChange"
      @toggle-ai-tagging="handleToggleAiTagging"
      @search="handleSearch"
      @update:selected-model="handleSelectedModel"
    />

    <!-- Side Navigation Bar -->
    <SideNavBar
      :tags="availableTags"
      :selected-tags="selectedTags"
      :is-loading="isLoading"
      :ollama-status="ollamaStatus"
      @update:selected-tags="handleSelectedTags"
      @apply-filters="handleApplyFilters"
      @update:selected-folder="onSelectedFolder"
    />

    <!-- Main Canvas -->
    <main ref="scrollContainer" class="ml-64 pt-24 px-12 pb-20 min-h-screen">
      <!-- Editorial Header Section -->
      <header class="mb-12 flex items-end justify-between">
        <div>
          <span class="font-label text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
            Curation Feed
          </span>
          <h1 class="font-headline text-5xl font-extrabold text-on-surface tracking-tighter">
            Your Moments ({{ total }})
          </h1>
        </div>

      </header>

      <!-- Error Message -->
      <div v-if="error" class="mb-8 p-4 bg-error-container/20 border border-error rounded-lg">
        <p class="text-on-error-container font-semibold">Erro ao carregar fotos</p>
        <p class="text-sm text-on-error-container/80">{{ error }}</p>
      </div>

      <!-- Gallery Sections -->
      <div v-if="!isEmpty">
        <GallerySection title="All photos" :photos="items" @photo-clicked="handlePhotoClick" />
      </div>
      <PhotoModal v-if="selectedPhoto" :photo="selectedPhoto" @close="closePhotoModal" />

      <!-- Empty State -->
      <div
        v-if="isEmpty && !isLoading"
        class="flex flex-col items-center justify-center py-20 text-center"
      >
        <div class="text-6xl mb-4">📷</div>
        <h2 class="font-headline text-2xl font-bold text-on-surface mb-2">
          Nenhuma foto encontrada
        </h2>
        <p class="text-on-surface-variant">
          Selecione uma pasta com fotos para começar
        </p>
      </div>

      <!-- Loading Indicator -->
      <div v-if="isLoading" class="flex justify-center py-12">
        <div class="flex flex-col items-center gap-4">
          <div class="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p class="text-on-surface-variant text-sm">Carregando fotos...</p>
        </div>
      </div>

      <!-- End of list message -->
      <div
        v-if="isEnd && !isLoading"
        class="flex justify-center py-12 text-on-surface-variant text-sm"
      >
        ✓ Todas as {{ total }} fotos foram carregadas
      </div>

      <!-- Sentinel element para scroll infinito -->
      <div data-scroll-sentinel class="h-4" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import TopNavBar from './components/TopNavBar.vue'
import SideNavBar from './components/SideNavBar.vue'
import GallerySection from './components/GallerySection.vue'
import PhotoModal from './components/PhotoModal.vue'
import { useInfiniteScroll } from './composables/useInfiniteScroll'
import type { Photo } from './types/photo.type'

// Estado local
const searchQuery = ref('')
const selectedTags = ref<string[]>([])
const availableTags = ref<string[]>([])
const selectedPhoto = ref<Photo | null>(null)
const isAiTaggingActive = ref(false) // Começar desativado
const aiScanStatus = ref({ isRunning: false, shouldPause: false })
const ollamaStatus = ref({ available: false, models: [] })
const selectedModel = ref('gemma4:e2b')

// Interval para atualizar status
let statusInterval: number | null = null

// Ref do container para scroll infinito
const scrollContainer = ref<HTMLElement | null>(null)

// Composable de scroll infinito
const {
  items,
  total,
  isLoading,
  isEmpty,
  isEnd,
  error,
  loadFirstPage,
} = useInfiniteScroll(scrollContainer, 20)

const fetchAvailableTags = async () => {
  try {
    availableTags.value = await window.electronAPI.getAvailableTags()
  } catch (error) {
    console.error('Erro ao buscar tags disponíveis:', error)
    availableTags.value = []
  }
}

const handleSearchChange = (query: string) => {
  searchQuery.value = query
}

const handleSearch = async () => {
  await loadFirstPage({
    search: searchQuery.value,
    tags: [...selectedTags.value],
  })
}

const handleSelectedModel = (model: string) => {
  selectedModel.value = model
}

const handleApplyFilters = async () => {
  await loadFirstPage({
    search: searchQuery.value,
    tags: [...selectedTags.value],
  })
}

const fetchOllamaStatus = async () => {
  try {
    const status = await window.electronAPI.getOllamaStatus()
    ollamaStatus.value = status
    if (status.models.length > 0 && !status.models.includes(selectedModel.value)) {
      selectedModel.value = status.models[0]
    }
  } catch (error) {
    console.error('Erro ao buscar status do Ollama:', error)
    ollamaStatus.value = { available: false, models: [] }
  }
}

const onSelectedFolder = async (folder: string) => {
  if (!folder) return
  await fetchAvailableTags()
  await loadFirstPage({
    search: searchQuery.value,
    tags: [...selectedTags.value],
  })
}

const handlePhotoClick = (photo: Photo) => {
  selectedPhoto.value = photo
}

const closePhotoModal = () => {
  selectedPhoto.value = null
}

const updateAiScanStatus = async () => {
  try {
    const status = await window.electronAPI.getAiScanStatus()
    aiScanStatus.value = status
  } catch (error) {
    console.error('Erro ao obter status do AI scan:', error)
  }
}

const handleToggleAiTagging = () => {
  isAiTaggingActive.value = !isAiTaggingActive.value
}

watch(isAiTaggingActive, async (newValue) => {
  if (newValue) {
    await window.electronAPI.aiScan(selectedModel.value)
  } else {
    await window.electronAPI.pauseAiScan()
  }

  await updateAiScanStatus()
  await fetchAvailableTags()
})

onMounted(() => {
  statusInterval = setInterval(updateAiScanStatus, 2000)
  updateAiScanStatus()
  fetchAvailableTags()
  fetchOllamaStatus()
})

onUnmounted(() => {
  if (statusInterval) {
    clearInterval(statusInterval)
  }
})
</script>

<style scoped></style>