# 🔄 Scroll Infinito - Documentação

## Visão Geral

O sistema de scroll infinito foi implementado com:
- **Composable `useInfiniteScroll`** para gerenciar estado de paginação
- **Repository atualizado** retornando objeto `PaginatedResponse`
- **Intersection Observer** para detectar quando o usuário chega perto do fim
- **Loading states** apropriados

## Arquitetura

```
┌─────────────────────────────────────────┐
│           App.vue                       │
│  ├─ useInfiniteScroll()                 │
│  ├─ scrollContainer (ref)               │
│  └─ Renderiza items + sentinel          │
└─────────────────────────────────────────┘
                    │
                    ▼
        ┌──────────────────────────┐
        │ useInfiniteScroll        │
        │ ├─ items: Photo[]        │
        │ ├─ currentPage           │
        │ ├─ total                 │
        │ ├─ loadingStatus         │
        │ ├─ hasNextPage           │
        │ └─ Intersection Observer │
        └────────┬─────────────────┘
                 │
                 ▼
    ┌────────────────────────────┐
    │ window.electronAPI                 │
    │ .getPreviousImages()       │
    │   (Electron IPC)           │
    └────────┬───────────────────┘
             │
             ▼
    ┌────────────────────────────┐
    │ main.js (handler)          │
    │ photoRepository.findPaged()│
    └────────┬───────────────────┘
             │
             ▼
    ┌────────────────────────────┐
    │ SQLite Database            │
    │ SELECT * FROM photos       │
    │ (com LIMIT + OFFSET)       │
    └────────────────────────────┘
```

## Fluxo de Dados

### 1️⃣ Inicialização (onMounted)
```javascript
useInfiniteScroll(pageSize: 20)
  ├─ loadFirstPage()
  │  ├─ window.electronAPI.getPreviousImages({ page: 1, pageSize: 20 })
  │  ├─ recebe PaginatedResponse<Photo>
  │  ├─ atualiza items, total, totalPages, hasNextPage
  │  └─ setup Intersection Observer
  └─ setupScrollObserver()
     └─ observa elemento sentinel
```

### 2️⃣ Scroll para Baixo
```javascript
user scrolls to bottom
  ├─ Intersection Observer dispara
  ├─ handleIntersection() detecta sentinel
  ├─ loadNextPage()
  │  ├─ window.electronAPI.getPreviousImages({ page: 2, pageSize: 20 })
  │  ├─ recebe PaginatedResponse<Photo>
  │  ├─ concatena items.push(...novasPhotos)
  │  ├─ atualiza currentPage, hasNextPage
  │  └─ se hasNextPage = false, para de carregar
  └─ Renderiza novas fotos
```

### 3️⃣ Fim da Lista
```javascript
quando hasNextPage = false
  ├─ loadNextPage() não é mais chamado
  ├─ isEnd = true
  └─ mostra mensagem "Todas as X fotos foram carregadas"
```

## Estrutura de Tipo PaginatedResponse

```typescript
interface PaginatedResponse<T> {
  data: T[]                // Array de itens da página
  page: number             // Página atual (1-based)
  pageSize: number         // Itens por página
  total: number            // Total de itens no banco
  totalPages: number       // Total de páginas
  hasNextPage: boolean     // Se há próxima página
  hasPreviousPage: boolean // Se há página anterior
}
```

### Exemplo de Resposta
```json
{
  "data": [
    { "filepath": "/path/to/photo1.jpg", ... },
    { "filepath": "/path/to/photo2.jpg", ... }
  ],
  "page": 1,
  "pageSize": 20,
  "total": 245,
  "totalPages": 13,
  "hasNextPage": true,
  "hasPreviousPage": false
}
```

## Composable API - `useInfiniteScroll`

### Props
```typescript
useInfiniteScroll(pageSize?: number = 20)
```

### Returns Object
```typescript
{
  // State
  items: Ref<Photo[]>
  currentPage: Ref<number>
  total: Ref<number>
  totalPages: Ref<number>
  loadingStatus: Ref<LoadingStatus>
  error: Ref<string | null>
  scrollContainer: Ref<HTMLElement | null>

  // Computed
  isLoading: ComputedRef<boolean>
  isEmpty: ComputedRef<boolean>
  isEnd: ComputedRef<boolean>
  hasNextPage: Ref<boolean>

  // Methods
  loadNextPage(): Promise<void>
  loadFirstPage(): Promise<void>
  setupScrollObserver(): IntersectionObserver | undefined
}
```

## Uso em Vue Component

