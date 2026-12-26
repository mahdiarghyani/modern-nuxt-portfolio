// The banner itself is already hidden in main.css. Its script also adds
// an inline margin to <html>, leaving a blank strip above the page.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    const root = document.documentElement
    const clearBannerGap = () => {
      if (root.style.marginTop === '48px' && document.getElementById('bb-banner-container')) {
        root.style.removeProperty('margin-top')
      }
    }

    clearBannerGap()
    const observer = new MutationObserver(clearBannerGap)
    observer.observe(root, { attributes: true, attributeFilter: ['style'] })
    observer.observe(document.body, { childList: true })
    nuxtApp.vueApp.onUnmount(() => observer.disconnect())
  })
})
