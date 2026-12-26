import type { PortfolioData } from '~/types/portfolio.types'
import type { ResumeProject } from '~/types/resume'

const technologies: Record<string, string> = {
  'i-logos-vue': 'Vue.js',
  'i-logos-nuxt-icon': 'Nuxt.js',
  'i-logos-react': 'React',
  'i-logos-nextjs-icon': 'Next.js',
  'i-logos-typescript-icon': 'TypeScript',
  'i-logos-vuetifyjs': 'Vuetify',
  'i-logos-chartjs': 'Chart.js',
  'i-logos-tailwindcss-icon': 'Tailwind CSS',
}

export function resumeProjects(portfolio: PortfolioData): ResumeProject[] {
  return portfolio.projects.map(project => ({
    name: project.name,
    description: project.description,
    url: project.links?.[0]?.to,
    highlights: [],
    keywords: (project.icons ?? []).flatMap(icon => technologies[icon] ?? []),
    roles: [portfolio.profile.title],
    type: 'application',
  }))
}
