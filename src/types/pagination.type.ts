/**
 * Resposta paginada genérica
 * @template T - Tipo dos itens
 */
export interface PaginatedResponse<T> {
  /** Array de itens da página atual */
  data: T[]
  /** Página atual (1-based) */
  page: number
  /** Tamanho da página */
  pageSize: number
  /** Total de itens no banco de dados */
  total: number
  /** Total de páginas disponíveis */
  totalPages: number
  /** Se há próxima página */
  hasNextPage: boolean
  /** Se há página anterior */
  hasPreviousPage: boolean
}

/**
 * Status de carregamento para requisições
 */
export enum LoadingStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}
