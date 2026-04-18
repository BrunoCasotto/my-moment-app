<script setup lang="ts">
import PhotoCard from './PhotoCard.vue'
import type { Photo } from '@/types/photo.type'

export interface Props {
  /** Título da seção (data formatada) */
  title: string
  /** Localização (ex: "Santorini, Greece") */
  location?: string
  /** Array de fotos */
  photos: Photo[]
}

export interface Emits {
  'photo-clicked': [photo: Photo]
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const handlePhotoClick = (photo: Photo) => {
  emit('photo-clicked', photo)
}
</script>

<template>
  <!-- Gallery Section -->
  <section class="mb-16">
    <!-- Header with title and location -->
    <div class="flex items-center gap-4 mb-8">
      <h3 class="font-headline text-2xl font-bold text-on-surface">
        {{ title }}
      </h3>
      <div class="h-px flex-1 bg-surface-container-high" />
      <span
        v-if="location"
        class="font-label text-sm text-on-surface-variant italic"
      >
        {{ location }}
      </span>
    </div>

    <!-- Editorial Grid -->
    <div class="editorial-grid">
      <PhotoCard
        v-for="photo in photos"
        :key="photo.id || photo.imageUrl"
        :photo="photo"
        @photo-clicked="handlePhotoClick"
      />
    </div>
  </section>
</template>
