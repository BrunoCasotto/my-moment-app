<script setup lang="ts">
import { ref } from 'vue'
import TopNavBar from '../components/TopNavBar.vue'
import SideNavBar from '../components/SideNavBar.vue'
import GallerySection from '../components/GallerySection.vue'
import type { Photo } from '../components/GallerySection.vue'

// Estado local
const searchQuery = ref('')
const activeNav = ref('home')
const viewMode = ref<'grid' | 'list'>('grid')
const isAiTaggingActive = ref(true)

// Mock data - Fotos de exemplo agrupadas por data
const septemberPhotos: Photo[] = [
  {
    id: '1',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzjTWzgOY-N6jKL57aCRjgpx-EAcHhY8q3JEopJ_5oiLmaTGtdJdw8tF_MZ_XDysnh_9CgXbrUueB4PZByentM81CA9ccz-CVbDF1LuBxdjH6gOz2mW_viF2Z-Xx_p_pThipvYd84DUfgTScD4mAFFflbFa7PgxG3FXFhhnFPbXhq7FEdrY4-ZLUPhT8uci-slalP-yPGDigMBiQIbV_FdLLNH7i5fw3OBl2f5wflUkpmiw3Dsy1LmokrTWyPzJ216KEnJ5QGdoZmQ',
    imageAlt: 'Breathtaking wide angle view of white Oia architecture in Santorini',
    tags: ['Beach', 'Architecture'],
    metadata: {
      date: '14 Sept • 4.2 MB',
      camera: 'iPhone 14 Pro',
    },
    height: 'square',
  },
  {
    id: '2',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFhIkomKFiy7YJDi_utyQQIBJ7pvxygkNZAKq5Z1pSLg42Gsz89jtNcMx-an0lGOO_754raQSdfnoYUAJXPtBzmS1usjOJjTc4pOJahvFFoVLtG57fuWnrQXSSHGDAjn7PbHJMiVDpspIGQofKKEtwEh4BrKnHbwLoXAHmb98qTm95Tfkb_h_RD5jJMDRY22-5fPXt5Hm1Fj0AxDQgE9KPjc22I8qUJxPGmxz6LGI0STghGksF5qUoZ82dFq6FcPMGZ2jy_eZHxfOh',
    imageAlt: 'Close-up portrait of a woman laughing in a sun-drenched field',
    tags: ['Person', 'Woman', 'Portrait'],
    metadata: {
      date: '14 Sept • 2.8 MB',
      camera: 'ISO 100 • 50mm • f/1.8',
    },
    height: 'video',
  },
  {
    id: '3',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCD6L1vqgQZgqLnNAwNQKdCkNbhJ99c09KzkE3dZ_SgsTX-L6sIxvrP9HfR2FF4qlhc3mqdfgRPjU_nsVqMHWGJLMy9CBviM8_fwOZ50jtmT6EsuNA1rXbe88M50NCgIB6RSGqU9jYpLkK1h1Wn5GuxEBEMTLt7xvOq4_bvl6JMI4yfuOA8XC3aqhYZsdmzslE0U2AMFuvtRuomY6FdfHX1FcV7SUg1TdvUY6qmIiNygu-iumMCLYOCAUgUg7U98ZhdMjXqo6nOlYUF',
    imageAlt: 'Stunning vertical landscape of a rocky shoreline at sunrise',
    tags: ['Landscape', 'Nature'],
    metadata: {
      date: '14 Sept • 18.5 MB',
      camera: 'Sony A7R IV • 24mm',
    },
    height: 'tall',
  },
  {
    id: '4',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdeM6Q7WLXZrCQ_qr5kWjTlLyp7nHG9IzbBR_ykpxfVhC8meDFYawiWVvWKXwEtUxnrKfWQ0fE_RDIHJrfQL1ED2kFbXwpEIk2d_DNOk9qZss8bo_TrUlSYlxxXu6Zq8m3N8NOcjfHbcxjPl2MHM67zx5r_xngqpSu3ju7NFsCXKpnE-e3iFOEJyxcYZz3RvJeHRrxcEdIjbyDeArgUjKxWpt1FEtgIrrT1ivMmcw6v1b8LCLJkFfNXwZXEJ_tEnzkL07YN6l5LSSq',
    imageAlt: 'Minimalist top-down shot of a vintage film camera',
    tags: ['Object', 'Tech'],
    metadata: {
      date: '14 Sept • 5.1 MB',
      camera: 'Fujifilm X-T4',
    },
    height: 'square',
  },
]

const septemberCityPhotos: Photo[] = [
  {
    id: '5',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnQLJU6o9zLEGC-ym7O-kYz9CqI07TQlMo92KSXXtycXlP_wfjFLgF1uApW8BHJVSlgqnaU8qVqddG0t_Ef1yYfDt4LDoIdMtO3LDAfqz1_yT0eHu5N0wQG5LJWt2qcvVR_6S7juoXOhzZibez5KyFQ5qWLVT3-_3NS9lbJXUxw5gkdSY8nPCVGHTFQ5oNuYD6kaxBqAxXWGaRjyYsO29fflud1uHqXp7NOVGy8hFFROU6VfypcXekFTTntXjoPXJZif0KMFeRyzrp',
    imageAlt: 'Aerial cinematic view of Manhattan skyline during dusk',
    tags: ['Cityscape', 'Night'],
    metadata: {
      date: '12 Sept • 12.2 MB',
      camera: 'DJI Mavic 3',
    },
    height: 'video',
  },
  {
    id: '6',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8y6fiUx8DLhuPd7zqiqZqtm_ocrMXPsaEybq-cKBWNADiVp_bExKfhvsmwYpJmzaQRIF7FOErMEsH31JPDSIcEbz0aeBrSaKdhNyfhio3otKWQdN5dL3vDXqWARrZaZOw8JpJrw1ClY_mix_6PEuLD2xacevVJUZq1BgOCet9w-DlQ0Bdvj6TIGA94X0yZFmPQ7x9m6ckrmOkUTusZDD0S2y3DmT-VG48DQ1_ktATmor2UNACLFuT8A6Gk6ZrEI5C4nWCzYXat4X_',
    imageAlt: 'Artistic close-up of colorful coffee latte art',
    tags: ['Food', 'Beverage'],
    metadata: {
      date: '12 Sept • 3.5 MB',
      camera: 'Canon EOS R5',
    },
    height: 'square',
  },
]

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
</script>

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
    <main class="ml-64 pt-24 px-12 pb-20 min-h-screen">
      <!-- Editorial Header Section -->
      <header class="mb-12 flex items-end justify-between">
        <div>
          <span
            class="font-label text-xs font-bold text-primary tracking-widest uppercase mb-2 block"
          >
            Curation Feed
          </span>
          <h1 class="font-headline text-5xl font-extrabold text-on-surface tracking-tighter">
            Your Moments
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

      <!-- Gallery Sections -->
      <GallerySection
        title="September 14, 2023"
        location="Santorini, Greece"
        :photos="septemberPhotos"
      />

      <GallerySection
        title="September 12, 2023"
        location="New York City, NY"
        :photos="septemberCityPhotos"
      />
    </main>
  </div>
</template>
