export type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

export const PAGE_SEO = {
  home: {
    title: "نرم‌افزار مدیریت مشاوره کنکور",
    description:
      "GeekTest به مشاوران و مؤسسات کنکوری کمک می‌کند برنامه مطالعاتی بسازند، مطالعه روزانه دانش‌آموز را پیگیری کنند و گزارش پیشرفت ارائه دهند.",
    path: "/",
  },
  pricing: {
    title: "تعرفه نرم‌افزار مشاوره کنکور",
    description:
      "پلن‌های GeekTest برای مشاور کنکور، دانش‌آموز کنکوری و مؤسسات آموزشی را مقایسه کنید.",
    path: "/pricing",
  },
  faq: {
    title: "سؤالات متداول مشاوره کنکور",
    description:
      "پاسخ پرسش‌های رایج درباره برنامه‌ریزی کنکور، پیگیری دانش‌آموز و استفاده از پنل مشاور و مؤسسه در GeekTest.",
    path: "/faq",
  },
  contact: {
    title: "تماس با ما",
    description:
      "برای دریافت دموی نرم‌افزار مشاوره کنکور GeekTest یا راه‌اندازی پنل مؤسسه با ما در ارتباط باشید.",
    path: "/contact",
  },
  forAdvisors: {
    title: "پنل مشاور کنکور",
    description:
      "ساخت برنامه مطالعاتی، مدیریت دانش‌آموزان کنکوری، مشاهده گزارش مطالعه و پیگیری دقیق عملکرد در پنل مشاور GeekTest.",
    path: "/for-advisors",
  },
  forStudents: {
    title: "پنل دانش‌آموز کنکوری",
    description:
      "برنامه روزانه کنکور، ثبت گزارش مطالعه و پیگیری پیشرفت تحصیلی در پنل دانش‌آموز GeekTest.",
    path: "/for-students",
  },
  forInstitutes: {
    title: "نرم‌افزار مدیریت مؤسسه کنکور",
    description:
      "نظارت بر مشاوران، مدیریت دانش‌آموزان و مشاهده آمار عملکرد مجموعه کنکوری با پنل مدیریت GeekTest.",
    path: "/for-institutes",
  },
  privacy: {
    title: "حریم خصوصی",
    description:
      "سیاست حفظ حریم خصوصی کاربران و اطلاعات دانش‌آموزان و مشاوران در GeekTest.",
    path: "/privacy",
  },
  terms: {
    title: "شرایط استفاده",
    description: "شرایط و قوانین استفاده از نرم‌افزار مشاوره کنکور GeekTest.",
    path: "/terms",
  },

  // پنل‌ها ایندکس نشوند
  studentPanel: {
    title: "پنل دانش‌آموز",
    description: "ورود به پنل دانش‌آموز کنکوری GeekTest",
    path: "/student",
    noIndex: true,
  },
  advisorPanel: {
    title: "پنل مشاور",
    description: "ورود به پنل مشاور کنکور GeekTest",
    path: "/advisor",
    noIndex: true,
  },
  managerPanel: {
    title: "پنل مدیر مؤسسه",
    description: "ورود به پنل مدیر مؤسسه کنکوری GeekTest",
    path: "/manager",
    noIndex: true,
  },

} satisfies Record<string, PageSeo>;