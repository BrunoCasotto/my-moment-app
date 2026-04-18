# Guia de Desenvolvimento

## Setup

```bash
npm install
npm run dev
npm run build
```

A pilha do projeto é:

- Vue 3 com TypeScript
- Tailwind CSS
- Electron
- SQLite via `sqlite3`
- Ollama para geração de tags

## Estrutura principal

```
main/
  main.js
  preload.js
  db/
    connection.js
    migrations.js
  repositories/
    photoRepository.js
    tagsRepository.js
  usecases/
    scanFolder.js
    aiScan.js

src/
  App.vue
  renderer.js
  components/
  composables/
  types/
```

## Convenções do projeto

- Use `<script setup lang="ts">` em todos os componentes Vue.
- Separe as responsabilidades:
  - `main/` para infraestrutura e lógica do Electron.
  - `src/` para UI e estado.
  - `main/repositories` para persistência.
  - `main/usecases` para regras de domínio.
- Não importe `main` diretamente em `src`.
- Use a API exposta em `preload.js` para comunicação entre renderer e main.
- Prefira tokens Tailwind em vez de valores de cor fixos.

## Comunicação Renderer ↔ Main

#### `preload.js`

Expõe os métodos:

- `scanFolder()`
- `getPreviousImages(params)`
- `getAvailableTags()`
- `getOllamaStatus()`
- `aiScan(model)`
- `getAiScanStatus()`
- `pauseAiScan()`

#### `main/main.js`

Define handlers IPC com `ipcMain.handle`.

## Padrões de dados

- Persistência local em SQLite.
- `photos` armazena `hash`, `filepath`, `filename`, `takeDate`, `size`, `tags`.
- `tags` armazena `name` em lowercase.
- `photoRepository.findPaged()` implementa filtragem por `search` e `tags` usando `LIKE`.

## Deploy e build

- `npm run build`: gera artefatos de produção via Vite.
- `npm run dev`: inicia o servidor de desenvolvimento e o Electron.

## Desenvolvimento rápido

1. Verificar port 5173 livre para o Vite.
2. Atualizar `tailwind.config.js` apenas quando precisar de novos tokens.
3. Manter componentes pequenos e reativos.
4. Usar `useInfiniteScroll.ts` para paginação.

## Boas práticas

- Evite lógica de negócio em componentes.
- Centralize carregamento de dados no `App.vue` ou em composables.
- Use `defineProps` e `defineEmits` com tipos explícitos.
- Garanta foco visível e acessibilidade em elementos interativos.

