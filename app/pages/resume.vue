<script setup lang="ts">
definePageMeta({
  layout: 'resume',
  scrollToTop: true
})

const route = useRoute()
const isPrintMode = computed(() => route.query.print === 'true')

const { t } = useI18n()
const { resume } = useResumeData()
useHead({
  title: () => `${t('resume.title')} — ${resume.value.basics.name}`,
  meta: [
    { name: 'robots', content: 'noindex' }
  ]
})

// Reset scroll position on mount
onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<template>
  <div>
    <ResumePreview />
    <ResumeDownloadButton :is-print-mode="isPrintMode" />
  </div>
</template>
