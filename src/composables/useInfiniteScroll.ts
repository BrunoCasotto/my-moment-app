import { ref, computed, onMounted, onUnmounted, Ref } from 'vue'
import type { Photo } from '../types/photo.type'
import type { PaginatedResponse } from '../types/pagination.type'
import { LoadingStatus } from '../types/pagination.type'

/**
 * Composable para gerenciar scroll infinito com paginação
 * @param containerRef - Ref ao elemento container do scroll
 * @param pageSize - Tamanho de cada página (default: 20)
 * @returns Estado e handlers para scroll infinito
 */
interface ScrollFilters {
  search?: string
  tags?: string[]
}

export const useInfiniteScroll = (
  containerRef: Ref<HTMLElement | null>,
  pageSize: number = 20,
) => {
  // Estado
  const items = ref<Photo[]>([])
  const currentPage = ref(1)
  const total = ref(0)
  const totalPages = ref(0)
  const loadingStatus = ref<LoadingStatus>(LoadingStatus.IDLE)
  const hasNextPage = ref(false)
  const error = ref<string | null>(null)
  const currentFilters = ref<ScrollFilters>({})

  // Computed
  const isLoading = computed(() => loadingStatus.value === LoadingStatus.LOADING)
  const isEmpty = computed(() => items.value.length === 0)
  const isEnd = computed(() => !hasNextPage.value && items.value.length > 0)

  /**
   * Carrega próxima página de itens
   */
  const loadNextPage = async (filters: ScrollFilters = currentFilters.value) => {
    // Se já está carregando, está fim ou erro, ignora
    if (isLoading.value || !hasNextPage.value || error.value) {
      return
    }

    try {
      loadingStatus.value = LoadingStatus.LOADING
      error.value = null

      const sanitizedFilters = {
        search: filters.search,
        tags: Array.isArray(filters.tags) ? [...filters.tags] : undefined,
      }

      // Chama a API Electron
      const response: PaginatedResponse<any> = await window.electronAPI.getPreviousImages({
        page: currentPage.value + 1,
        pageSize,
        ...sanitizedFilters,
      })

      // Normaliza as fotos (isso deve ser feito no backend idealmente)
      const { normalizePhoto } = await import('../normalizer/photo.normalizer')
      const normalizedPhotos = response.data.map(normalizePhoto)

      // Concatena com resultados anteriores
      items.value.push(...normalizedPhotos)

      // Atualiza estado
      currentPage.value = response.page
      total.value = response.total
      totalPages.value = response.totalPages
      hasNextPage.value = response.hasNextPage

      loadingStatus.value = LoadingStatus.SUCCESS
    } catch (err) {
      console.error('Erro ao carregar próxima página:', err)
      error.value = err instanceof Error ? err.message : 'Erro ao carregar fotos'
      loadingStatus.value = LoadingStatus.ERROR
    }
  }

  /**
   * Carrega primeira página (reset)
   */
  const loadFirstPage = async (filters: ScrollFilters = {}) => {
    try {
      loadingStatus.value = LoadingStatus.LOADING
      error.value = null
      currentPage.value = 1
      items.value = []
      currentFilters.value = filters

      const sanitizedFilters = {
        search: filters.search,
        tags: Array.isArray(filters.tags) ? [...filters.tags] : undefined,
      }

      // Chama a API Electron
      const response: PaginatedResponse<any> = await window.electronAPI.getPreviousImages({
        page: 1,
        pageSize,
        ...sanitizedFilters,
      })

      // Normaliza as fotos
      const { normalizePhoto } = await import('../normalizer/photo.normalizer')
      const normalizedPhotos = response.data.map(normalizePhoto)

      items.value = normalizedPhotos
      currentPage.value = response.page
      total.value = response.total
      totalPages.value = response.totalPages
      hasNextPage.value = response.hasNextPage

      loadingStatus.value = LoadingStatus.SUCCESS
    } catch (err) {
      console.error('Erro ao carregar primeira página:', err)
      error.value = err instanceof Error ? err.message : 'Erro ao carregar fotos'
      loadingStatus.value = LoadingStatus.ERROR
    }
  }

  /**
   * Observer callback para Intersection Observer
   */
  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && hasNextPage.value && !isLoading.value) {
        loadNextPage()
      }
    })
  }

  /**
   * Setup do Intersection Observer
   */
  const setupScrollObserver = (): IntersectionObserver | null => {
    if (!containerRef.value) {
      console.warn('[useInfiniteScroll] Container ref não está atribuído')
      return null
    }

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: '200px', // Começa a carregar 200px antes de chegar no fim
      threshold: 0.01,
    })

    // Observa o sentinel element dentro do container
    const sentinel = containerRef.value.querySelector('[data-scroll-sentinel]')
    if (sentinel) {
      observer.observe(sentinel)
    } else {
      console.warn('[useInfiniteScroll] Sentinel element não encontrado')
    }

    return observer
  }

  // Lifecycle
  let observer: IntersectionObserver | null | undefined = null

  onMounted(async () => {
    // Carrega primeira página
    await loadFirstPage()

    // Setup scroll observer
    observer = setupScrollObserver()
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return {
    // Estado
    items,
    currentPage,
    total,
    totalPages,
    loadingStatus,
    error,

    // Computed
    isLoading,
    isEmpty,
    isEnd,
    hasNextPage,

    // Métodos
    loadNextPage,
    loadFirstPage,
    setupScrollObserver,
  }
}
