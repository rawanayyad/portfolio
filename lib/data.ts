// ------------------------------------------------------------------
// Everything written on the site lives in this file, in two languages.
// To update the portfolio, edit here. The design takes care of itself.
// ------------------------------------------------------------------

export type Lang = "en" | "ar";
export type Text = { en: string; ar: string }; // the same sentence, twice

export const me = {
  name: { en: "Rawan Ayyad", ar: "روان عياد" },
  role: { en: "Frontend developer", ar: "مطوّرة واجهات أمامية" }, // later: full stack
  title: { en: "I'm Rawan Ayyad, a computer", ar: "أنا روان عياد، مهندسة" },
  titleOnColor: { en: "engineer.", ar: "حاسوب." }, // the word written on color
  intro: {
    en: "I work with React and Next.js, and I turn designs into websites that work.",
    ar: "أحوّل التصاميم إلى مواقع حقيقية تعمل على كل الشاشات.",
  },
};

// The small words around the page: menu, buttons and titles.
export const words = {
  work: { en: "Work", ar: "أعمالي" },
  workText: { en: "What I built, starting with the latest.", ar: "ما بنيته، من الأحدث إلى الأقدم." },
  journey: { en: "Journey", ar: "رحلتي" },
  journeyText: { en: "What I learned, and what I built with it.", ar: "ما تعلمته، وما بنيته به." },
  skills: { en: "Skills", ar: "مهاراتي" },
  skillsText: { en: "This list grows with me.", ar: "قائمة تكبر معي." },
  contactMe: { en: "Contact me", ar: "تواصل معي" },
  seeWork: { en: "See my work", ar: "شاهد أعمالي" },
  github: { en: "My GitHub", ar: "حسابي على جيت هب" },
  cv: { en: "Download my CV", ar: "حمّل سيرتي الذاتية" },
  open: { en: "Open the website", ar: "افتح الموقع" },
  built: { en: "Built:", ar: "بنيت به:" },
  now: { en: "Now", ar: "الآن" },
  madeBy: { en: "Made by Rawan Ayyad in Gaza", ar: "صنعته روان عياد في غزة" },
};

// Leave a value empty ("") to hide it from the site.
export const contact = {
  title: { en: "Let's work together", ar: "لنعمل معًا" },
  text: {
    en: "I'm open to frontend training and junior roles.",
    ar: "أبحث عن فرص تدريب وعمل في تطوير الواجهات.",
  },
  emailButton: { en: "Send me an email", ar: "أرسل لي بريدًا" },
  whatsappButton: { en: "Message me on WhatsApp", ar: "راسلني على واتساب" },
  email: "rawan.adel.ayyad@gmail.com",
  instagram: "", // the full link of your page
  facebook: "", // the full link of your page
  whatsapp: "970595620659", // digits only, with the country code
  cv: "", // put the file in the public folder, then write "/Rawan-Ayyad-CV.pdf"
  github: "https://github.com/rawanayyad",
  linkedin: "https://www.linkedin.com/in/rawan-ayyad-560b4a412/",
};

export type Project = {
  title: Text;
  role: Text;
  text: Text;
  tools: string;
  image: string; // a file in public/projects, 1440 x 900
  live?: Text; // the link for each language. It can be the same link twice
};

// The first project here is the first one on the page.
export const projects: Project[] = [
  {
    title: { en: "Safqa", ar: "صفقة" },
    role: { en: "Frontend developer in a team", ar: "مطوّرة واجهات ضمن فريق" },
    text: {
      en: "An online platform where small food businesses buy their raw materials. I built it with my team during a 3-month training at Tamkeen Camp. I made the store and connected it to the API.",
      ar: "منصة تشتري منها مشاريع الطعام الصغيرة موادها الخام. بنيتها مع فريقي خلال تدريب لثلاثة أشهر في مخيم التمكين، وعملت على المتجر وربطته بالخادم.",
    },
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/safqa-store.jpg",
    live: {
      en: "https://safqa-store-five.vercel.app",
      ar: "https://safqa-store-five.vercel.app",
    },
  },
  {
    title: { en: "Safqa admin dashboard", ar: "لوحة إدارة صفقة" },
    role: { en: "Frontend developer in a team", ar: "مطوّرة واجهات ضمن فريق" },
    text: {
      en: "The dashboard that runs the platform. I built the pages for orders, products, customers and reports. The screenshot shows sample data.",
      ar: "اللوحة التي تُدار منها المنصة. بنيت صفحات الطلبات والمنتجات والزبائن والتقارير. البيانات في الصورة تجريبية.",
    },
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/safqa-admin.jpg",
  },
  {
    title: { en: "Palestinian Crescent for Development", ar: "هيئة الهلال الفلسطيني للتنمية" },
    role: {
      en: "Frontend trainee, Aug to Nov 2026",
      ar: "متدربة واجهات، من آب إلى تشرين الثاني 2026",
    },
    text: {
      en: "A website in Arabic and English for a Palestinian organization. I redesigned the programmes pages and the project cards.",
      ar: "موقع بالعربية والإنجليزية لمؤسسة فلسطينية. أعدت تصميم صفحات البرامج وبطاقات المشاريع.",
    },
    tools: "Next.js, TypeScript, CSS Modules",
    image: "/projects/pcsrd.jpg",
    live: { en: "https://pcsrd.vercel.app/en", ar: "https://pcsrd.vercel.app/ar" },
  },
  {
    title: { en: "LearnHub", ar: "منصة كورسات" },
    role: { en: "Personal project", ar: "مشروع شخصي" },
    text: {
      en: "An online courses website. Search and filter the courses, enroll, and follow your progress lesson by lesson.",
      ar: "موقع لتعلّم الكورسات. ابحث بينها وصنّفها، سجّل في ما يعجبك، وتابع تقدمك درسًا بعد درس.",
    },
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/learnhub.jpg",
    live: {
      en: "https://learn-hub-seven-delta.vercel.app",
      ar: "https://learn-hub-seven-delta.vercel.app",
    },
  },
  {
    title: { en: "Taboon", ar: "الطابون" },
    role: { en: "Personal project", ar: "مشروع شخصي" },
    text: {
      en: "A restaurant website with a cart that really works. Choose a size, place an order and follow it.",
      ar: "موقع مطعم بسلة تعمل فعلًا. اختر الحجم، أرسل طلبك، وتابعه.",
    },
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/taboon.jpg",
    live: {
      en: "https://resturant-nu-ten.vercel.app",
      ar: "https://resturant-nu-ten.vercel.app",
    },
  },
];

