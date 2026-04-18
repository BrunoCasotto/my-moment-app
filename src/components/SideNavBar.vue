<script setup lang="ts">
import { computed } from 'vue'

export interface NavItem {
  id: string
  label: string
  icon: string
  href?: string
}

export interface Props {
  activeNav?: string
  navItems?: NavItem[]
}

export interface Emits {
  'update:activeNav': [value: string]
  'update:selectedFolder': [value: string]
}

const props = withDefaults(defineProps<Props>(), {
  activeNav: 'home',
})

const emit = defineEmits<Emits>()

// Items de navegação padrão
const defaultNavItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'day', label: 'Day', icon: 'calendar_view_day' },
  { id: 'month', label: 'Month', icon: 'calendar_view_month' },
  { id: 'year', label: 'Year', icon: 'calendar_today' },
  { id: 'tags', label: 'Tags', icon: 'sell' },
]


const handleSelectFolder = async () => {
  const selectedFolder = await window.electronAPI.scanFolder()
  emit('update:selectedFolder', selectedFolder)
}

const navItems = computed(() => props.navItems || defaultNavItems)

const isNavActive = (itemId: string) => props.activeNav === itemId

const handleNavClick = (itemId: string) => {
  emit('update:activeNav', itemId)
}

</script>

<template>
  <!-- SideNavBar -->
  <aside
    class="fixed left-0 top-0 h-full flex flex-col pt-20 pb-8 px-4 bg-slate-100 dark:bg-slate-950 w-64 z-40 transition-all duration-300 ease-in-out"
  >
    <!-- Header Section -->
    <div class="mb-8 px-4">
      <h2 class="font-headline font-bold text-lg text-on-surface">Library</h2>
      <p class="text-xs text-on-surface-variant">Personal gallery</p>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 space-y-1">
      <button
        v-for="item in navItems"
        :key="item.id"
        @click="handleNavClick(item.id)"
        :class="[
          'w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-300',
          isNavActive(item.id)
            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800',
        ]"
      >
        <span
          class="material-symbols-outlined"
          :style="{
            fontVariationSettings: isNavActive(item.id) ? `'FILL' 1` : 'initial',
          }"
        >
          {{ item.icon }}
        </span>
        {{ item.label }}
      </button>
    </nav>

    <!-- Upload Photos Button -->
    <div class="mt-auto px-2">
      <button
        @click="handleSelectFolder"
        class="w-full py-3 px-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-primary to-primary-container text-white font-semibold text-sm shadow-elevation-1 hover:scale-[1.02] active:scale-95 transition-all"
      >
      <span class="material-symbols-outlined text-lg"> add_a_photo </span>
        Select folder
      </button>
    </div>
  </aside>
</template>
