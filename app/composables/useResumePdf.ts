export function useResumePdf() {
  const { getPdfFilename } = useResumeData()
  const { locale, t } = useI18n()
  const toast = useToast()
  const isGenerating = ref(false)

  // Load only the requested language, on demand. Refresh with pnpm resume:export.
  async function downloadPdf() {
    if (isGenerating.value) return
    isGenerating.value = true
    try {
      const filename = getPdfFilename()
      const module = locale.value === 'fa'
        ? await import('~/assets/resume-files/mahdi-arghyani-fa.pdf?inline')
        : await import('~/assets/resume-files/mahdi-arghyani-en.pdf?inline')
      const link = document.createElement('a')
      link.href = module.default
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      toast.add({ title: t('resume.downloadFailed'), color: 'error' })
    } finally {
      isGenerating.value = false
    }
  }

  return { isGenerating, downloadPdf }
}
