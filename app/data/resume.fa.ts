import portfolio from './portfolio.fa'
import { resumeProjects } from './resumeProjects'
import type { Resume } from '~/types/resume'

export const resumeData: Resume = {
  basics: {
    name: 'مهدی ارغیانی',
    label: 'توسعه‌دهندهٔ فرانت‌اند | Vue.js · Nuxt.js · React · Next.js · TypeScript',
    image: '/img/profile.jpg',
    email: portfolio.profile.socials.email!,
    phone: '0915 430 9058',
    url: 'https://mahdiarghyani.vercel.app',
    location: {
      city: 'تهران',
      country: 'ایران',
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
      'توسعه‌دهندهٔ فرانت‌اند با **بیش از ۳ سال تجربه** در ساخت برنامه‌های تحت وب. در **حلال‌فاند** روی سامانهٔ تأمین مالی جمعی و ابزارهای تیم‌های مالی و ارتباط با مشتری برای مدیریت پرداخت‌ها و پیگیری درخواست‌های سرمایه‌گذاران کار می‌کنم.',
  },

  work: [
    {
      company: 'حلال‌فاند',
      position: 'توسعه‌دهندهٔ فرانت‌اند',
      startDate: '۱۴۰۴-۱۰',
      highlights: [
        'با **Next.js** امکان مقایسهٔ طرح‌ها و پیش‌نمایش قرارداد را ساختم و نمودار جریان نقدی را به تقویم دریافتی‌ها متصل کردم.',
        'داده‌های ساختاریافته را به صفحهٔ طرح‌ها اضافه کردم و مدیریت اشتراک اعلان‌های مرورگر را پیاده‌سازی کردم.',
        'در پنل مالی با **Vue** فرایند درخواست ضمانت‌نامه، بایگانی PDF و ثبت تسویه برای چند ذی‌نفع را توسعه دادم.',
        'در **CRM** امکان بازیابی پیش‌نویس و مرور سابقهٔ مشتری را اضافه کردم تا کارشناس بتواند پیگیری نیمه‌تمام را ادامه دهد.',
        'در پنل مدیریت، امکان بررسی عملکرد تیم، مشاهدهٔ مشتریان هر مرحله از قیف و دریافت خروجی اکسل را فراهم کردم.',
      ],
    },
    {
      company: 'فریلنسر',
      position: 'توسعه‌دهنده فرانت‌اند (دورکاری)',
      location: 'تهران، ایران',
      startDate: '۱۴۰۲-۰۶',
      highlights: [
        'برای **ایده** کامپوننت‌های قابل استفادهٔ مجدد و برای **اینشو** فرم‌های ثبت کمپین با فیلدهای شرطی ساختم.',
        'در **باماشین** فرایند رزرو را برای موبایل و دسکتاپ پیاده‌سازی و به درگاه پرداخت متصل کردم.',
      ],
    },
  ],

  education: [
    {
      institution: 'دانشگاه تهران',
      area: 'مهندسی کامپیوتر',
      studyType: 'کارشناسی',
      startDate: '۱۳۹۷-۰۶',
      endDate: '۱۴۰۱-۰۳',
      courses: [
        'معماری نرم‌افزار',
        'ساختمان داده و الگوریتم',
        'توسعه وب',
        'سیستم‌های پایگاه داده',
      ],
    },
  ],

  skills: [
    { name: 'فرانت‌اند', keywords: ['Vue 3', 'Nuxt', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { name: 'رابط کاربری و مدیریت وضعیت', keywords: ['Vuetify', 'Nuxt UI', 'Tailwind CSS', 'Vuex', 'Pinia', 'Chart.js'] },
    { name: 'توسعهٔ وب', keywords: ['REST APIs', 'SSR', 'i18n', 'RTL', 'Web Push', 'سئوی فنی'] },
    { name: 'ابزارها و آزمون', keywords: ['Git', 'Vite', 'Playwright', 'Chrome DevTools', 'Codex', 'MCP'] },
  ],

  languages: [
    {
      language: 'فارسی',
      fluency: 'زبان مادری',
    },
    {
      language: 'انگلیسی',
      fluency: 'بالاتر از متوسط',
    },
  ],

  certificates: [],

  projects: resumeProjects(portfolio),
}
