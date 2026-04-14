<template>
  <div class="bg-surface min-h-screen overflow-x-hidden">
    <!-- Top Navigation Bar -->
    <TopNavBar :search-query="searchQuery" :is-ai-tagging-active="isAiTaggingActive"
    @update:search-query="handleSearchChange" />
    
    <!-- Side Navigation Bar -->
    <SideNavBar :active-nav="activeNav" @update:active-nav="handleNavChange" @upload-photos="handleUploadPhotos" />
    
    <!-- Main Canvas -->
    <main class="ml-64 pt-24 px-12 pb-20 min-h-screen">
      <button class="btn btn-primary" @click="handleSelectFolder">Click Here</button>

      <!-- Editorial Header Section -->
      <header class="mb-12 flex items-end justify-between">
        <div>
          <span class="font-label text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
            Curation Feed
          </span>
          <h1 class="font-headline text-5xl font-extrabold text-on-surface tracking-tighter">
            Your Moments
          </h1>
        </div>

        <!-- View Mode Toggle -->
        <div class="flex gap-2">
          <div class="flex bg-surface-container-low p-1 rounded-full">
            <button @click="viewMode = 'grid'" :class="[
              'px-6 py-2 rounded-full text-sm font-semibold transition-all',
              viewMode === 'grid'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface',
            ]">
              Grid
            </button>
            <button @click="viewMode = 'list'" :class="[
              'px-6 py-2 rounded-full text-sm font-medium transition-all',
              viewMode === 'list'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface',
            ]">
              List
            </button>
          </div>
        </div>
      </header>

      <!-- Gallery Sections -->
      <GallerySection title="All photos" :photos="photos" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TopNavBar from './components/TopNavBar.vue'
import SideNavBar from './components/SideNavBar.vue'
import GallerySection from './components/GallerySection.vue'
import type { Photo } from '@/types/photo.type'
import { normalizePhoto } from './normalizer/photo.normalizer'

// Estado local
const searchQuery = ref('')
const activeNav = ref('home')
const viewMode = ref<'grid' | 'list'>('grid')
const isAiTaggingActive = ref(true)

const photos = ref<Photo[]>([])

// Handlers
const handleNavChange = (newNav: string) => {
  activeNav.value = newNav
}

const handleUploadPhotos = () => {
  // Será implementado depois
  console.log('Upload photos clicked')
}

const handleSearchChange = (query: string) => {
  searchQuery.value = query
}

const handleSelectFolder = async () => {
  const photoList = await window.api.scanFolder();
  photos.value = photoList.map(normalizePhoto)
  console.log('Fotos encontradas:', photoList);
};

onMounted(async () => {
  const photoList = await window.api.getPreviousImages();
  console.log('Fotos carregadas:', photoList)
  photos.value = photoList.map(normalizePhoto)
});
</script>

<style scoped></style>