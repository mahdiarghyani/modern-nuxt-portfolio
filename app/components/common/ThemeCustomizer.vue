<template>
  <ClientOnly>
    <UPopover v-model:open="isOpen" :teleport="true" :popper="{ strategy: 'fixed', placement: 'bottom-end', offset: 8 }"
      :ui="{ content: 'z-[120]' }">
      <template #default>
        <UButton variant="soft" color="primary" square :icon="triggerIcon" :aria-label="$t('theme.customizer')"
          class="transition-colors duration-200 cursor-pointer" />
      </template>

      <template #content>
        <div class="p-3 w-80 max-w-[calc(100vw-1rem)] md:w-96 lg:w-[18rem] space-y-3">
          <div class="text-sm font-medium">{{ $t('theme.customizer') }}</div>

          <div>
            <div class="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {{ $t('nav.theme') }}
            </div>
            <div class="flex items-center gap-2">
              <UTooltip :text="$t('theme.mode.system')">
                <UButton :color="isModeActive('system') ? 'primary' : 'neutral'" variant="soft" size="sm" square :class="isModeActive('system')
                    ? 'ring-1 ring-primary-400/40 bg-primary-500/10 dark:bg-primary-400/10'
                    : ''
                  " icon="i-twemoji-desktop-computer" :aria-label="$t('theme.mode.system')"
                  @click="setMode('system')" />
              </UTooltip>

              <UTooltip :text="$t('theme.mode.light')">
                <UButton :color="isModeActive('light') ? 'primary' : 'neutral'" variant="soft" size="sm" square :class="isModeActive('light')
                    ? 'ring-1 ring-primary-400/40 bg-primary-500/10 dark:bg-primary-400/10'
                    : ''
                  " icon="i-twemoji-sun" :aria-label="$t('theme.mode.light')" @click="setMode('light')" />
              </UTooltip>

              <UTooltip :text="$t('theme.mode.dark')">
                <UButton :color="isModeActive('dark') ? 'primary' : 'neutral'" variant="soft" size="sm" square :class="isModeActive('dark')
                    ? 'ring-1 ring-primary-400/40 bg-primary-500/10 dark:bg-primary-400/10'
                    : ''
                  " icon="i-twemoji-crescent-moon" :aria-label="$t('theme.mode.dark')" @click="setMode('dark')" />
              </UTooltip>
            </div>
          </div>

          <div>
            <div class="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {{ $t('theme.primary.label') }}
            </div>
            <div class="grid grid-cols-3 gap-2">
              <UButton v-for="p in primaryOptions" :key="p" :color="isPrimaryActive(p) ? 'primary' : 'neutral'"
                variant="soft" size="sm" :class="[
                  'justify-start',
                  isPrimaryActive(p)
                    ? 'ring-1 ring-primary-400/40 bg-primary-500/10 dark:bg-primary-400/10'
                    : '',
                ]" :aria-label="`${$t('theme.primary.label')} ${$t(`theme.colors.${p}`)}`" @click="setPrimary(p)">
                <span class="inline-flex items-center gap-2">
                  <span class="size-3 rounded-full" :class="colorClassMap[p]" />
                  <span class="text-xs capitalize">{{ $t(`theme.colors.${p}`) }}</span>
                </span>
              </UButton>
            </div>
          </div>
        </div>
      </template>
    </UPopover>
  </ClientOnly>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const appConfig = useAppConfig()
const isOpen = ref(false)

const triggerIcon = computed(() => 'i-twemoji-artist-palette')

type Mode = 'system' | 'light' | 'dark'
const isModeActive = (m: Mode) => (colorMode.preference as Mode) === m
const setMode = (m: Mode) => {
  colorMode.preference = m
}

const primaryOptions = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const
type PrimaryColor = (typeof primaryOptions)[number]

const STORAGE_KEY = 'ui:primary'

const colorClassMap: Record<PrimaryColor, string> = {
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  amber: 'bg-amber-500',
  yellow: 'bg-yellow-500',
  lime: 'bg-lime-500',
  green: 'bg-green-500',
  emerald: 'bg-emerald-500',
  teal: 'bg-teal-500',
  cyan: 'bg-cyan-500',
  sky: 'bg-sky-500',
  blue: 'bg-blue-500',
  indigo: 'bg-indigo-500',
  violet: 'bg-violet-500',
  purple: 'bg-purple-500',
  fuchsia: 'bg-fuchsia-500',
  pink: 'bg-pink-500',
  rose: 'bg-rose-500',
}

const setPrimary = (p: PrimaryColor) => {
  // Update both shortcuts supported by Nuxt UI
  ; (appConfig.ui as any).primary = p
    ; (appConfig.ui as any).colors = {
      ...((appConfig.ui as any).colors || {}),
      primary: p,
    }
  if (import.meta.client) {
    localStorage.setItem(STORAGE_KEY, p)
  }
}

onMounted(() => {
  if (import.meta.client) {
    const saved = localStorage.getItem(STORAGE_KEY) as PrimaryColor | null
    if (saved && primaryOptions.includes(saved)) {
      setPrimary(saved)
    }
  }
})

const isPrimaryActive = (p: PrimaryColor) =>
  (appConfig.ui as any)?.primary === p || (appConfig.ui as any)?.colors?.primary === p
</script>