export type Step = {
  date: Text;
  title: Text;
  text: Text;
  built?: Text;
  status?: "now" | "next";
};

// Oldest first. When you finish something new, add it before the "next" step.
export const journey: Step[] = [
  {
    date: { en: "March 2026", ar: "آذار 2026" },
    title: { en: "HTML and CSS", ar: "HTML و CSS" },
    text: { en: "Building pages that work on every screen.", ar: "بناء صفحات تعمل على كل الشاشات." },
    built: { en: "my first landing page", ar: "أول صفحة لي" },
  },
  {
    date: { en: "June 2026", ar: "حزيران 2026" },
    title: { en: "JavaScript", ar: "JavaScript" },
    text: { en: "Making pages respond to the user.", ar: "صفحات تتفاعل مع المستخدم." },
    built: { en: "a todo list", ar: "قائمة مهام" },
  },
  {
    date: { en: "July 2026", ar: "تموز 2026" },
    title: { en: "React", ar: "React" },
    text: { en: "Building with components and state.", ar: "بناء الموقع من أجزاء صغيرة قابلة للتكرار." },
    built: { en: "a stopwatch", ar: "ساعة إيقاف" },
  },
  {
    date: { en: "August 2026", ar: "آب 2026" },
    title: { en: "Next.js and Tailwind CSS", ar: "Next.js و Tailwind CSS" },
    text: { en: "Building full websites with many pages.", ar: "بناء مواقع كاملة متعددة الصفحات." },
    built: { en: "Taboon", ar: "الطابون" },
  },
  {
    date: { en: "Aug to Nov 2026", ar: "آب إلى تشرين الثاني 2026" },
    title: { en: "Training in a team", ar: "تدريب ضمن فريق" },
    text: {
      en: "Working on shared code with other developers.",
      ar: "العمل على كود مشترك مع مطورين آخرين.",
    },
    built: { en: "a website for an organization", ar: "موقعًا لمؤسسة" },
  },
  {
    date: { en: "December 2026", ar: "كانون الأول 2026" },
    title: { en: "Working with a real API", ar: "الربط مع خادم حقيقي" },
    text: {
      en: "Connecting a website to a real backend.",
      ar: "موقع يقرأ بياناته من خادم ويرسلها إليه.",
    },
    built: { en: "Safqa", ar: "صفقة" },
    status: "now",
  },
  {
    date: { en: "Next", ar: "القادم" },
    title: { en: "Backend", ar: "برمجة الخوادم" },
    text: { en: "Becoming a full stack developer.", ar: "لأصبح مطوّرة مواقع متكاملة." },
    status: "next",
  },
];

// When you master something, move it from "learning" to "using".
export const skills = {
  using: {
    title: { en: "I work with", ar: "أعمل بها" },
    en: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git and GitHub", "Figma"],
    ar: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git and GitHub", "Figma"],
  },
  university: {
    title: { en: "I studied at university", ar: "درستها في الجامعة" },
    en: ["C++", "Java", "Python", "MATLAB"],
    ar: ["C++", "Java", "Python", "MATLAB"],
  },
  learning: {
    title: { en: "I'm learning", ar: "أتعلمها الآن" },
    en: ["Working with APIs", "Data structures", "Backend, next"],
    ar: ["الربط مع الخوادم", "هياكل البيانات", "برمجة الخوادم، قريبًا"],
  },
};
