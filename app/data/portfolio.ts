import type { PortfolioData } from '@/types/portfolio.types'

export const portfolio: PortfolioData = {
  profile: {
    name: 'Mahdi Arghyani',
    title: 'Frontend Developer',
    location: 'Tehran, Iran',
    summary:
      'I’m a frontend developer at HalalFund. I use React and Next.js to help investors compare crowdfunding projects, and Vue to build dashboards for finance and customer service teams.',
    bio: 'I work on both sides of crowdfunding, from the screens investors use to compare projects to the tools finance teams use to settle payments. I also build CRM workflows for operators and managers.',
    avatar: '/img/profile.jpg',
    socials: {
      github: 'https://github.com/mahdiarghyani',
      linkedin: 'https://linkedin.com/in/mahdi-arghyani',
      email: 'mahdiarghyani12@gmail.com',
      telegram: 'https://t.me/mahdiarghyani',
      instagram: 'https://www.instagram.com/mahdi.arghyani/',
    },
  },

  mainTools: {
    title: 'Main tools',
    items: [
      { label: 'Vue.js', icon: 'i-logos-vue' },
      { label: 'Nuxt.js', icon: 'i-logos-nuxt-icon' },
      { label: 'TypeScript', icon: 'i-logos-typescript-icon' },
      { label: 'Tailwind CSS', icon: 'i-logos-tailwindcss-icon' },
      { label: 'React', icon: 'i-logos-react' },
      { label: 'Next.js', icon: 'i-logos-nextjs-icon' },
      { label: 'Git/GitHub', icon: 'i-mdi-github' },
    ],
  },

  roles: {
    title: 'Roles',
    items: [
      { label: 'Frontend Developer', icon: 'i-twemoji-laptop' },
      { label: 'Frontend Engineering', icon: 'i-twemoji-artist-palette' },
      { label: 'UI/UX Implementation', icon: 'i-twemoji-sparkles' },
    ],
  },

  experiences: [
    {
      company: 'HalalFund',
      logo: '/img/projects/halalfund.png',
      positions: [
        {
          title: 'Frontend Developer',
          start: 'Dec 2025',
          ongoing: true,
          description: [
            'Built **investor tools** in React and Next.js, including project comparison, an investment calculator and a monthly view of expected payments.',
            'Developed **financial workflows** in Vue and TypeScript for recording guarantees, archiving letters and settling payments across multiple beneficiaries.',
            'Built **CRM** dashboards for managers and integrated call and SMS controls into the operator workspace in a staging environment.',
            'Made project pages and filters discoverable by search engines and added a retry option when an investment agreement fails to load.',
          ],
          icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-react', 'i-logos-nextjs-icon', 'i-logos-vuetifyjs'],
        },
      ],
    },
    {
      company: 'Freelance',
      location: 'Tehran, Iran',
      type: 'Remote',
      positions: [
        {
          title: 'Frontend Developer',
          start: 'Sep 2023',
          ongoing: true,
          description: [
            'Built a reusable component library for **Ideh** and conditional campaign forms for **Insho** with Vue and Nuxt.',
            'Implemented responsive booking and payment screens for **BaMashin** and worked directly with clients on requirements and delivery.',
          ],
          icons: ['i-logos-vue', 'i-logos-nuxt-icon', 'i-logos-typescript-icon', 'i-logos-tailwindcss-icon'],
        },
      ],
    },
  ],

  education: [
    {
      school: 'University of Tehran',
      degree: 'Bachelor of Engineering in Computer Engineering',
      start: '2018',
      end: '2022',
      icons: ['i-material-symbols-school'],
      logo: '/img/ut-logo.png',
    },
  ],



  projects: [
    {
      id: 'investor',
      name: 'HalalFund · Investor Platform',
      description: 'Investors can compare projects, review agreements and select a month on the cash flow chart to see the corresponding payment dates.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'Public',
      links: [{ label: 'Website', to: 'https://halalfund.ir/', icon: 'i-mdi-link' }],
      icons: ['i-logos-react', 'i-logos-nextjs-icon', 'i-logos-typescript-icon'],
    },
    {
      id: 'finance',
      name: 'HalalFund · Finance Admin',
      description: 'Finance staff can link guarantees to projects, archive PDF letters and track payments and supporting documents for each beneficiary.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'Internal',
      icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-vuetifyjs'],
    },
    {
      id: 'crm',
      name: 'HalalFund · CRM Workspace',
      description: 'Operators can review customer history, save notes in progress and schedule the next follow-up without leaving their work queue.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'Internal',
      icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-vuetifyjs'],
    },
    {
      id: 'crm-admin',
      name: 'HalalFund · CRM Analytics',
      description: 'Managers can switch between live activity and historical reports, inspect customers at each funnel stage and export filtered results to Excel.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'Internal',
      icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-vuetifyjs', 'i-logos-chartjs'],
    },
    {
      id: 'ideh',
      name: 'Ideh — Innovating Ideas Platform',
      description: 'A workspace for evaluating business ideas and researching market demand.',
      thumbnail: '/img/projects/ideh.png',
      status: 'Active',
      opensource: false,
      links: [{ label: 'Website', to: 'https://ideh.app/', icon: 'i-mdi-link' }],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue'],
    },
    {
      id: 'insho',
      name: 'Insho Advertising Marketplace',
      description:
        'A marketplace where agencies publish campaign briefs and creators submit proposals.',
      thumbnail: '/img/projects/insho.png',
      status: 'Active',
      opensource: false,
      links: [{ label: 'Website', to: 'https://insho.app/', icon: 'i-mdi-link' }],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue', 'i-logos-tailwindcss-icon'],
    },
    {
      id: 'bamashin',
      name: 'BaMashin Mobility Rentals',
      description:
        'Rental platform for booking cars, boats, helicopters, vans, bikes, and more across Iran.',
      thumbnail: '/img/projects/bamashin.png',
      status: 'Active',
      opensource: false,
      links: [{ label: 'Website', to: 'https://bamashin.net/', icon: 'i-mdi-link' }],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue'],
    },
    {
      id: 'portfolio',
      name: 'Personal Portfolio',
      description: 'A bilingual Nuxt 4 portfolio with right-to-left layouts, a blog and printable résumés in English and Persian.',
      status: 'Active',
      opensource: true,
      links: [
        {
          label: 'GitHub',
          to: 'https://github.com/mahdiarghyani/modern-nuxt-portfolio',
          icon: 'i-mdi-github',
        },
      ],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue', 'i-logos-typescript-icon', 'i-logos-tailwindcss-icon'],
    },
  ],
}
