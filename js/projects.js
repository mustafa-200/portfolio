/* Project data — edit this file to add/update projects.
   cats: any of "live", "fullstack", "frontend" (used by the filter buttons).
   img: screenshot inside images/  —  or cover: typographic panel when there is no screenshot. */
const PROJECTS = [
  {
    id: "sakani",
    title: { en: "Sakani — Student Housing", ar: "سكني — سكن الطلاب" },
    cats: ["live", "fullstack"],
    status: { en: "Live MVP", ar: "نسخة أولى منشورة" },
    img: "images/sakani.png",
    desc: {
      en: "Student-housing platform for Beni Suef: map and directions, smart filters, booking requests, roommate matching, reviews and a full admin dashboard. Launched as an MVP with sample listings while real owners are onboarded.",
      ar: "منصة سكن طلاب في بني سويف: خريطة واتجاهات، فلاتر ذكية، طلبات حجز، مطابقة زملاء سكن، تقييمات ولوحة تحكم كاملة. نُشرت كنسخة أولى بإعلانات تجريبية لحين انضمام أصحاب سكن حقيقيين."
    },
    stack: ["Laravel", "Blade", "MySQL", "Maps"],
    live: "https://sakani-benisuef.wuaze.com",
    code: "https://github.com/mustafa-200/SAKAN",
    caseStudy: "case-studies.html#sakani"
  },
  {
    id: "energia",
    title: { en: "ENERGIA — Appliances Store", ar: "ENERGIA — متجر أجهزة كهربائية" },
    cats: ["live", "frontend"],
    status: { en: "Live", ar: "منشور" },
    img: "images/energia.png",
    desc: {
      en: "Mobile-first online store for an electrical-appliances shop in Fayoum: 37 products with real prices, search, cart and favourites, live open/closed status, and ordering in one tap through WhatsApp.",
      ar: "متجر إلكتروني مصمم للموبايل أولًا لمحل أجهزة كهربائية في الفيوم: 37 منتجًا بأسعار حقيقية، بحث وسلة ومفضلة، حالة فتح/غلق مباشرة، وطلب بضغطة واحدة عبر واتساب."
    },
    stack: ["HTML", "CSS", "JavaScript", "WhatsApp Orders"],
    live: "https://energia-code.vercel.app",
    caseStudy: "case-studies.html#energia"
  },
  {
    id: "alam",
    title: { en: "Alam Al-Moquette — Carpets Store", ar: "عالم الموكيت — متجر مفروشات" },
    cats: ["live", "frontend"],
    status: { en: "Live", ar: "منشور" },
    img: "images/alam-almoquette.png",
    desc: {
      en: "Arabic RTL storefront for a Saudi carpets and furnishings shop, with product categories, offers and a clean catalogue layout built for browsing on phones.",
      ar: "واجهة متجر عربية RTL لمحل موكيت ومفروشات سعودي، بتصنيفات منتجات وعروض وتنسيق كتالوج نظيف مصمم للتصفح من الموبايل."
    },
    stack: ["HTML", "CSS", "JavaScript", "RTL"],
    live: "https://aalam-almoquette.vercel.app"
  },
  {
    id: "safra",
    title: { en: "Safra — Home Food Marketplace", ar: "سفرة — منصة أكل بيتي" },
    cats: ["fullstack"],
    status: { en: "Graduation project", ar: "مشروع تخرج" },
    cover: { big: "Safra", small: { en: "Graduation project — in progress", ar: "مشروع التخرج — قيد التنفيذ" } },
    desc: {
      en: "My graduation project: a homemade-food marketplace with kitchen management, subscriptions and weekly meal planning. Smart recommendations and demand insights built as business logic, not a chatbot. Web, mobile app and API.",
      ar: "مشروع تخرجي: منصة أكل بيتي مع إدارة مطابخ واشتراكات وتخطيط وجبات أسبوعي. توصيات ذكية ورؤى للطلب مبنية كمنطق أعمال، وليست روبوت محادثة. ويب وتطبيق موبايل وواجهة برمجية."
    },
    stack: ["React", "React Native", "Laravel API", "MySQL", "Sanctum"],
    caseStudy: "case-studies.html#safra"
  },
  {
    id: "fakher",
    title: { en: "Fakher / Elegance — E-commerce", ar: "فاخر / Elegance — متجر إلكتروني" },
    cats: ["fullstack"],
    status: { en: "Case study", ar: "دراسة حالة" },
    cover: { big: "Fakher", small: { en: "Full-stack e-commerce", ar: "متجر إلكتروني متكامل" } },
    desc: {
      en: "Full e-commerce build with an Arabic RTL storefront, product and order management, and token-based authentication. Hosting has ended, so it is presented here as a case study rather than a live link.",
      ar: "متجر إلكتروني متكامل بواجهة عربية RTL وإدارة منتجات وطلبات وتسجيل دخول بالتوكن. انتهت الاستضافة، لذلك يُعرض هنا كدراسة حالة وليس رابطًا مباشرًا."
    },
    stack: ["React", "Laravel", "MySQL", "Sanctum"]
  },
  {
    id: "ox",
    title: { en: "OX Gym Store — Frontend", ar: "OX Gym Store — واجهة متجر" },
    cats: ["frontend"],
    status: { en: "Team project", ar: "مشروع فريق" },
    cover: { big: "OX Gym", small: { en: "API-ready React frontend", ar: "واجهة React جاهزة للربط" } },
    desc: {
      en: "Pixel-faithful React frontend for a gym-supplements store, built API-ready against a written API contract so it can plug into my teammate's backend without rework.",
      ar: "واجهة React مطابقة للتصميم لمتجر مكملات رياضية، مبنية جاهزة للربط وفق عقد واجهة برمجية مكتوب، لتتصل بباك إند زميلي دون إعادة عمل."
    },
    stack: ["React", "Vite", "REST API"]
  }
];
