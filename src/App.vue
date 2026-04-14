<template>
  <div class="bg-surface min-h-screen overflow-x-hidden">
    <!-- Top Navigation Bar -->
    <TopNavBar
      :search-query="searchQuery"
      :is-ai-tagging-active="isAiTaggingActive"
      @update:search-query="handleSearchChange"
    />

    <!-- Side Navigation Bar -->
    <SideNavBar
      :active-nav="activeNav"
      @update:active-nav="handleNavChange"
      @upload-photos="handleUploadPhotos"
    />

    <!-- Main Canvas -->
    <main ref="scrollContainer" class="ml-64 pt-24 px-12 pb-20 min-h-screen">
      <button class="btn btn-primary" @click="handleSelectFolder">Click Here</button>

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

        <!-- View Mode Toggle -->
        <div class="flex gap-2">
          <div class="flex bg-surface-container-low p-1 rounded-full">
            <button
              @click="viewMode = 'grid'"
              :class="[
                'px-6 py-2 rounded-full text-sm font-semibold transition-all',
                viewMode === 'grid'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface',
              ]"
            >
              Grid
            </button>
            <button
              @click="viewMode = 'list'"
              :class="[
                'px-6 py-2 rounded-full text-sm font-medium transition-all',
                viewMode === 'list'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface',
              ]"
            >
              List
            </button>
          </div>
        </div>
      </header>

      <!-- Error Message -->
      <div v-if="error" class="mb-8 p-4 bg-error-container/20 border border-error rounded-lg">
        <p class="text-on-error-container font-semibold">Erro ao carregar fotos</p>
        <p class="text-sm text-on-error-container/80">{{ error }}</p>
      </div>

      <!-- Gallery Sections -->
      <div v-if="!isEmpty">
        <GallerySection title="All photos" :photos="items" />
      </div>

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
import { ref } from 'vue'
import TopNavBar from './components/TopNavBar.vue'
import SideNavBar from './components/SideNavBar.vue'
import GallerySection from './components/GallerySection.vue'
import { useInfiniteScroll } from './composables/useInfiniteScroll'

// Estado local
const searchQuery = ref('')
const activeNav = ref('home')
const viewMode = ref<'grid' | 'list'>('grid')
const isAiTaggingActive = ref(true)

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

// Handlers
const handleNavChange = (newNav: string) => {
  activeNav.value = newNav
}

const handleUploadPhotos = () => {
  console.log('Upload photos clicked')
}

const handleSearchChange = (query: string) => {
  searchQuery.value = query
}

const handleSelectFolder = async () => {
  const selectedFolder = await window.api.scanFolder()
  console.log('Folder', selectedFolder)
  // Recarrega as fotos após selecionar pasta
  await loadFirstPage()
}
</script>

<style scoped></style>