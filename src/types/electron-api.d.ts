import type { PaginatedResponse } from '@/types/pagination.type'
import type { NonSerializedPhoto } from '@/types/photo.type'

declare global {
  interface Window {
    api: {
      /**
       * Escaneia uma pasta e retorna imagens encontradas
       */
      scanFolder(): Promise<string>

      /**
       * Obtém imagens anteriormente indexadas com paginação
       * @param params Objeto com page e pageSize
       * @returns Resposta paginada com array de fotos
       */
      getPreviousImages(params: {
        page: number
        pageSize: number
      }): Promise<PaginatedResponse<NonSerializedPhoto>>
    }
  }
}

export {}
