/* Mostafa Sayed — Portfolio behaviour:
   language (EN/AR + RTL), dark mode, project rendering/filter/search,
   counters, scroll-spy, progress bar, back-to-top, contact form -> WhatsApp. */

const I18N = {
  en: {
    nav_home:"Home", nav_about:"About", nav_projects:"Projects", nav_cases:"Case Studies",
    nav_services:"Services", nav_contact:"Contact",
    badge:"Available for freelance, internships & junior roles",
    hero_role:"Full-Stack Developer — React + Laravel",
    hero_intro:"I build real websites and online stores for real businesses: student housing in Beni Suef, an appliances store in Fayoum, and my graduation project Safra, a homemade-food marketplace. Final-year IT student, based in Fayoum, Egypt — open to remote, hybrid and on-site work.",
    cta_projects:"View my projects", cta_cv:"Download CV", cta_contact:"Contact me",
    id_sub:"Full-Stack Developer · Fayoum, Egypt",
    id_loc:"Location", id_loc_v:"Fayoum, Egypt",
    id_edu:"Education", id_edu_v:"Beni Suef Technological Univ.",
    id_grad:"Graduation", id_grad_v:"2027 (final year)",
    id_work:"Open to", id_work_v:"Remote / Hybrid / On-site",
    stat_projects:"Projects built", stat_live:"Live websites",
    stat_iti:"ITI Full-Stack score", stat_train:"Professional trainings",
    about_eyebrow:"About", about_title:"A developer who ships real products",
    about_lead:"I learn by building. Every project below solves a real problem for real people — and three of them are live on the internet today.",
    about_p1:"I'm Mostafa Sayed, a final-year Information Technology student at Beni Suef Technological University (2022–2027). My stack is React on the frontend and Laravel + MySQL on the backend, connected with clean REST APIs.",
    about_p2:"Alongside university I trained with ITI in Full-Stack PHP (126 hours, scored 98%) and the MEARN stack, and I keep shipping: Sakani for student housing, ENERGIA for a local appliances shop, and Safra, my graduation project. I care about simple, clear code that a client can actually use and edit later.",
    skills_eyebrow:"Skills", skills_title:"What I work with",
    sk_front:"Frontend", sk_back:"Backend", sk_db:"Database", sk_tools:"Tools & more",
    sk_tools_list:"Git & GitHub, Figma, responsive design, VMware, Kali Linux basics, cybersecurity basics.",
    serv_eyebrow:"Services", serv_title:"How I can help you",
    serv_lead:"Straightforward work, clear limits, and a site you can actually run after I hand it over.",
    s1_t:"Online stores", s1_p:"Product catalogues with real prices, search, cart and WhatsApp ordering — built mobile-first for how customers actually shop.",
    s2_t:"Business websites", s2_p:"Fast, clean Arabic or English websites for shops and services, with maps, opening hours and one-tap contact.",
    s3_t:"Web applications", s3_p:"Dashboards, booking systems and marketplaces with Laravel + MySQL and a React or Blade frontend.",
    s4_t:"REST APIs", s4_p:"Documented Laravel APIs with Sanctum authentication, ready for your web or mobile frontend.",
    s5_t:"Fixes & improvements", s5_p:"Speed, mobile layout, broken pages and small features on an existing site — scoped clearly before we start.",
    s6_t:"Graduation & team projects", s6_p:"Frontend or full-stack help on student projects, with code split into clear files your team can edit.",
    proj_eyebrow:"Projects", proj_title:"Selected work",
    proj_lead:"Real projects, most of them live. Search or filter to explore.",
    f_all:"All", f_live:"Live", f_full:"Full-Stack", f_front:"Frontend",
    search_ph:"Search projects…",
    view_all:"See all projects", live_link:"Live site ↗", code_link:"Code ↗", case_link:"Case study",
    no_results:"No projects match your search.",
    time_eyebrow:"Journey", time_title:"Education & training",
    t1_w:"2022 – 2027", t1_t:"Beni Suef Technological University",
    t1_p:"Bachelor of Technology in Information Technology. Final year now; graduation project: Safra, a homemade-food marketplace.",
    t2_w:"Jul – Aug 2025", t2_t:"ITI — Full Stack PHP Web Development (98%)",
    t2_p:"126 hours of live online training: PHP, Laravel, MySQL and REST APIs, finished with a score of 98%.",
    t3_w:"2024", t3_t:"ITI — MEARN Stack Development",
    t3_p:"Full-stack JavaScript training covering the modern web stack end to end.",
    t4_w:"Creativa", t4_t:"HTML/CSS + Cybersecurity basics",
    t4_p:"Two weeks of HTML/CSS and one week of cybersecurity fundamentals.",
    t5_w:"2026 – now", t5_t:"Freelance projects",
    t5_p:"Live stores and platforms for real clients, including ENERGIA in Fayoum and Sakani in Beni Suef.",
    faq_eyebrow:"FAQ", faq_title:"Common questions",
    q1:"Are you available for work right now?",
    a1:"Yes. I'm open to freelance projects, internships and junior roles — remote, hybrid or on-site in Egypt. University attendance runs February–July 2027, and I'll always be upfront about my schedule.",
    q2:"What do you build with?",
    a2:"React for frontends, Laravel + MySQL for backends and REST APIs, with Sanctum for authentication. For smaller shop sites I also build fast static sites with WhatsApp ordering and no backend to maintain.",
    q3:"Can you build my store in Arabic?",
    a3:"Yes — most of my live work is Arabic RTL, designed mobile-first. This portfolio itself switches between English and Arabic; try the language button at the top.",
    q4:"How do we start a project?",
    a4:"Message me on WhatsApp or email with what you need. I'll reply with a clear scope: what I'll build, what it includes, and what it doesn't — before any commitment.",
    q5:"Do you work with a team?",
    a5:"Yes. Safra is built with a three-person frontend team, and OX Gym Store is a frontend I built API-ready against a teammate's backend contract.",
    contact_eyebrow:"Contact", contact_title:"Let's build something real",
    contact_lead:"The fastest way to reach me is WhatsApp. Or fill the form and it will open WhatsApp with your message ready to send.",
    c_email:"Email", c_phone:"WhatsApp / Phone", c_loc:"Location", c_loc_v:"Fayoum, Egypt",
    copy:"Copy", copied:"Copied ✓",
    f_name:"Your name", f_email:"Your email", f_type:"Project type", f_msg:"Your message",
    f_name_ph:"e.g. Ahmed Mohamed", f_email_ph:"you@example.com",
    f_msg_ph:"Tell me about your project…",
    opt_store:"Online store", opt_site:"Business website", opt_app:"Web application",
    opt_api:"REST API", opt_fix:"Fix / improvement", opt_other:"Something else",
    f_send:"Send via WhatsApp",
    f_note:"No account needed — the button opens WhatsApp with your message filled in. Nothing is stored on this site.",
    foot_note:"Built by Mostafa Sayed — plain HTML, CSS and JavaScript, split into files anyone can edit.",
    // projects page
    all_eyebrow:"Projects", all_title:"All projects",
    all_lead:"Everything here is real work: live client sites, my graduation project, and team builds. Honest status on every card — if it isn't live, the card says so.",
    back_home:"← Back to home",
    // case studies page
    cases_eyebrow:"Case Studies", cases_title:"How the work actually went",
    cases_lead:"Three projects in detail: the problem, my role, and where each one stands today — including the honest limits.",
    cs_problem:"The problem", cs_role:"My role", cs_result:"Result & status",
    sak_t:"Sakani — Student Housing Platform",
    sak_sub:"Laravel + Blade + MySQL · Live MVP",
    sak_p:"Students coming to Beni Suef hunt for housing through scattered Facebook posts and brokers who take commission. There was no single place to search by area, price and distance from the university.",
    sak_r:"I designed and built the whole platform: listings with map and directions, filters, favourites, booking requests, roommate matching, reviews, notifications and an admin dashboard with moderation and site settings. Plain white/grey design with one green accent, Arabic RTL throughout.",
    sak_res:"Live today as an MVP with 12 sample listings across 6 areas. The honest next step is onboarding real owners — the product is ready for them, and I don't claim users it doesn't have yet.",
    ene_t:"ENERGIA — Electrical Appliances Store",
    ene_sub:"Static site + WhatsApp ordering · Live",
    ene_p:"A Fayoum appliances shop sold only in-store. Customers couldn't see products or prices without visiting, and the owner had no budget for a full e-commerce backend.",
    ene_r:"I built a mobile-first store with 37 products at real prices, search, cart and favourites in the browser, live open/closed status from the shop's actual hours, and checkout that sends the whole order to the shop's WhatsApp. Code is split into clear pages and files the owner can edit.",
    ene_res:"Live and in daily use as the shop's catalogue. New products and prices are added from photos the owner sends, then verified on the live site before I call them done.",
    saf_t:"Safra — Home Food Marketplace",
    saf_sub:"React + React Native + Laravel API · Graduation project",
    saf_p:"Home cooks in Beni Suef have no proper channel to sell homemade food, and customers who want it can't order, subscribe or plan meals in one place.",
    saf_r:"I'm building Safra with a three-person frontend team starting from Figma: a React web app, a React Native mobile app, and a Laravel REST API with MySQL and Sanctum. The smart features — recommendations, a weekly meal planner, demand prediction — are business logic, not a chatbot.",
    saf_res:"In progress as my 2027 graduation project, launching first in Beni Suef. The five core web pages are designed; the scope is still growing, and I'd rather say that than pretend it's finished.",
    visit_live:"Visit live site ↗", view_code:"View code ↗"
  },
  ar: {
    nav_home:"الرئيسية", nav_about:"عني", nav_projects:"المشاريع", nav_cases:"دراسات حالة",
    nav_services:"الخدمات", nav_contact:"تواصل",
    badge:"متاح للعمل الحر والتدريب ووظائف المبتدئين",
    hero_role:"مطوّر Full-Stack — React + Laravel",
    hero_intro:"أبني مواقع ومتاجر إلكترونية حقيقية لأعمال حقيقية: سكن طلاب في بني سويف، ومتجر أجهزة كهربائية في الفيوم، ومشروع تخرجي «سفرة» لمنصة الأكل البيتي. طالب تكنولوجيا معلومات في السنة الأخيرة، مقيم في الفيوم، ومتاح للعمل عن بُعد أو هجين أو من المقر.",
    cta_projects:"شاهد مشاريعي", cta_cv:"تحميل السيرة الذاتية", cta_contact:"تواصل معي",
    id_sub:"مطوّر Full-Stack · الفيوم، مصر",
    id_loc:"المكان", id_loc_v:"الفيوم، مصر",
    id_edu:"التعليم", id_edu_v:"جامعة بني سويف التكنولوجية",
    id_grad:"التخرج", id_grad_v:"2027 (السنة الأخيرة)",
    id_work:"متاح لـ", id_work_v:"عن بُعد / هجين / من المقر",
    stat_projects:"مشروعًا منجزًا", stat_live:"مواقع منشورة",
    stat_iti:"درجة ITI في الـ Full-Stack", stat_train:"تدريبات احترافية",
    about_eyebrow:"عني", about_title:"مطوّر يسلّم منتجات حقيقية",
    about_lead:"أتعلّم بالبناء. كل مشروع بالأسفل يحل مشكلة حقيقية لأناس حقيقيين — وثلاثة منها منشورة على الإنترنت اليوم.",
    about_p1:"أنا مصطفى سيد، طالب تكنولوجيا معلومات في السنة الأخيرة بجامعة بني سويف التكنولوجية (2022–2027). أعمل بـ React في الواجهات وLaravel + MySQL في الخلفية، يربطهما REST APIs نظيفة.",
    about_p2:"بجانب الجامعة تدرّبت مع ITI في Full-Stack PHP (126 ساعة، بدرجة 98%) وفي MEARN Stack، وما زلت أسلّم: «سكني» لسكن الطلاب، وENERGIA لمحل أجهزة محلي، و«سفرة» مشروع تخرجي. يهمني كود بسيط وواضح يستطيع العميل استخدامه وتعديله لاحقًا.",
    skills_eyebrow:"المهارات", skills_title:"بماذا أعمل",
    sk_front:"الواجهات", sk_back:"الخلفية", sk_db:"قواعد البيانات", sk_tools:"أدوات وأكثر",
    sk_tools_list:"Git وGitHub وFigma وتصميم متجاوب وVMware وأساسيات Kali Linux وأساسيات الأمن السيبراني.",
    serv_eyebrow:"الخدمات", serv_title:"كيف أستطيع مساعدتك",
    serv_lead:"عمل مباشر وحدود واضحة، وموقع تستطيع تشغيله فعلًا بعد التسليم.",
    s1_t:"متاجر إلكترونية", s1_p:"كتالوجات منتجات بأسعار حقيقية وبحث وسلة وطلب عبر واتساب — مصممة للموبايل أولًا كما يتسوق العملاء فعلًا.",
    s2_t:"مواقع أعمال", s2_p:"مواقع عربية أو إنجليزية سريعة ونظيفة للمحلات والخدمات، مع خرائط ومواعيد عمل وتواصل بضغطة واحدة.",
    s3_t:"تطبيقات ويب", s3_p:"لوحات تحكم وأنظمة حجز ومنصات بـ Laravel + MySQL وواجهة React أو Blade.",
    s4_t:"واجهات REST API", s4_p:"واجهات Laravel موثقة مع مصادقة Sanctum، جاهزة لواجهة الويب أو الموبايل الخاصة بك.",
    s5_t:"إصلاحات وتحسينات", s5_p:"سرعة وتخطيط موبايل وصفحات معطلة وميزات صغيرة على موقع قائم — بنطاق واضح قبل أن نبدأ.",
    s6_t:"مشاريع تخرج وفرق", s6_p:"مساعدة في الواجهات أو التطوير المتكامل لمشاريع الطلاب، بكود مقسم لملفات واضحة يستطيع فريقك تعديلها.",
    proj_eyebrow:"المشاريع", proj_title:"أعمال مختارة",
    proj_lead:"مشاريع حقيقية، أغلبها منشور. ابحث أو صفِّ للاستكشاف.",
    f_all:"الكل", f_live:"منشور", f_full:"Full-Stack", f_front:"واجهات",
    search_ph:"ابحث في المشاريع…",
    view_all:"شاهد كل المشاريع", live_link:"الموقع ↗", code_link:"الكود ↗", case_link:"دراسة الحالة",
    no_results:"لا توجد مشاريع مطابقة لبحثك.",
    time_eyebrow:"الرحلة", time_title:"التعليم والتدريب",
    t1_w:"2022 – 2027", t1_t:"جامعة بني سويف التكنولوجية",
    t1_p:"بكالوريوس تكنولوجيا في تكنولوجيا المعلومات. في السنة الأخيرة الآن؛ ومشروع التخرج: «سفرة» منصة الأكل البيتي.",
    t2_w:"يوليو – أغسطس 2025", t2_t:"ITI — تطوير ويب Full Stack PHP ‏(98%)",
    t2_p:"126 ساعة تدريب مباشر عبر الإنترنت: PHP وLaravel وMySQL وREST APIs، أنهيته بدرجة 98%.",
    t3_w:"2024", t3_t:"ITI — تطوير MEARN Stack",
    t3_p:"تدريب Full-Stack بلغة JavaScript يغطي تقنيات الويب الحديثة من البداية للنهاية.",
    t4_w:"Creativa", t4_t:"HTML/CSS + أساسيات الأمن السيبراني",
    t4_p:"أسبوعان HTML/CSS وأسبوع أساسيات أمن سيبراني.",
    t5_w:"2026 – الآن", t5_t:"مشاريع عمل حر",
    t5_p:"متاجر ومنصات منشورة لعملاء حقيقيين، منها ENERGIA في الفيوم و«سكني» في بني سويف.",
    faq_eyebrow:"أسئلة شائعة", faq_title:"أسئلة تتكرر",
    q1:"هل أنت متاح للعمل الآن؟",
    a1:"نعم. متاح لمشاريع العمل الحر والتدريب ووظائف المبتدئين — عن بُعد أو هجين أو من المقر في مصر. حضور الجامعة من فبراير إلى يوليو 2027، وسأكون صريحًا دائمًا بشأن جدولي.",
    q2:"بماذا تبني؟",
    a2:"React للواجهات، وLaravel + MySQL للخلفية وواجهات REST، مع Sanctum للمصادقة. ولمتاجر أصغر أبني أيضًا مواقع ثابتة سريعة بطلب عبر واتساب دون باك إند يحتاج صيانة.",
    q3:"هل تستطيع بناء متجري بالعربية؟",
    a3:"نعم — أغلب أعمالي المنشورة عربية RTL ومصممة للموبايل أولًا. هذا الموقع نفسه يتبدل بين الإنجليزية والعربية؛ جرّب زر اللغة في الأعلى.",
    q4:"كيف نبدأ مشروعًا؟",
    a4:"راسلني على واتساب أو الإيميل بما تحتاجه، وسأرد بنطاق واضح: ماذا سأبني، وماذا يشمل، وماذا لا يشمل — قبل أي التزام.",
    q5:"هل تعمل ضمن فريق؟",
    a5:"نعم. «سفرة» يُبنى مع فريق واجهات من ثلاثة أفراد، وOX Gym Store واجهة بنيتها جاهزة للربط وفق عقد باك إند زميلي.",
    contact_eyebrow:"تواصل", contact_title:"لنبنِ شيئًا حقيقيًا",
    contact_lead:"أسرع وسيلة للوصول إليّ هي واتساب. أو املأ النموذج وسيفتح واتساب ورسالتك جاهزة للإرسال.",
    c_email:"الإيميل", c_phone:"واتساب / هاتف", c_loc:"المكان", c_loc_v:"الفيوم، مصر",
    copy:"نسخ", copied:"تم النسخ ✓",
    f_name:"اسمك", f_email:"إيميلك", f_type:"نوع المشروع", f_msg:"رسالتك",
    f_name_ph:"مثال: أحمد محمد", f_email_ph:"you@example.com",
    f_msg_ph:"حدثني عن مشروعك…",
    opt_store:"متجر إلكتروني", opt_site:"موقع عمل", opt_app:"تطبيق ويب",
    opt_api:"واجهة REST API", opt_fix:"إصلاح / تحسين", opt_other:"شيء آخر",
    f_send:"إرسال عبر واتساب",
    f_note:"لا حاجة لحساب — الزر يفتح واتساب ورسالتك مكتوبة. لا يُحفظ شيء على هذا الموقع.",
    foot_note:"بناه مصطفى سيد — HTML وCSS وJavaScript بسيطة، مقسمة لملفات يستطيع أي شخص تعديلها.",
    all_eyebrow:"المشاريع", all_title:"كل المشاريع",
    all_lead:"كل ما هنا عمل حقيقي: مواقع عملاء منشورة، ومشروع تخرجي، وأعمال فريق. حالة صادقة على كل بطاقة — إن لم يكن منشورًا، تقول البطاقة ذلك.",
    back_home:"→ عودة للرئيسية",
    cases_eyebrow:"دراسات حالة", cases_title:"كيف سار العمل فعلًا",
    cases_lead:"ثلاثة مشاريع بالتفصيل: المشكلة، ودوري، وأين يقف كل منها اليوم — بما في ذلك الحدود بصراحة.",
    cs_problem:"المشكلة", cs_role:"دوري", cs_result:"النتيجة والحالة",
    sak_t:"سكني — منصة سكن الطلاب",
    sak_sub:"Laravel + Blade + MySQL · نسخة أولى منشورة",
    sak_p:"الطلاب القادمون إلى بني سويف يبحثون عن سكن عبر منشورات فيسبوك متفرقة وسماسرة يأخذون عمولة. لم يكن هناك مكان واحد للبحث حسب المنطقة والسعر والمسافة من الجامعة.",
    sak_r:"صممت وبنيت المنصة كاملة: إعلانات بخريطة واتجاهات، فلاتر، مفضلة، طلبات حجز، مطابقة زملاء سكن، تقييمات، إشعارات ولوحة تحكم بإشراف وإعدادات موقع. تصميم أبيض/رمادي بسيط بلون أخضر واحد، وعربي RTL بالكامل.",
    sak_res:"منشور اليوم كنسخة أولى بـ 12 إعلانًا تجريبيًا في 6 مناطق. الخطوة التالية بصراحة هي ضم أصحاب سكن حقيقيين — المنتج جاهز لهم، ولا أدّعي مستخدمين لا يملكهم بعد.",
    ene_t:"ENERGIA — متجر أجهزة كهربائية",
    ene_sub:"موقع ثابت + طلب واتساب · منشور",
    ene_p:"محل أجهزة كهربائية في الفيوم كان يبيع من المحل فقط. لم يستطع العملاء رؤية المنتجات أو الأسعار دون زيارة، ولم تكن لدى المالك ميزانية لباك إند متجر كامل.",
    ene_r:"بنيت متجرًا للموبايل أولًا بـ 37 منتجًا بأسعار حقيقية، وبحث وسلة ومفضلة في المتصفح، وحالة فتح/غلق مباشرة من مواعيد المحل الفعلية، وإتمام طلب يرسل الطلب كاملًا إلى واتساب المحل. الكود مقسم لصفحات وملفات واضحة يستطيع المالك تعديلها.",
    ene_res:"منشور ويُستخدم يوميًا ككتالوج المحل. تُضاف المنتجات والأسعار الجديدة من صور يرسلها المالك، ثم تُتحقق على الموقع المنشور قبل أن أعتبرها منجزة.",
    saf_t:"سفرة — منصة أكل بيتي",
    saf_sub:"React + React Native + Laravel API · مشروع تخرج",
    saf_p:"الطباخون المنزليون في بني سويف ليس لديهم قناة مناسبة لبيع الأكل البيتي، والعملاء الذين يريدونه لا يستطيعون الطلب أو الاشتراك أو تخطيط الوجبات في مكان واحد.",
    saf_r:"أبني «سفرة» مع فريق واجهات من ثلاثة أفراد بدءًا من Figma: تطبيق ويب React، وتطبيق موبايل React Native، وواجهة Laravel REST مع MySQL وSanctum. الميزات الذكية — التوصيات ومخطط الوجبات الأسبوعي والتنبؤ بالطلب — منطق أعمال، وليست روبوت محادثة.",
    saf_res:"قيد التنفيذ كمشروع تخرجي 2027، وسيُطلق أولًا في بني سويف. الصفحات الأساسية الخمس مصممة؛ والنطاق ما زال يكبر، وأفضّل قول ذلك على ادعاء اكتماله.",
    visit_live:"زيارة الموقع ↗", view_code:"عرض الكود ↗"
  }
};

