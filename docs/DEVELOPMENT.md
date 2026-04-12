# Guia Rápido de Desenvolvimento

## 🚀 Iniciando

### Primeiro setup
```bash
npm install
npm start
```

O aplicativo abrirá em modo desenvolvimento com DevTools habilitado.

### Estrutura de pastas criada
```
✅ src/components/       # Componentes reutilizáveis
✅ src/pages/            # Páginas (Home.page.vue)
✅ src/index.css         # Estilos com Tailwind
✅ tailwind.config.js    # Configuração com tokens de design
✅ tsconfig.json         # Suporte TypeScript
```

## 📝 Criando Novos Componentes

### Template Básico para Componente Atômico
```vue
<script setup lang="ts">
export interface Props {
  // Defina suas props aqui
  label: string
}

defineProps<Props>()
</script>

<template>
  <div class="bg-surface-container-lowest rounded-xl p-4">
    <!-- Conteúdo -->
  </div>
</template>
```

### Usando TypeScript com Emits
```vue
<script setup lang="ts">
export interface Emits {
  'action-clicked': [data: string]
}

const emit = defineEmits<Emits>()

const handleClick = () => {
  emit('action-clicked', 'some-data')
}
</script>
```

## 🎨 Paleta de Cores Disponíveis

Todas as cores estão em `tailwind.config.js`:

**Primárias:**
- `text-primary` - Azul #0058bc
- `bg-surface` - Off-white #f5f6f7
- `text-on-surface` - Cinza escuro #2c2f30

**Secundárias:**
- `bg-secondary-container` - Verde claro
- `bg-tertiary` - Vermelho (destructive actions)

**Superfícies:**
- `bg-surface-container-lowest` - Branca (cards)
- `bg-surface-container-low` - Cinza clara (sidebar)
- `bg-surface-container-high` - Cinza media (borders)

## ✅ Checklist de Boas Práticas

Ao criar componentes:

- [ ] Use `<script setup lang="ts">` 
- [ ] Defina interfaces para Props
- [ ] Defina interfaces para Emits
- [ ] Use apenas tokens de cor (sem hardcode)
- [ ] Adicione aria-labels em interativos
- [ ] Documente as Props com comentários JSDoc
- [ ] Considere responsividade
- [ ] Teste hover/focus states

## 🔍 Tipography

**Headlines (Plus Jakarta Sans):**
- `font-headline text-5xl font-extrabold` - Display
- `font-headline text-2xl font-bold` - Headlines

**Body (Inter):**
- `font-body text-sm` - Body text
- `font-label text-xs` - Labels e metadata

## 🎯 Próximo Passo: Upload de Fotos

O handler `@upload-photos` em SideNavBar está pronto para integração:

```vue
const handleUploadPhotos = () => {
  // TODO: Implementar seleção de arquivo
  // TODO: Validar extensão (jpg, png, webp, heic)
  // TODO: Enviar para backend
  console.log('Upload photos clicked')
}
```

## 🐛 Troubleshooting

**Tailwind não está aplicando:**
- Verifique se `import './index.css'` está em `renderer.js`
- Limpe a pasta `.vite/` e reinicie

**TypeScript não reconhece tipos:**
- Verifique se `tsconfig.json` está configurado
- Reinicie o servidor

**Dark mode não funciona:**
- Configure manualmente adicionando `dark:` classes
- Implementação completa de dark mode será feita depois

## 📚 Recursos Úteis

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vue 3 Docs](https://vuejs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Electron Docs](https://www.electronjs.org/docs)
