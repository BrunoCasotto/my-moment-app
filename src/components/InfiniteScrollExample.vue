<!-- EXEMPLO: Como usar useInfiniteScroll em outro componente -->
<script setup lang="ts">
import { ref } from 'vue'
import { useInfiniteScroll } from '@/composables/useInfiniteScroll'
import PhotoCard from '@/components/PhotoCard.vue'

// Ref para o container de scroll
const container = ref<HTMLElement | null>(null)

// Usar o composable
const {
  items,       // Fotos carregadas
  total,       // Total de fotos no banco
  isLoading,   // Se está carregando
  isEmpty,     // Se não há fotos
  isEnd,       // Se chegou ao fim
  error,       // Mensagem de erro se houver
  loadFirstPage, // Função para recarregar desde início
} = useInfiniteScroll(container, 20)

// Handler customizado
const handleRefresh = async () => {
  await loadFirstPage()
}
</script>

<template>
  <div ref="container" class="p-6">
    <!-- Botão de Refresh -->
    <button
      @click="handleRefresh"
      :disabled="isLoading"
      class="mb-4 px-4 py-2 bg-primary text-white rounded disabled:opacity-50"
    >
      {{ isLoading ? 'Recarregando...' : 'Recarregar' }}
    </button>

    <!-- Error State -->
    <div v-if="error" class="mb-4 p-4 bg-red-100 text-red-800 rounded">
      <p class="font-bold">Erro ao carregar:</p>
      <p>{{ error }}</p>
    </div>

    <!-- Empty State -->
    <div v-if="isEmpty && !isLoading" class="text-center py-12">
      <p class="text-xl text-gray-500">Nenhuma foto encontrada</p>
    </div>

    <!-- Photos Grid -->
    <div v-else class="grid grid-cols-4 gap-4">
      <PhotoCard
        v-for="photo in items"
        :key="photo.id"
        :image-url="photo.imageUrl"
        :image-alt="photo.imageAlt"
        :tags="photo.tags"
        :metadata="photo.metadata"
      />
    </div>

    <!-- Loading Indicator -->
    <div v-if="isLoading" class="flex justify-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>

    <!-- End of List -->
    <div v-if="isEnd && !isLoading" class="text-center py-4 text-gray-500">
      ✓ Todas as {{ total }} fotos carregadas
    </div>

    <!-- Scroll Trigger (IMPORTANTE: deve estar aqui!) -->
    <div data-scroll-sentinel />
  </div>
</template>

<style scoped>
/* Seus estilos aqui */
</style>