let lang = localStorage.getItem("ms-lang") || "en";
let theme = localStorage.getItem("ms-theme") || "dark";
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

function applyTheme(){
  document.documentElement.dataset.theme = theme;
  const b = document.getElementById("themeBtn");
  if (b) b.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("ms-theme", theme);
}
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "ar" ? "EN" : "عربي";
  localStorage.setItem("ms-lang", lang);
  renderProjects();
}

/* ---------- projects ---------- */
let activeFilter = "all", searchTerm = "";
function projectCard(p){
  const thumb = p.img
    ? `<div class="thumb"><img src="${p.img}" alt="${p.title[lang]}" loading="lazy"></div>`
    : `<div class="thumb"><div class="cover"><div class="big">${p.cover.big}</div><div class="small">${p.cover.small[lang]}</div></div></div>`;
  const links = [
    p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${t("live_link")}</a>` : "",
    p.code ? `<a href="${p.code}" target="_blank" rel="noopener">${t("code_link")}</a>` : "",
    p.caseStudy ? `<a href="${p.caseStudy}">${t("case_link")}</a>` : ""
  ].filter(Boolean).join("");
  const soon = p.cats.includes("live") ? "" : " soon";
  return `<article class="project reveal in">${thumb}
    <div class="body">
      <div class="top"><h3>${p.title[lang]}</h3><span class="status${soon}">${p.status[lang]}</span></div>
      <p>${p.desc[lang]}</p>
      <div class="tags">${p.stack.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="links">${links}</div>
    </div></article>`;
}
function renderProjects(){
  document.querySelectorAll("[data-projects]").forEach(box => {
    const limit = parseInt(box.dataset.projects, 10) || PROJECTS.length;
    let list = PROJECTS.filter(p =>
      (activeFilter === "all" || p.cats.includes(activeFilter)) &&
      (p.title.en + p.title.ar + p.desc.en + p.desc.ar + p.stack.join(" "))
        .toLowerCase().includes(searchTerm.toLowerCase()));
    list = list.slice(0, limit);
    box.innerHTML = list.length ? list.map(projectCard).join("")
      : `<p class="empty">${t("no_results")}</p>`;
  });
}

/* ---------- counters ---------- */
function animateCounters(){
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = parseInt(el.dataset.count, 10), suffix = el.dataset.suffix || "";
    if (reduced){ el.textContent = target + suffix; return; }
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const k = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * k) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(); applyLang();

  document.getElementById("themeBtn")?.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark"; applyTheme();
  });
  document.getElementById("langBtn")?.addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar"; applyLang();
  });

  const burger = document.getElementById("burger"), nav = document.getElementById("mainNav");
  burger?.addEventListener("click", () => nav.classList.toggle("open"));
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active"); activeFilter = chip.dataset.filter; renderProjects();
  }));
  document.getElementById("projectSearch")?.addEventListener("input", e => {
    searchTerm = e.target.value.trim(); renderProjects();
  });

  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* counters when visible */
  const stats = document.querySelector(".stats");
  if (stats) new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting){ animateCounters(); o.disconnect(); }
  }), { threshold: .3 }).observe(stats);

  /* scroll progress + back to top + scroll-spy */
  const bar = document.getElementById("progress"), toTop = document.getElementById("toTop");
  const spy = [...document.querySelectorAll("section[id]")];
  const navLinks = [...document.querySelectorAll("#mainNav a[href^='#']")];
  addEventListener("scroll", () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    toTop?.classList.toggle("show", h.scrollTop > 600);
    let current = "";
    spy.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = s.id; });
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }, { passive: true });
  toTop?.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

  /* copy email */
  const copyBtn = document.getElementById("copyEmail");
  copyBtn?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("Mostafa.sayed4587934@gmail.com"); }
    catch { /* clipboard unavailable on some file:// setups */ }
    copyBtn.textContent = t("copied");
    setTimeout(() => copyBtn.textContent = t("copy"), 1800);
  });

  /* contact form -> WhatsApp */
  document.getElementById("contactForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const lines = lang === "ar"
      ? [`السلام عليكم مصطفى، أنا ${f.get("name")}.`,
         `نوع المشروع: ${f.get("type")}`,
         f.get("email") ? `إيميلي: ${f.get("email")}` : "",
         "", f.get("message")]
      : [`Hi Mostafa, I'm ${f.get("name")}.`,
         `Project type: ${f.get("type")}`,
         f.get("email") ? `My email: ${f.get("email")}` : "",
         "", f.get("message")];
    const text = encodeURIComponent(lines.filter(l => l !== "").join("\n"));
    window.open(`https://wa.me/201002933171?text=${text}`, "_blank", "noopener");
  });
});
