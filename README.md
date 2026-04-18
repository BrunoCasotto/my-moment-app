# My Moments - The Digital Curator

My Moments é um aplicativo desktop de curadoria de fotos que transforma coleções desorganizadas em um catálogo visual profissional. Com layout inspirado em aplicativos de gerenciamento de fotos, ele usa IA para gerar tags, agrupar momentos por data e apresentar as imagens em um grid editorial responsivo.

## 📸 Fotos de exemplo

![Layout de exemplo - Galeria organizada](docs/my_moments_before_tag.png)
*Interface inicial com seleção de fotos, navegação lateral e cards em grid.*

![Layout de exemplo - Fotos com tags de IA](docs/my_moments_after_tag.png)
*Exibição profissional de fotos com tags automáticas e organização por momento.*

## 🎯 Características

- **Layout Inspirado no Google Photos**: Interface editorial com grid assimétrico e responsivo
- **Agrupamento Inteligente**: Agrupa fotos por dia, mês ou ano
- **Tags de IA**: Sistema automático de identificação de conteúdo (Pessoa, Mulher, Paisagem, etc.)
- **Design Premium com Tailwind CSS**: Seguindo a especificação "The Digital Curator"
- **Built-in Vue 3 + TypeScript**: Componentes modernos com type safety

## 📁 Estrutura do Projeto

```
src/
├── components/              # Componentes reutilizáveis
│   ├── TopNavBar.vue       # Barra de navegação superior
│   ├── SideNavBar.vue      # Navegação lateral
│   ├── PhotoCard.vue       # Card individual de fotos
│   ├── GallerySection.vue  # Seção agrupada de fotos
│   └── FilterChip.vue      # Chip de filtro
├── pages/                   # Páginas da aplicação
│   └── Home.page.vue       # Página principal
├── App.vue                 # Componente raiz
├── main.js                 # Entry point Electron
├── renderer.js             # Entry point Renderer
├── preload.js              # Preload script
├── index.css               # Estilos globais + Tailwind
└── vite-env.d.ts          # Type definitions Vue

docs/
├── DESIGN.md              # Especificação de design
└── example.html           # Exemplo HTML de referência

tsconfig.json              # Configuração TypeScript
tailwind.config.js         # Configuração Tailwind CSS
postcss.config.js          # Configuração PostCSS
```

## 🚀 Instalação e Setup

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Passos de Instalação

1. Clone este repositório:
```bash
git clone <repository-url>
cd photo_organizer
```

2. Instale as dependências:
```bash
//WSL env
npm install --platform=win32
npm_config_platform=win32 npm install
npm run make -- --platform=win32

npm install
```

3. Inicie o aplicativo em modo de desenvolvimento:
```bash
npm start
```

## 🛠️ Scripts Disponíveis

- `npm start` - Inicia a aplicação em modo desenvolvimento
- `npm package` - Empacota a aplicação para distribuição
- `npm make` - Cria instaladores para diferentes plataformas
- `npm lint` - Executa linting (não configurado ainda)

## 🎨 Design System - The Digital Curator

O projeto segue as especificações de design definidas em `docs/DESIGN.md`:

### Cores
- **Primary**: #0058bc (Azul Google)
- **Secondary**: #006a2b (Verde)
- **Surface Colors**: Sistema de camadas para profundidade
- **Tipografia**: Plus Jakarta Sans (headlines) + Inter (body)

### Princípios
- ✅ **Sem Linhas**: Separação através de mudanças de cor
- ✅ **Vidro Fosco**: Efeito de transparência com blur
- ✅ **Assimetria Editorial**: Grid dinâmico com dimensões variadas
- ✅ **Acessibilidade**: Suporte ARIA e navegação por teclado

## 📦 Dependências Principais

- **Electron**: Framework desktop
- **Vue 3**: Framework UI com Composition API
- **Tailwind CSS**: Utilitários CSS para estilização
- **TypeScript**: Type safety para JavaScript
- **Vite**: Build tool rápido
- **PostCSS**: Processador de CSS

## 🔜 TODO

- [x] Integração com banco de dados (better-sqlite3)
- [ ] Upload de fotos
- [x] Processamento e análise de imagens com IA
- [ ] Sistema de tags avançado
- [x] Busca e filtros
- [ ] Modo escuro (dark mode)
- [ ] Testes unitários

## 📝 Notas de Desenvolvimento

### Componentes Vue
Todos os componentes usam:
- `<script setup lang="ts">` para melhor performance e readabilidade
- Props com tipagem TypeScript via `defineProps<T>()`
- Emits com tipagem via `defineEmits<T>()`
- Composables customizados para lógica compartilhada

### Styling
- Todas as cores usam tokens do Tailwind config
- Nenhum valor "hardcoded" de cores/spacing
- Priorizar `text-*` para textos em vez de `text-[color]`

## 📄 Licença

MIT