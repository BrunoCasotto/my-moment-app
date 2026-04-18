# Arquitetura & Stack

## Visão geral

A aplicação é uma desktop app Electron com camada de frontend Vue 3 e persistência SQLite.
Ela usa uma arquitetura separada em três camadas:

- `main` (Electron process): migrações de banco, scan de pastas, IA e IPC.
- `preload` (Bridge): expõe a API segura `window.electronAPI` ao renderer.
- `renderer` (Vue 3): interface, estado e interação do usuário.

## Stack técnica

- Electron
- Vue 3 com `<script setup lang="ts">`
- Tailwind CSS para tokens de design
- SQLite via `sqlite3`
- Ollama via `http://localhost:11434`
- Node.js para IO de arquivos e parsing EXIF

## Estrutura de camadas

```
Electron Main
├─ db/connection.js
├─ db/migrations.js
├─ repositories/
│  ├─ photoRepository.js
│  └─ tagsRepository.js
├─ usecases/
│  ├─ scanFolder.js
│  └─ aiScan.js
└─ preload.js

Renderer
├─ src/App.vue
├─ src/components/
└─ src/composables/useInfiniteScroll.ts
```

## Comunicação entre camadas

- `main` não importa arquivos do `renderer`.
- `renderer` não importa arquivos do `main` diretamente.
- As chamadas usam `ipcRenderer.invoke` em `preload.js` e `ipcMain.handle` em `main/main.js`.

### `window.electronAPI`

- `scanFolder()`
- `getPreviousImages(params)`
- `getAvailableTags()`
- `getOllamaStatus()`
- `aiScan(model)`
- `getAiScanStatus()`
- `pauseAiScan()`

## Banco de dados

O banco é um arquivo local SQLite em `app.getPath('userData')/app.db`.
O `db/connection.js` ativa:

- `PRAGMA journal_mode = WAL`
- `PRAGMA foreign_keys = ON`

### Esquema principal

```sql
CREATE TABLE IF NOT EXISTS photos (
  hash TEXT PRIMARY KEY,
  filepath TEXT NOT NULL,
  filename TEXT NOT NULL,
  takeDate TEXT,
  size INTEGER,
  indexed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  tags TEXT
);

CREATE TABLE IF NOT EXISTS tags (
  name TEXT PRIMARY KEY
);
```

### Repositórios

- `photoRepository.saveBatch(photos)`: insere ou substitui fotos em transação.
- `photoRepository.findPaged(page, pageSize, filters)`: busca paginada com filtros `search` e `tags`.
- `photoRepository.updateTags(hash, tags)`: grava tags no registro da foto.
- `tagsRepository.saveTags(tags)`: insere tags únicas em lowercase.

## Integração Ollama

- `main/main.js` expõe `getOllamaStatus` e `ai-scan`.
- `getOllamaStatus` consulta endpoints Ollama:
  - `/api/version`
  - `/api/tags`
- `aiScan(model)` inicia scan em background usando o modelo selecionado.

## Diagrama de arquitetura

```text
[Renderer Vue3] --ipc--> [Preload bridge] --ipc--> [Electron Main]
        │                                        │
        │                                        ├─ SQLite database
        │                                        ├─ Folder scan / EXIF
        │                                        └─ Ollama API
        │
        └─ UI components / state / filters
```

## Regras de design técnico

- Vue 3 deve usar `script setup` e TypeScript.
- Componentes da camada de view não importam código de domínio ou infraestrutura.
- Lógica de persistência fica em `main/repositories`.
- API de IA e scan de arquivos fica em `main/usecases`.
- Estilos usam tokens Tailwind definidos em `tailwind.config.js`.

  ├─ Sem re-renders desnecessários
  ├─ CSS otimizado (Tailwind)
  ├─ Imagens lazy-load ready
  └─ Bundle size mínimo
```

## ❌ Não Implementado (Por Propósito)

```
❌ Funcionalidades Backend
  ├─ Upload de arquivos
  ├─ Processamento de imagens
  ├─ IA/ML para tags
  └─ Database

❌ Features Avançadas
  ├─ Routing dinâmico
  ├─ Dark mode completo
  ├─ Animações complexas
  ├─ Search com filtros reais
  └─ Analytics

❌ Integrações
  ├─ APIs externas
  ├─ sincronização com cloud
  ├─ Exportação
  └─ Sharing
```

## 🚀 Como Evoluir

```
Phase 1: Database & Upload
├─ better-sqlite3 setup
├─ File input handler
├─ Image processing
└─ Gallery refresh

Phase 2: Intelligence
├─ IA model integration
├─ Tag generation
├─ Smart categorization
└─ Search indexing

Phase 3: Experience
├─ Dark mode
├─ Advanced filters
├─ Collections/Albums
├─ Timeline view
└─ Sharing

Phase 4: Scale
├─ Performance optimization
├─ Caching strategies
├─ Offline support
└─ Sync across devices
```

---

**Status:** ✅ Layout 100% Completo - Pronto para Integração
**Total Componentes:** 6 Vue + 1 Page
**Linhas de Código:** ~800 (sem comentários)
**Dependências Novas:** 5 (Tailwind, PostCSS, AutoPrefixer, TypeScript, vue-tsc)
**Erros:** 0 ✅
