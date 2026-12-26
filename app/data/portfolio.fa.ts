import type { PortfolioData } from '@/types/portfolio.types'

export default {
  profile: {
    name: 'مهدی ارغیانی',
    title: 'توسعه‌دهنده فرانت‌اند',
    location: 'تهران، ایران',
    summary:
      'در حلال‌فاند توسعه‌دهندهٔ فرانت‌اند هستم. با React و Next.js ابزارهای مقایسه و انتخاب طرح‌های سرمایه‌گذاری را می‌سازم و با Vue پنل‌های مالی و ارتباط با مشتری را توسعه می‌دهم.',
    bio: 'در حلال‌فاند روی هر دو سمت تأمین مالی جمعی کار می‌کنم، از مقایسهٔ طرح‌ها برای سرمایه‌گذار تا تسویهٔ پرداخت‌ها برای تیم مالی. توسعهٔ ابزارهای پیگیری مشتری و گزارش‌گیری مدیران هم بخشی از کارم است.',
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
    title: 'ابزارهای اصلی',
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
    title: 'نقش‌ها',
    items: [
      { label: 'توسعه‌دهنده فرانت‌اند', icon: 'i-twemoji-laptop' },
      { label: 'مهندسی فرانت‌اند', icon: 'i-twemoji-artist-palette' },
      { label: 'پیاده‌سازی UI/UX', icon: 'i-twemoji-sparkles' },
    ],
  },

  experiences: [
    {
      company: 'حلال‌فاند',
      logo: '/img/projects/halalfund.png',
      positions: [
        {
          title: 'توسعه‌دهندهٔ فرانت‌اند',
          start: 'دی ۱۴۰۴',
          ongoing: true,
          description: [
            'برای **سرمایه‌گذاران** با React و Next.js امکان مقایسهٔ طرح‌ها، محاسبهٔ مبلغ سرمایه‌گذاری و بررسی دریافتی‌های ماهانه را پیاده‌سازی کردم.',
            'برای **تیم مالی** با Vue و TypeScript فرایند ثبت ضمانت‌نامه، بایگانی نامه‌ها و تسویه بین چند ذی‌نفع را توسعه دادم.',
            'در **CRM** داشبورد عملکرد تیم را برای مدیران ساختم و در محیط آزمایشی، تماس و ارسال پیامک را به پنل کارشناسان متصل کردم.',
            'صفحات طرح‌ها و فیلترها را برای موتورهای جست‌وجو قابل دسترس کردم و امکان بارگذاری دوبارهٔ قرارداد را پس از خطا فراهم کردم.',
          ],
          icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-react', 'i-logos-nextjs-icon', 'i-logos-vuetifyjs'],
        },
      ],
    },
    {
      company: 'فریلنسر',
      location: 'تهران، ایران',
      type: 'دورکاری',
      positions: [
        {
          title: 'توسعه‌دهنده فرانت‌اند',
          start: 'شهریور ۱۴۰۲',
          ongoing: true,
          description: [
            'با Vue و Nuxt برای **ایده** کتابخانهٔ کامپوننت و برای **اینشو** فرم‌های ثبت کمپین با فیلدهای شرطی ساختم.',
            'در **باماشین** رابط رزرو و پرداخت را برای موبایل و دسکتاپ پیاده‌سازی کردم. نیازمندی‌ها و مراحل تحویل را مستقیم با کارفرما هماهنگ می‌کردم.',
          ],
          icons: ['i-logos-vue', 'i-logos-nuxt-icon', 'i-logos-typescript-icon', 'i-logos-tailwindcss-icon'],
        },
      ],
    },
  ],

  education: [
    {
      school: 'دانشگاه تهران',
      degree: 'کارشناسی مهندسی کامپیوتر',
      start: '۲۰۱۸',
      end: '۲۰۲۲',
      icons: ['i-material-symbols-school'],
      logo: '/img/ut-logo.png',
    },
  ],

  projects: [
    {
      id: 'investor',
      name: 'حلال‌فاند | سامانهٔ سرمایه‌گذاری',
      description: 'سرمایه‌گذار می‌تواند طرح‌ها را مقایسه کند، قرارداد را بخواند و با انتخاب هر ماه روی نمودار جریان نقدی، تاریخ دریافتی‌های همان ماه را ببیند.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'عمومی',
      links: [{ label: 'وب‌سایت', to: 'https://halalfund.ir/', icon: 'i-mdi-link' }],
      icons: ['i-logos-react', 'i-logos-nextjs-icon', 'i-logos-typescript-icon'],
    },
    {
      id: 'finance',
      name: 'حلال‌فاند | پنل عملیات مالی',
      description: 'تیم مالی می‌تواند ضمانت‌نامه را به طرح مرتبط کند، نسخهٔ PDF نامه‌ها را بایگانی کند و پرداخت‌ها و مدارک هر ذی‌نفع را جداگانه ببیند.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'داخلی',
      icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-vuetifyjs'],
    },
    {
      id: 'crm',
      name: 'حلال‌فاند | پنل کارشناسان CRM',
      description: 'کارشناس بدون خروج از صف کارها، سابقهٔ مشتری را مرور می‌کند، پیش‌نویس یادداشت را ذخیره می‌کند و زمان پیگیری بعدی را تعیین می‌کند.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'داخلی',
      icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-vuetifyjs'],
    },
    {
      id: 'crm-admin',
      name: 'حلال‌فاند | پنل مدیریت CRM',
      description: 'مدیران می‌توانند فعالیت جاری و گزارش‌های دوره‌ای را جداگانه ببینند، مشتریان هر مرحله از قیف را بررسی کنند و از نتایج فیلترشده خروجی اکسل بگیرند.',
      thumbnail: '/img/projects/halalfund.png',
      status: 'داخلی',
      icons: ['i-logos-vue', 'i-logos-typescript-icon', 'i-logos-vuetifyjs', 'i-logos-chartjs'],
    },
    {
      id: 'ideh',
      name: 'ایده | ارزیابی ایده‌ها',
      description: 'ابزاری برای ارزیابی ایده‌های کسب‌وکار و بررسی وضعیت بازار.',
      thumbnail: '/img/projects/ideh.png',
      status: 'فعال',
      opensource: false,
      links: [{ label: 'وب‌سایت', to: 'https://ideh.app/', icon: 'i-mdi-link' }],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue'],
    },
    {
      id: 'insho',
      name: 'اینشو | بازار تبلیغات',
      description: 'بازاری برای همکاری آژانس‌های تبلیغاتی و تولیدکنندگان محتوا در اجرای کمپین‌ها.',
      thumbnail: '/img/projects/insho.png',
      status: 'فعال',
      opensource: false,
      links: [{ label: 'وب‌سایت', to: 'https://insho.app/', icon: 'i-mdi-link' }],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue', 'i-logos-tailwindcss-icon'],
    },
    {
      id: 'bamashin',
      name: 'باماشین | اجارهٔ وسایل نقلیه',
      description: 'پلتفرم اجاره برای رزرو خودرو، قایق، هلیکوپتر، ون، دوچرخه و موارد دیگر در سراسر ایران.',
      thumbnail: '/img/projects/bamashin.png',
      status: 'فعال',
      opensource: false,
      links: [{ label: 'وب‌سایت', to: 'https://bamashin.net/', icon: 'i-mdi-link' }],
      icons: ['i-logos-nuxt-icon', 'i-logos-vue'],
    },
    {
      id: 'portfolio',
      name: 'وب‌سایت شخصی',
      description: 'وب‌سایت دوزبانه با Nuxt 4، پشتیبانی از چیدمان راست‌به‌چپ، وبلاگ و خروجی PDF رزومه به دو زبان.',
      status: 'فعال',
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
} satisfies PortfolioData
