import { mkdir, writeFile } from 'node:fs/promises'

// Run after resume edits with the local Nuxt server running, e.g. pnpm resume:export 5186
const port = Number(process.argv[2] ?? process.env.PORT ?? 3000)
const downloads = []
for (const locale of ['fa', 'en']) {
  const response = await fetch(`http://127.0.0.1:${port}/api/resume/pdf?locale=${locale}`)
  const pdf = Buffer.from(await response.arrayBuffer())
  if (response.status !== 200 || pdf.subarray(0, 5).toString() !== '%PDF-' ||
      !pdf.subarray(-128).includes('%%EOF')) {
    throw new Error(`Invalid ${locale} PDF (HTTP ${response.status}). No files replaced.`)
  }
  downloads.push({ locale, pdf })
}

await mkdir('app/assets/resume-files', { recursive: true })
for (const { locale, pdf } of downloads) {
  const file = `app/assets/resume-files/mahdi-arghyani-${locale}.pdf`
  await writeFile(file, pdf)
  console.log(`Review ${file} before publishing.`)
}
