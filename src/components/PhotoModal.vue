<script setup lang="ts">
import type { Photo } from '../types/photo.type'

const props = withDefaults(defineProps<{ photo?: Photo | null }>(), {
  photo: null,
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const close = () => emit('close')
</script>

<template>
  <div
    v-if="props.photo"
    class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
    @click.self="close"
  >
    <div class="max-w-4xl w-full rounded-3xl overflow-hidden bg-surface shadow-elevation-4">
      <div class="flex items-center justify-between px-6 py-4 border-b border-surface-variant">
        <div>
          <h2 class="text-xl font-bold text-on-surface">{{ props.photo.imageAlt }}</h2>
          <p class="text-sm text-on-surface-variant mt-1">
            {{ props.photo.metadata?.date || 'Data não disponível' }}
          </p>
        </div>
        <button
          class="rounded-full p-2 text-on-surface hover:bg-surface-variant transition-colors"
          @click="close"
          aria-label="Fechar modal"
        >
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-6 p-6">
        <div class="rounded-3xl overflow-hidden bg-slate-950">
          <img
            :src="props.photo.imageUrl"
            :alt="props.photo.imageAlt"
            class="w-full h-full object-contain"
          />
        </div>

        <div class="space-y-4">
          <div class="rounded-3xl bg-surface-container-lowest p-4">
            <p class="text-sm font-semibold text-on-surface-variant mb-2">Tags</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in props.photo.tags"
                :key="tag"
                class="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="rounded-3xl bg-surface-container-lowest p-4">
            <p class="text-sm font-semibold text-on-surface-variant mb-3">Detalhes da foto</p>
            <dl class="space-y-3 text-sm text-on-surface-variant">
              <div>
                <dt class="font-semibold text-on-surface">Data</dt>
                <dd>{{ props.photo.metadata?.date || 'Não informada' }}</dd>
              </div>
              <div>
                <dt class="font-semibold text-on-surface">Nome do arquivo</dt>
                <dd>{{ props.photo.imageAlt }}</dd>
              </div>
              <div v-if="props.photo.size !== undefined">
                <dt class="font-semibold text-on-surface">Tamanho</dt>
                <dd>{{ props.photo.size }} bytes</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
