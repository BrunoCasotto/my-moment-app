# Fluxo de IA

## Objetivo

Documentar o caminho técnico do escaneamento de fotos, extração EXIF e geração de tags com Ollama.

## Visão geral

O fluxo de IA é dividido em três etapas principais:

1. leitura e indexação de imagens
2. extração de metadados EXIF
3. geração e persistência de tags via Ollama

## 1. Escaneamento de pasta

O usuário seleciona um diretório e o renderer chama `window.electronAPI.scanFolder()`.
O `main` executa `main/usecases/scanFolder.js` para:

- listar arquivos `.jpg` e `.jpeg`
- ler metadados de arquivo com `fs.statSync`
- extrair EXIF com `exif-parser`
- gerar objetos:
  - `hash`
  - `filename`
  - `filepath`
  - `size`
  - `takeDate`

### Fallback EXIF

Se `DateTimeOriginal` não estiver disponível, o fluxo usa `stats.birthtime`.

## 2. Persistência SQLite

Os dados das imagens são salvos em lote em `photoRepository.saveBatch(photos)`.
O banco de dados mantém as tabelas:

- `photos` (hash, filepath, filename, takeDate, size, tags)
- `tags` (name)

### Consulta de filtro

`photoRepository.findPaged()` aplica filtros SQL:

- busca fulltext simples em `tags LIKE ?`
- filtro por tags com cláusulas OR

## 3. Geração de tags com Ollama

O processo de IA é iniciado pelo renderer através de `electronAPI.aiScan(selectedModel)`.
O `main` recebe o modelo e chama `AiScanUsecase.startScan(model)`.

### fluxo de tagueamento

```text
[Renderer] -> aiScan(model) -> [Main] -> AiScanUsecase.startScan
           -> findNotTagged() -> generateTagsForPhoto(photo)
           -> Ollama /api/generate -> updateTags(hash, tags)
           -> saveTags(tagArray)
```

### Solicitação a Ollama

O payload enviado para `http://localhost:11434/api/generate` contém:

- `model`: modelo selecionado
- `prompt`: prompt de extração de tags
- `images`: [base64Image]
- `stream`: false

### Persistência de tags

Após retorno do modelo:

- o resultado é normalizado e persistido em `photos.tags`
- o conjunto de tags é salvo em `tagsRepository.saveTags(tags)`
- `tags` são gravadas em lowercase para normalização

## Controle de status

O estado do scan pode ser monitorado em tempo real:

- `getAiScanStatus()` retorna `{ isRunning, shouldPause }`
- `pauseAiScan()` interrompe o loop de geração

## Verificação de disponibilidade do Ollama

Antes de iniciar o scan, a aplicação consulta `getOllamaStatus()`:

- valida se o Ollama está disponível
- recupera a lista de modelos disponíveis
- habilita ou oculta controles de IA no UI

## Diagrama de fluxo

```text
[Folder selection] -> scanFolder.js -> photoRepository.saveBatch
                   -> [database]

[AI scan] -> aiScan(model) -> AiScanUsecase -> Ollama API
       -> updateTags -> tagsRepository

[UI] -> getOllamaStatus -> model selector
```