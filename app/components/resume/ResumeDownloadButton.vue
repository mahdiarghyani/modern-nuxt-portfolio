<script setup lang="ts">
interface Props {
  isPrintMode?: boolean
}

defineProps<Props>()

const { isGenerating, downloadPdf } = useResumePdf()
</script>

<template>
  <UButton v-if="!isPrintMode" icon="i-heroicons-arrow-down-tray" size="lg" color="primary" :loading="isGenerating" @click="downloadPdf"
    :aria-label="$t('resume.downloadPdf')" class="fixed top-4 left-4 sm:top-auto sm:left-auto sm:bottom-6 sm:right-6 shadow-lg no-print z-50">
    <span class="hidden sm:inline">{{ $t('resume.downloadPdf') }}</span>
  </UButton>
</template>

<style scoped>
@media print {
  .no-print {
    display: none !important;
  }
}
</style>
