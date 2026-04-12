# Documentação de Componentes

## Componentes Atômicos

### PhotoCard.vue
Card individual para exibição de fotos com efeitos hover e tags de IA.

**Props:**
- `imageUrl` (string): URL da imagem
- `imageAlt` (string): Texto alternativo para acessibilidade
- `tags` (string[]): Array de tags de IA
- `metadata` (object, opcional): Dados como data, câmera, ISO, etc.
- `height` ('square' | 'video' | 'tall', opcional): Altura do card

**Exemplo:**
```vue
<PhotoCard
  image-url="https://..."
  image-alt="Photo of beach"
  :tags="['Beach', 'Nature']"
  :metadata="{ date: '14 Sept', camera: 'iPhone 14 Pro' }"
  height="square"
/>
```

### FilterChip.vue
Chip interativo para filtros e seleções com estado controlado.

**Props:**
- `label` (string): Rótulo do chip
- `modelValue` (boolean, opcional): Estado de seleção (v-model)
- `variant` ('primary' | 'secondary', opcional): Variante visual

**Emits:**
- `update:modelValue`: Emitido quando o estado muda

**Exemplo:**
```vue
<FilterChip
  v-model="isSelected"
  label="Beach"
  variant="primary"
/>
```

## Componentes Moleculares

### TopNavBar.vue
Barra de navegação superior com logo, busca, indicador de IA e controles de conta.

**Props:**
- `searchQuery` (string, opcional): Termo de busca atual
- `isAiTaggingActive` (boolean, opcional): Se o tagging AI está ativo

**Emits:**
- `update:searchQuery`: Emitido quando o usuário digita na busca

**Features:**
- Logo with gradient
- Search input com focus ring
- Indicador pulsante de AI tagging
- Botões de memória, notificações e perfil
- Estilo frosted glass com backdrop blur

### SideNavBar.vue
Navegação lateral com items customizáveis, ativa indicando a página atual e botão de upload.

**Props:**
- `activeNav` (string, opcional): ID do item ativo
- `navItems` (NavItem[], opcional): Items de navegação customizados

**Emits:**
- `update:activeNav`: Emitido quando um item é clicado
- `upload-photos`: Emitido quando botão de upload é clicado

**NavItem Interface:**
```typescript
{
  id: string
  label: string
  icon: string
  href?: string
}
```

**Features:**
- Icones com variação FILL ao ativo
- Efeito hover suave
- Botão de upload com gradient
- Responsive com background layer

### GallerySection.vue
Seção agrupada de fotos com header editorial e título da data.

**Props:**
- `title` (string): Título da seção (ex: "September 14, 2023")
- `location` (string, opcional): Localização (ex: "Santorini, Greece")
- `photos` (Photo[]): Array de fotos para exibir

**Photo Interface:**
```typescript
{
  id: string
  imageUrl: string
  imageAlt: string
  tags: string[]
  metadata?: {
    date?: string
    camera?: string
    iso?: string
    aperture?: string
    focal?: string
  }
  height?: 'square' | 'video' | 'tall'
}
```

**Features:**
- Grid editorial com gap automático
- Separador visual (linha)
- Cards responsivos com diferentes dimensões
- Agrupamento por data

## Páginas

### Home.page.vue
Página principal que compõe todos os componentes e gerencia o estado da aplicação.

**Features:**
- Composição de TopNavBar, SideNavBar, e GallerySection
- Gerenciamento de estado local (search, activeNav, viewMode, aiStatus)
- Mock data com fotos de exemplo
- Toggle entre vista Grid/List
- Responsividade completa

**Props:** Nenhuma (é a página raiz)

**Handlers:**
- `handleNavChange()`: Atualiza navegação ativa
- `handleUploadPhotos()`: Handler para upload (a implementar)
- `handleSearchChange()`: Atualiza termo de busca

## Padrões de Desenvolvimento

### TypeScript
Todos os componentes usam `<script setup lang="ts">` com:
- Interfaces/Types para Props
- Interfaces/Types para Emits
- Computed properties tipadas

### Reactivity
- Use `ref()` para valores primitivos reativos
- Use `computed()` para valores derivados
- Use `watch()` apenas para side effects

### Styling
- Use classes do Tailwind dos tokens
- Evite valores hardcoded de cores
- Priorize `text-on-surface` para textos
- Use opacity com `/[number]` para variações

## Próximos Passos

1. **Integração com Backend**: Conectar com API
2. **Composables**: Extração de lógica complexa
3. **Pinia Store**: Estado global se necessário
4. **Testes Unitários**: Com Vitest
5. **Temas**: Suporte para dark mode

## Acessibilidade

Todos os componentes incluem:
- `aria-label` em elementos interativos
- Navegação por teclado (Tab, Enter)
- Focus rings visíveis
- Contraste WCAG AA adequado
