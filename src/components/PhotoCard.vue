<script setup lang="ts">
import type { Photo } from '@/types/photo.type'

export interface Props {
  photo: Photo
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'photo-clicked', photo: Photo): void
}>()

const getHeightClass = (height?: string) => {
  switch (height) {
    case 'video':
      return 'aspect-video'
    case 'tall':
      return 'h-[450px]'
    default:
      return 'aspect-square'
  }
}

const handleClick = () => {
  emit('photo-clicked', props.photo)
}
</script>

<template>
  <div
    class="photo-card group relative flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-elevation-1 transition-all duration-500 cursor-pointer"
    @click="handleClick"
    role="button"
    :aria-label="`Abrir foto ${props.photo.imageAlt}`"
  >
    <!-- Imagem -->
    <div class="relative overflow-hidden" :class="getHeightClass(props.photo.height)">
      <img
        :src="props.photo.imageUrl"
        :alt="props.photo.imageAlt"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      <!-- Overlay com metadados ao passar hover -->
      <div
        v-if="props.photo.metadata"
        class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end"
      >
        <div class="text-white">
          <p
            v-if="props.photo.metadata.camera || props.photo.metadata.iso"
            class="text-xs font-label opacity-80 mb-1"
          >
            {{ props.photo.metadata.camera || '' }}
            {{
              props.photo.metadata.iso || props.photo.metadata.aperture || props.photo.metadata.focal
                ? `• ${props.photo.metadata.iso || ''} ${props.photo.metadata.aperture || ''} ${
                    props.photo.metadata.focal || ''
                  }`.trim()
                : ''
            }}
          </p>
          <p class="text-sm font-bold">
            {{ props.photo.metadata.date || 'Data indisponível' }} • {{ props.photo.imageAlt }}
          </p>
        </div>
      </div>
    </div>

    <!-- Tags de IA -->
    <div class="absolute bottom-3 left-3 flex flex-wrap gap-1.5 z-10">
      <span
        v-for="tag in props.photo.tags"
        :key="tag"
        class="px-2 py-0.5 glass-tag text-[9px] font-bold uppercase tracking-wider rounded-md"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>
