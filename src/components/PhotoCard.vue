<script setup lang="ts">
export interface Props {
  /** URL da imagem */
  imageUrl: string
  /** Texto alternativo para a imagem */
  imageAlt: string
  /** Tags de IA associadas à foto */
  tags: string[]
  /** Metadados da foto (ex: data, câmera) */
  metadata?: {
    date?: string
    camera?: string
    iso?: string
    aperture?: string
    focal?: string
    location?: string
  }
  /** Altura customizada para cards em destaque */
  height?: 'square' | 'video' | 'tall'
}

defineProps<Props>()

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
</script>

<template>
  <div
    class="photo-card group relative flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-elevation-1 transition-all duration-500"
  >
    <!-- Imagem -->
    <div class="relative overflow-hidden" :class="getHeightClass(height)">
      <img
        :src="imageUrl"
        :alt="imageAlt"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      <!-- Overlay com metadados ao passar hover -->
      <div
        v-if="metadata"
        class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end"
      >
        <div class="text-white">
          <p
            v-if="metadata.camera || metadata.iso"
            class="text-xs font-label opacity-80 mb-1"
          >
            {{ metadata.camera || '' }}
            {{
              metadata.iso || metadata.aperture || metadata.focal
                ? `• ${metadata.iso || ''} ${metadata.aperture || ''} ${
                    metadata.focal || ''
                  }`.trim()
                : ''
            }}
          </p>
          <p class="text-sm font-bold">
            {{ metadata.date }} • {{ imageAlt }}
          </p>
        </div>
      </div>
    </div>

    <!-- Tags de IA -->
    <div class="absolute bottom-3 left-3 flex flex-wrap gap-1.5 z-10">
      <span
        v-for="tag in tags"
        :key="tag"
        class="px-2 py-0.5 glass-tag text-[9px] font-bold uppercase tracking-wider rounded-md"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>
