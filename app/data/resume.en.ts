import portfolio from './portfolio.en'
import { resumeProjects } from './resumeProjects'
import type { Resume } from '~/types/resume'

export const resumeData: Resume = {
  basics: {
    name: 'Mahdi Arghyani',
    label: 'Frontend Developer | Vue.js · Nuxt.js · React · Next.js · TypeScript',
    image: '/img/profile.jpg',
    email: portfolio.profile.socials.email!,
    phone: '+98 915 430 9058',
    url: 'https://mahdiarghyani.vercel.app',
    location: {
      city: 'Tehran',
      country: 'Iran',
    },
    profiles: [
      {
        network: 'LinkedIn',
        url: portfolio.profile.socials.linkedin!,
        icon: 'i-mdi-linkedin',
      },
      {
        network: 'GitHub',
        url: 'https://github.com/mahdiarghyani',
        icon: 'i-mdi-github',
      },
      {
        network: 'Portfolio',
        url: 'https://mahdiarghyani.vercel.app',
        icon: 'i-mdi-web',
      },
    ],
    summary:
      'Frontend developer with **3+ years** of experience building web applications. At **HalalFund**, I work on the crowdfunding platform and the tools finance and customer service teams use to manage payments and follow up with investors.',
  },

  work: [
    {
      company: 'HalalFund',
      position: 'Frontend Developer',
      startDate: '2025-12',
      highlights: [
        'Built project comparison and agreement preview screens in **Next.js** and linked the monthly cash flow chart to the investor’s payment calendar.',
        'Added structured data to public project pages and implemented Web Push subscription handling.',
        'Developed **Vue** workflows to issue guarantee requests, archive PDFs and record settlements across multiple beneficiaries.',
        'Added draft recovery and customer history to the **CRM** workspace so operators can resume interrupted follow-ups.',
        'Built management reports with filters for team performance, customer-level funnel details and matching Excel exports.',
      ],
    },
    {
      company: 'Freelance',
      position: 'Frontend Developer (Remote)',
      location: 'Tehran, Iran',
      startDate: '2023-09',
      highlights: [
        'Built reusable Vue components for **Ideh** and schema-driven campaign forms with conditional fields for **Insho**.',
        'Implemented mobile and desktop booking flows and integrated payments for **BaMashin**.',
      ],
    },
  ],

  education: [
    {
      institution: 'University of Tehran',
      area: 'Computer Engineering',
      studyType: 'Bachelor of Engineering',
      startDate: '2018-09',
      endDate: '2022-06',
      courses: [
        'Software Architecture',
        'Data Structures & Algorithms',
        'Web Development',
        'Database Systems',
      ],
    },
  ],

  skills: [
    { name: 'Frontend', keywords: ['Vue 3', 'Nuxt', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { name: 'UI & state', keywords: ['Vuetify', 'Nuxt UI', 'Tailwind CSS', 'Vuex', 'Pinia', 'Chart.js'] },
    { name: 'Web platform', keywords: ['REST APIs', 'SSR', 'i18n', 'RTL', 'Web Push', 'Technical SEO'] },
    { name: 'Tools & testing', keywords: ['Git', 'Vite', 'Playwright', 'Chrome DevTools', 'Codex', 'MCP'] },
  ],

  languages: [
    {
      language: 'Persian',
      fluency: 'Native',
    },
    {
      language: 'English',
      fluency: 'Upper-Intermediate',
    },
  ],

  certificates: [],

  projects: resumeProjects(portfolio),
}
