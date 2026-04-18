import type { PaginatedResponse } from '@/types/pagination.type'
import type { NonSerializedPhoto } from '@/types/photo.type'

declare global {
  interface Window {
    electronAPI: {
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

      /**
       * Inicia o scan de IA em background
       */
      aiScan(): Promise<void>

      /**
       * Obtém o status do scan de IA
       */
      getAiScanStatus(): Promise<{ isRunning: boolean; shouldPause: boolean }>

      /**
       * Pausa o scan de IA
       */
      pauseAiScan(): Promise<void>
    }
  }
}

export {}
