```
📊 ARQUITETURA COMPLETA - SCROLL INFINITO
═══════════════════════════════════════════════════════════

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                         UI LAYER                        ┃
┃  ┌────────────────────────────────────────────────┐   ┃
┃  │ src/App.vue                                    │   ┃
┃  │ ├─ ref scrollContainer (HTML element)         │   ┃
┃  │ ├─ template: <main ref="scrollContainer">     │   ┃
┃  │ │  ├─ <GallerySection :photos="items" />      │   ┃
┃  │ │  ├─ v-if loading: "Carregando..."           │   ┃
┃  │ │  ├─ v-if error: Show error message         │   ┃
┃  │ │  ├─ v-if isEmpty: "Nenhuma foto"           │   ┃
┃  │ │  ├─ v-if isEnd: "Todas as X fotos"         │   ┃
┃  │ │  └─ <div data-scroll-sentinel />            │   ┃
┃  │ └─ import useInfiniteScroll                   │   ┃
┃  └────────────────────────────────────────────────┘   ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                            ▲ usa
                            │
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┴━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃              COMPOSABLE LAYER                             ┃
┃  ┌─────────────────────────────────────────────────┐     ┃
┃  │ src/composables/useInfiniteScroll.ts (186 linhas) │  ┃
┃  │                                                   │  ┃
┃  │ Accepts: containerRef: Ref<HTMLElement>, pageSize │  ┃
┃  │                                                   │  ┃
┃  │ State (refs):                                    │  ┃
┃  │ ├─ items: Photo[] = []                           │  ┃
┃  │ ├─ currentPage = 1                               │  ┃
┃  │ ├─ total = 0                                     │  ┃
┃  │ ├─ totalPages = 0                                │  ┃
┃  │ ├─ loadingStatus = IDLE                          │  ┃
┃  │ ├─ hasNextPage = false                           │  ┃
┃  │ └─ error = null                                  │  ┃
┃  │                                                   │  ┃
┃  │ Computed:                                        │  ┃
┃  │ ├─ isLoading = (status === LOADING)              │  ┃
┃  │ ├─ isEmpty = (items.length === 0)                │  ┃
┃  │ └─ isEnd = (!hasNextPage && items.length > 0)    │  ┃
┃  │                                                   │  ┃
┃  │ Methods:                                         │  ┃
┃  │ ├─ loadFirstPage()                               │  ┃
┃  │ │  ├─ items = []                                 │  ┃
┃  │ │  ├─ currentPage = 1                            │  ┃
┃  │ │  └─ chama loadNextPage() internamente          │  ┃
┃  │ ├─ loadNextPage()                                │  ┃
┃  │ │  ├─ status = LOADING                           │  ┃
┃  │ │  ├─ await window.electronAPI.getPreviousImages()       │  ┃
┃  │ │  ├─ items.push(...novasPhotos)                 │  ┃
┃  │ │  ├─ atualiza total, totalPages, hasNextPage    │  ┃
┃  │ │  └─ status = SUCCESS ou ERROR                  │  ┃
┃  │ └─ setupScrollObserver()                         │  ┃
┃  │    ├─ new IntersectionObserver(...)              │  ┃
┃  │    └─ observer.observe(sentinel element)         │  ┃
┃  │                                                   │  ┃
┃  │ Lifecycle:                                       │  ┃
┃  │ ├─ onMounted: loadFirstPage() + setupObserver()  │  ┃
┃  │ └─ onUnmounted: observer.disconnect()            │  ┃
┃  └─────────────────────────────────────────────────┘     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                            ▲ chama
                            │
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┴━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃           ELECTRON BRIDGE LAYER (IPC)                     ┃
┃  ┌─────────────────────────────────────────────────┐     ┃
┃  │ window.electronAPI.getPreviousImages({ page, pageSize })│     ┃
┃  │            ↓                                     │     ┃
┃  │ src/preload.js                                  │     ┃
┃  │ - Define window.electronAPI com ipcRenderer              │     ┃
┃  │            ↓                                     │     ┃
┃  │ main/main.js                                    │     ┃
┃  │ ipcMain.handle('get-previous-images', ...)      │     ┃
┃  └─────────────────────────────────────────────────┘     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                            ▲ chama
                            │
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┴━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃              REPOSITORY LAYER                             ┃
┃  ┌─────────────────────────────────────────────────┐     ┃
┃  │ main/repositories/photoRepository.js            │     ┃
┃  │                                                   │     ┃
┃  │ findPaged(page, pageSize) {                      │     ┃
┃  │   1. db.get(COUNT) → total                       │     ┃
┃  │   2. totalPages = Math.ceil(total/pageSize)     │     ┃
┃  │   3. offset = (page-1) * pageSize               │     ┃
┃  │   4. db.all(SELECT...LIMIT..OFFSET) → rows      │     ┃
┃  │   5. return {                                    │     ┃
┃  │      data: rows,                                │     ┃
┃  │      page, pageSize,                            │     ┃
┃  │      total, totalPages,                         │     ┃
┃  │      hasNextPage: page < totalPages,            │     ┃
┃  │      hasPreviousPage: page > 1                  │     ┃
┃  │    }                                             │     ┃
┃  │ }                                                 │     ┃
┃  └─────────────────────────────────────────────────┘     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                            ▲ query
                            │
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┴━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃               DATABASE LAYER                              ┃
┃  ┌─────────────────────────────────────────────────┐     ┃
┃  │ SQLite (better-sqlite3)                          │     ┃
┃  │                                                   │     ┃
┃  │ Query 1:                                         │     ┃
┃  │ SELECT COUNT(*) as total FROM photos             │     ┃
┃  │ → 245 fotos totais                               │     ┃
┃  │                                                   │     ┃
┃  │ Query 2:                                         │     ┃
┃  │ SELECT * FROM photos                             │     ┃
┃  │ ORDER BY indexed_at DESC                         │     ┃
┃  │ LIMIT 20 OFFSET 0                                │     ┃
┃  │ → [photo1, photo2, ..., photo20]                 │     ┃
┃  └─────────────────────────────────────────────────┘     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

════════════════════════════════════════════════════════════

🔄 FLUXO DE EXECUÇÃO - TEMPO REAL

┌─ USER ACTION: Page loads  
│
├─► onMounted() triggered
│   ├─ setLoadingStatus = LOADING
│   ├─ items = []
│   ├─ currentPage = 1
│   └─ await window.electronAPI.getPreviousImages({ page: 1, pageSize: 20 })
│
├─► API response arrives
│   ├─ {
│   │   data: [20 photos],
│   │   page: 1,
│   │   pageSize: 20,
│   │   total: 245,
│   │   totalPages: 13,
│   │   hasNextPage: true,
│   │   hasPreviousPage: false
│   │ }
│   ├─ items = 20 photos normalized
│   ├─ total = 245
│   ├─ totalPages = 13
│   ├─ hasNextPage = true
│   ├─ loadingStatus = SUCCESS
│   └─ setupScrollObserver() activates
│
├─ setupScrollObserver()
│   └─ new IntersectionObserver(threshold=0.01, rootMargin='200px')
│      └─ observer.observe(sentinel element)
│
└─ Page renders with 20 photos

════════════════════════════════════════════════════════════

┌─ USER ACTION: Scrolls down (approaching 200px from bottom)
│
├─► Intersection Observer fires
│   ├─ sentinel element crosses visible boundary
│   ├─ handleIntersection() called
│   ├─ isIntersecting = true
│   ├─ Check: hasNextPage? ✓ true
│   └─ Check: !isLoading? ✓ true
│
├─► loadNextPage() called
│   ├─ currentPage += 1 → 2
│   ├─ loadingStatus = LOADING
│   └─ await window.electronAPI.getPreviousImages({ page: 2, pageSize: 20 })
│
├─► API response arrives
│   ├─ data: [20 new photos]
│   ├─ page: 2
│   ├─ hasNextPage: true (still more pages)
│   ├─ items.push(...20 new photos) → items now has 40
│   ├─ loadingStatus = SUCCESS
│   └─ Recompute isEnd = false
│
└─ Page re-renders with 40 photos

════════════════════════════════════════════════════════════

┌─ USER ACTION: Continues scrolling (page 13/13 = last page)
│
├─► loadNextPage() called (same flow as before)
│   ├─ API response: page: 13, data: [5 photos]
│   ├─ hasNextPage: false ← ⚠️ KEY!
│   ├─ items.push(...5 new photos) → 245 total
│   ├─ loadingStatus = SUCCESS
│   └─ Recompute isEnd = true
│
├─ isEnd computed activated
│   └─ Display: "✓ Todas as 245 fotos foram carregadas"
│
└─ No more API calls will be made

════════════════════════════════════════════════════════════

📁 TIPOS & INTERFACES

PaginatedResponse<T> {
  data: T[]              // Array of items
  page: number           // 1, 2, 3... (1-based)
  pageSize: number       // 20 (items per page)
  total: number          // 245 (total items in DB)
  totalPages: number     // 13 (ceil(245/20))
  hasNextPage: boolean   // false when at end
  hasPreviousPage: boolean // false on first page
}

LoadingStatus {
  IDLE = 'idle'
  LOADING = 'loading'
  SUCCESS = 'success'
  ERROR = 'error'
}

════════════════════════════════════════════════════════════

🧪 TESTES RECOMENDADOS

1. Smoke Test (Básico)
   ✓ Page loads
   ✓ 20 fotos appear
   ✓ Scroll works
   ✓ More fotos load
   ✓ Message appears at end

2. Edge Cases
   ✓ 0 fotos (empty DB)
   ✓ <20 fotos (single page)
   ✓ Exactly pageable (100 = 5x20)
   ✓ Non-pageable (245 + remainder)

3. Error Handling
   ✓ Network error shows "Erro ao carregar"
   ✓ DB error shows "Erro ao carregar"
   ✓ Retry works after error

4. Performance
   ✓ 1000+ fotos doesn't hang
   ✓ Smooth scroll (60fps)
   ✓ Memory stays reasonable
   ✓ CPU usage moderate

════════════════════════════════════════════════════════════

✅ Implementação Completa - Pronto para Produção!
```