### Básico
```vue
<script setup lang="ts">
import { useInfiniteScroll } from '@/composables/useInfiniteScroll'

const { items, isLoading, isEmpty, isEnd, error, scrollContainer } = useInfiniteScroll(20)
</script>

<template>
  <main ref="scrollContainer">
    <!-- Loading State -->
    <div v-if="isLoading">Carregando...</div>

    <!-- Empty State -->
    <div v-if="isEmpty && !isLoading">Nenhuma foto</div>

    <!-- Items -->
    <div v-for="photo in items" :key="photo.id">
      <img :src="photo.imageUrl" />
    </div>

    <!-- End State -->
    <div v-if="isEnd && !isLoading">Fim da lista</div>

    <!-- Sentinel for scroll detection -->
    <div data-scroll-sentinel />
  </main>
</template>
```

## Intersection Observer

O composable usa Intersection Observer para detectar quando:
1. O usuário scroll até perto do fim da página
2. O elemento sentinel fica 200px acima do viewport (rootMargin)

```javascript
const observer = new IntersectionObserver(handleIntersection, {
  root: null,           // viewport
  rootMargin: '200px',  // 200px antes de entrar no viewport
  threshold: 0.01       // 1% do elemento visível
})
```

## Status de Carregamento

```typescript
enum LoadingStatus {
  IDLE = 'idle'           // Ainda não carregou
  LOADING = 'loading'     // Carregando agora
  SUCCESS = 'success'     // Último carregamento foi sucesso
  ERROR = 'error'         // Último carregamento teve erro
}
```

## Tratamento de Erros

Quando um erro ocorre:
1. `error` ref é preenchida com mensagem
2. `loadingStatus` muda para ERROR
3. Tentativas subsequentes são bloqueadas até limpeza manual
4. Component mostra error message ao usuário

```vue
<div v-if="error" class="error-message">
  {{ error }}
</div>
```

## Otimizações

### 1. Número de Registros por Página
- Default: 20 itens/página
- Customizável via `useInfiniteScroll(pageSize)`
- Balance entre requests e performance

### 2. Root Margin
- 200px: Começa a carregar antes de atingir fim
- Evita lag quando usuário chega no fim
- Pode ser ajustado conforme performance

### 3. Memory
- Items são concatenados em `items` ref
- Para lista muito grande, considerar virtualização
- Implementar com `vue-virtual-scroller` se necessário

### 4. No Re-renders Desnecessários
- Usa `computed` para valores derivados
- Não re-renderiza toda lista em cada load
- Só push de novos items

## Database Layer

O repository foi atualizado para retornar paginação:

```javascript
photosRepository.findPaged(page = 1, pageSize = 20)
// Retorna:
{
  data: [...],
  page: 1,
  pageSize: 20,
  total: 245,
  totalPages: 13,
  hasNextPage: true,
  hasPreviousPage: false
}
```

**SQL Usado:**
```sql
SELECT COUNT(*) as total FROM photos  -- para total
SELECT * FROM photos 
ORDER BY indexed_at DESC 
LIMIT 20 OFFSET 0  -- para dados
```

## Fluxo de Requisição IPC

```
App.vue (Renderer)
  │
  └─ window.electronAPI.getPreviousImages({ page: 2, pageSize: 20 })
     └─ Electron Bridge (preload.js)
        └─ ipcMain.handle('get-previous-images', async)
           └─ photoRepository.findPaged(2, 20)
              └─ db.all() + db.get(COUNT)
                 └─ Retorna PaginatedResponse
```

## Checklist de Implementação

- ✅ Tipo `PaginatedResponse<T>` criado
- ✅ Enum `LoadingStatus` criado
- ✅ `photoRepository.findPaged()` atualizado
- ✅ Composable `useInfiniteScroll.ts` criado
- ✅ App.vue atualizado para usar composable
- ✅ Intersection Observer configurado
- ✅ Loading/Empty/Error states implementados
- ✅ Tipagem Electron API criada
- ✅ Sentinel element no template

## Testes

### Testar Scroll Infinito
1. Abrir aplicativo
2. Verificar se 20 fotos carregam inicialmente
3. Scroll para o fim
4. Verificar se mais 20 fotos carregam
5. Continuar até "Todas as X fotos foram carregadas"

### Testar Error Handling
1. Simular erro no database
2. Verificar se error message aparece
3. Verificar se "Carregando..." para

### Testar Performance
1. Selecionar pasta com 1000+ fotos
2. Verificar se scroll permanece smooth
3. Monitorar memoria (DevTools)

## Próximas Melhorias

1. **Virtualização**: Para listas com 10000+ itens
2. **Cache**: Guardar páginas já carregadas
3. **Busca**: Filtrar resultados com paginação
4. **Filtros**: Carregar apenas certos tipos de foto
5. **Ordenação**: Permitir diferentes ordenações
