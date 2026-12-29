/*
 * All site content, English and Arabic. Every professional fact here is approved by Afnan
 * (career brief of 13 Dec 2026 and her website brief of 28 Dec 2026). Do not add claims,
 * numbers, projects or titles that are not supported by those sources.
 * After editing, run: node scripts/build.mjs
 */

export const site = {
  url: 'https://afnanaltamimi.com',
  email: 'afnanaltamimi98@gmail.com',
  linkedin: 'https://www.linkedin.com/in/afnan-altamimi-75961a2a2/',
  linkedinLabel: 'linkedin.com/in/afnan-altamimi-75961a2a2',
  github: 'https://github.com/afnan-altamimi',
  githubLabel: 'github.com/afnan-altamimi',
  pdf: { en: '/files/Afnan-Altamimi-Resume-EN.pdf', ar: '/files/Afnan-Altamimi-Resume-AR.pdf' }
};

/* ---------- interface ---------- */
export const ui = {
  en: {
    skip: 'Skip to content', menu: 'Menu', close: 'Close', home: 'Home',
    nav: { work: 'Work', impact: 'Impact', experience: 'Experience', capabilities: 'Capabilities', education: 'Education', contact: 'Contact' },
    resume: 'Résumé', downloadPdf: 'Download PDF', viewResume: 'View résumé', print: 'Print',
    otherLang: 'العربية', otherLangName: 'Arabic',
    selectedWork: 'Selected work', caseStudy: 'Case study', readCase: 'Read the case study', allWork: 'All work',
    moreCases: 'More case studies', archive: 'Project archive', archiveIntro: 'Further systems from the same body of work, grouped by domain.',
    status: 'Status', role: 'My role', domain: 'Domain', organization: 'Organization', stack: 'Technology',
    sections: {
      overview: 'Overview', challenge: 'Business challenge', role: 'My role and ownership', architecture: 'System architecture',
      approach: 'Engineering approach', challenges: 'Technical challenges and how they were addressed', stack: 'Technology stack',
      impact: 'Business impact', status: 'Project status', scope: 'Scope delivered'
    },
    diagramNote: 'Simplified view of the main data flow. It is not the production architecture.',
    challengeL: 'Challenge', solutionL: 'Approach',
    prevCase: 'Previous case study', nextCase: 'Next case study', backToWork: 'Back to selected work',
    professionalWork: 'Professional work', related: 'Related',
    emailMe: 'Email', copy: 'Copy', copied: 'Copied',
    footer: 'Afnan Altamimi', rights: 'Saudi Arabia',
    present: 'Present', since: 'Since',
    practice: 'Professional practice', study: 'Academic focus',
    notFound: 'This page does not exist.', notFoundLink: 'Go to the home page',
    resumeTitle: 'Résumé', summary: 'Summary', experienceT: 'Experience', selectedProjects: 'Selected projects',
    skillsT: 'Technical skills', educationT: 'Education', portfolioLink: 'Full case studies',
    lastUpdated: 'Updated',
    workIntro: 'Six systems that show the range of the work: the problem, my role, the design and the outcome.',
    expIntro: 'Two organizations, one direction: from building systems to leading how they are designed and delivered.',
    capsIntro: 'What I bring to an engineering organization, with the technologies I use for each.',
    eduIntro: 'Where enterprise engineering meets data science.',
    contactCta: 'Write to me',
    hubTitle: 'Enterprise platform', hubSub: 'Odoo · Python · PostgreSQL',
    topNode: 'Portals · APIs · Devices', botNode: 'Data · Reports · Dashboards',
    mapLabel: 'Map of the systems in this portfolio', mapHint: 'Select a system to open its case study',
    trajTitle: 'Career trajectory', laneWork: 'Professional experience', laneStudy: 'Study', now: 'Now',
    capsHint: 'Select a capability to see the technologies behind it.', techT: 'Technologies',
    briefC: 'Challenge', briefR: 'My part', briefO: 'Result',
    impactLbl: 'Results', impactT: 'Engineering Impact', impactIntro: 'How operations changed once these systems were in place, as documented in the delivered work.',
    compare: 'Compare before and after', before: 'Before', after: 'After', shiftsN: '6 documented shifts',
    deliveryT: 'Delivery and leadership', deliveryIntro: 'The engineering practice behind those changes.', measured: 'Measured results',
    sysDiagram: 'System diagram',
    toc: 'On this page', workLbl: 'Case studies', stackShort: 'Core stack', exploreAll: 'Explore all six systems'
  },
  ar: {
    skip: 'انتقل إلى المحتوى', menu: 'القائمة', close: 'إغلاق', home: 'الرئيسية',
    nav: { work: 'الأعمال', impact: 'الأثر', experience: 'الخبرات', capabilities: 'القدرات', education: 'التعليم', contact: 'التواصل' },
    resume: 'السيرة الذاتية', downloadPdf: 'تنزيل PDF', viewResume: 'عرض السيرة الذاتية', print: 'طباعة',
    otherLang: 'English', otherLangName: 'الإنجليزية',
    selectedWork: 'أعمال مختارة', caseStudy: 'دراسة حالة', readCase: 'اقرأ دراسة الحالة', allWork: 'كل الأعمال',
    moreCases: 'دراسات حالة أخرى', archive: 'أرشيف المشاريع', archiveIntro: 'أنظمة أخرى من العمل نفسه، مرتبة حسب المجال.',
    status: 'الحالة', role: 'دوري', domain: 'المجال', organization: 'الجهة', stack: 'التقنيات',
    sections: {
      overview: 'نظرة عامة', challenge: 'التحدي في بيئة العمل', role: 'دوري ومسؤوليتي', architecture: 'معمارية النظام',
      approach: 'المنهج الهندسي', challenges: 'التحديات التقنية وطريقة معالجتها', stack: 'التقنيات المستخدمة',
      impact: 'الأثر على الأعمال', status: 'حالة المشروع', scope: 'النطاق المنفذ'
    },
    diagramNote: 'عرض مبسط لمسار البيانات الرئيسي، وليس المعمارية الفعلية لبيئة الإنتاج.',
    challengeL: 'التحدي', solutionL: 'المعالجة',
    prevCase: 'دراسة الحالة السابقة', nextCase: 'دراسة الحالة التالية', backToWork: 'العودة إلى الأعمال المختارة',
    professionalWork: 'عمل مهني', related: 'مرتبط',
    emailMe: 'البريد', copy: 'نسخ', copied: 'تم النسخ',
    footer: 'أفنان التميمي', rights: 'المملكة العربية السعودية',
    present: 'حتى الآن', since: 'منذ',
    practice: 'الخبرة المهنية', study: 'التركيز الأكاديمي',
    notFound: 'هذه الصفحة غير موجودة.', notFoundLink: 'الانتقال إلى الصفحة الرئيسية',
    resumeTitle: 'السيرة الذاتية', summary: 'الملخص', experienceT: 'الخبرات المهنية', selectedProjects: 'مشاريع مختارة',
    skillsT: 'المهارات التقنية', educationT: 'التعليم', portfolioLink: 'دراسات الحالة الكاملة',
    lastUpdated: 'آخر تحديث',
    workIntro: 'ستة أنظمة تعرض نطاق العمل: المشكلة، ودوري، والتصميم، والنتيجة.',
    expIntro: 'جهتان واتجاه واحد: من بناء الأنظمة إلى قيادة تصميمها وتسليمها.',
    capsIntro: 'ما أقدمه لفريق هندسي، مع التقنيات التي أستخدمها في كل مجال.',
    eduIntro: 'حيث تلتقي هندسة الأنظمة المؤسسية بعلوم البيانات.',
    contactCta: 'راسلني',
    hubTitle: 'المنصة المؤسسية', hubSub: 'Odoo · Python · PostgreSQL',
    topNode: 'البوابات · الواجهات البرمجية · الأجهزة', botNode: 'البيانات · التقارير · لوحات المعلومات',
    mapLabel: 'خريطة الأنظمة في هذا الملف', mapHint: 'اختر نظامًا لفتح دراسة الحالة',
    trajTitle: 'المسار المهني', laneWork: 'الخبرة المهنية', laneStudy: 'الدراسة', now: 'الآن',
    capsHint: 'اختر قدرة لعرض التقنيات المرتبطة بها.', techT: 'التقنيات',
    briefC: 'التحدي', briefR: 'دوري', briefO: 'النتيجة',
    impactLbl: 'النتائج', impactT: 'الأثر الهندسي', impactIntro: 'كيف تغيّرت العمليات بعد تشغيل هذه الأنظمة، كما يوثقها العمل المنفذ.',
    compare: 'قارن بين قبل وبعد', before: 'قبل', after: 'بعد', shiftsN: '٦ تحولات موثقة',
    deliveryT: 'التسليم والقيادة', deliveryIntro: 'الممارسة الهندسية التي صنعت هذه التحولات.', measured: 'نتائج مقيسة',
    sysDiagram: 'مخطط النظام',
    toc: 'في هذه الصفحة', workLbl: 'دراسات الحالة', stackShort: 'التقنيات الأساسية', exploreAll: 'استكشف الأنظمة الستة'
  }
};

/* ---------- identity ---------- */
export const profile = {
  en: {
    name: 'Afnan Altamimi',
    headline: 'Lead Software Engineer',
    headline2: 'Enterprise Systems & Technical Leadership',
    study: 'MSc Data Science — Nanyang Technological University (NTU), Singapore',
    value: 'I lead the design and delivery of enterprise systems that run core operations: workforce and payroll, education, finance, legal services and corporate governance.',
    facts: [
      { k: '5+ years', v: 'building enterprise software, since 2021' },
      { k: '30+', v: 'custom Odoo modules developed and maintained with my team' },
      { k: 'Lead', v: 'Software Developer and Technical Project Manager at Maten Investment Company' }
    ],
    domainsLabel: 'Systems I have built for',
    domains: ['Workforce and Saudi payroll', 'School operations', 'Finance and custody', 'Legal operations', 'Corporate governance', 'Integrations and messaging'],
    aboutTitle: 'Approach',
    about: [
      'My work sits where business rules meet software design. I take operational processes that are usually spread across spreadsheets, paper and separate tools, and turn them into connected systems with clear data models, approval paths and reporting.',
      'I care about systems that the next engineer can understand and extend, about solutions that fit the platform rather than fight it, and about rules that stay explainable when someone asks why a number changed.',
      'Alongside my work, I am studying for an MSc in Data Science at NTU Singapore, focusing on machine learning, natural language processing and data analytics.'
    ]
  },
  ar: {
    name: 'أفنان التميمي',
    headline: 'قائدة هندسة البرمجيات',
    headline2: 'الأنظمة المؤسسية والقيادة التقنية',
    study: 'ماجستير علوم البيانات — جامعة نانيانغ التقنية (NTU)، سنغافورة',
    value: 'أقود تصميم وتنفيذ أنظمة مؤسسية تدير العمليات الأساسية: القوى العاملة والرواتب، والتعليم، والمالية، والخدمات القانونية، والحوكمة المؤسسية.',
    facts: [
      { k: '+٥ سنوات', v: 'في بناء البرمجيات المؤسسية، منذ ٢٠٢١' },
      { k: '+٣٠', v: 'وحدة Odoo مخصصة طوّرتها وأصونها مع فريقي' },
      { k: 'قيادة', v: 'قائدة تطوير البرمجيات ومديرة المشاريع التقنية في Maten Investment Company' }
    ],
    domainsLabel: 'أنظمة بنيتها في مجالات',
    domains: ['القوى العاملة والرواتب السعودية', 'تشغيل المدارس', 'المالية والعهد', 'العمليات القانونية', 'الحوكمة المؤسسية', 'التكاملات والمراسلة'],
    aboutTitle: 'منهجي',
    about: [
      'يقع عملي عند التقاء قواعد الأعمال بتصميم البرمجيات. آخذ الإجراءات التشغيلية الموزعة عادة بين الجداول والأوراق والأدوات المنفصلة، وأحوّلها إلى أنظمة مترابطة بنماذج بيانات واضحة ومسارات اعتماد وتقارير.',
      'أهتم بأنظمة يفهمها المهندس الذي يأتي بعدي ويبني عليها، وبحلول تنسجم مع المنصة بدل أن تعاكسها، وبقواعد تبقى واضحة حين يسأل أحدهم لماذا تغيّر رقم ما.',
      'إلى جانب عملي، أدرس ماجستير علوم البيانات في جامعة نانيانغ التقنية في سنغافورة، مع تركيز على تعلم الآلة ومعالجة اللغات الطبيعية وتحليل البيانات.'
    ]
  }
};

/* ---------- experience ---------- */
export const experience = [
  {
    id: 'maten', org: 'Maten Investment Company', from: 2023, to: null,
    en: {
      title: 'Lead Software Developer | Technical Project Manager', period: 'Feb 2023 — Present', place: 'Saudi Arabia',
      scope: 'Lead the development team and own the technical delivery of the company’s enterprise applications across HR, payroll, education, finance and legal operations.',
      groups: [
        { t: 'Leadership and delivery', i: [
          'Lead a development team that develops and maintains 30+ custom Odoo modules.',
          'Turn cross-department requirements into scoped solutions, plan the work and coordinate implementation through to delivery.' ] },
        { t: 'Architecture and engineering', i: [
          'Designed integrated workforce workflows that connect attendance, work entries, timesheets, schedules, overtime, payroll deductions and approvals.',
          'Engineered employee performance and reward systems integrated with HR and payroll, and employee-facing portals.',
          'Designed and deployed a school management platform connecting students, guardians, teachers and administrators.' ] },
        { t: 'Platform and releases', i: [
          'Develop integrations, workflow automation, relational data models and user interfaces on Odoo versions 15 to 19.',
          'Work with Git, GitHub and Odoo.sh across staging and production environments, including debugging and release management.' ] }
      ]
    },
    ar: {
      title: 'قائدة تطوير البرمجيات | مديرة المشاريع التقنية', period: 'فبراير ٢٠٢٣ — حتى الآن', place: 'المملكة العربية السعودية',
      scope: 'أقود فريق التطوير وأتولى التنفيذ التقني للتطبيقات المؤسسية في الشركة، في مجالات الموارد البشرية والرواتب والتعليم والمالية والعمليات القانونية.',
      groups: [
        { t: 'القيادة والتنفيذ', i: [
          'قيادة فريق تطوير يطوّر ويصون أكثر من ٣٠ وحدة Odoo مخصصة.',
          'تحويل متطلبات الإدارات المختلفة إلى حلول محددة النطاق، وتخطيط العمل وتنسيق التنفيذ حتى التسليم.' ] },
        { t: 'المعمارية والهندسة', i: [
          'تصميم إجراءات متكاملة للقوى العاملة تربط الحضور وسجلات العمل وساعات العمل والجداول والعمل الإضافي وخصومات الرواتب والاعتمادات.',
          'هندسة أنظمة لأداء الموظفين ومكافآتهم متكاملة مع الموارد البشرية والرواتب، وبوابات خدمات للموظفين.',
          'تصميم وإطلاق منصة لإدارة المدارس تربط الطلاب وأولياء الأمور والمعلمين والإدارة.' ] },
        { t: 'المنصة والإصدارات', i: [
          'تطوير التكاملات وأتمتة الإجراءات ونماذج البيانات العلائقية وواجهات المستخدم على إصدارات Odoo من ١٥ إلى ١٩.',
          'العمل باستخدام Git وGitHub وOdoo.sh في بيئات الاختبار والإنتاج، بما يشمل تصحيح الأخطاء وإدارة الإصدارات.' ] }
      ]
    }
  },
  {
    id: 'citylaw', org: 'The City Law Firm', from: 2021, to: 2023,
    en: {
      title: 'Software Developer', period: 'Jan 2021 — Feb 2023', place: 'Saudi Arabia',
      scope: 'Built the firm’s legal operations software, from case and document management to compliance tracking and client communication.',
      groups: [
        { t: 'Systems built', i: [
          'Designed and developed an Odoo-based platform for litigation, legal consultations and regulatory documentation, with secure client access to case and consultation information.',
          'Developed corporate compliance and document-tracking workflows that support internal governance and process traceability.',
          'Integrated Telegram API notifications for real-time task updates and client communication.',
          'Automated internal workflows and built analytical reports and dashboards for legal and administrative teams.' ] }
      ]
    },
    ar: {
      title: 'مطوّرة برمجيات', period: 'يناير ٢٠٢١ — فبراير ٢٠٢٣', place: 'المملكة العربية السعودية',
      scope: 'بنيت برمجيات العمليات القانونية في المكتب، من إدارة القضايا والمستندات إلى متابعة الامتثال والتواصل مع العملاء.',
      groups: [
        { t: 'الأنظمة التي بنيتها', i: [
          'تصميم وتطوير منصة على Odoo للتقاضي والاستشارات القانونية والمستندات النظامية، مع وصول آمن للعملاء إلى معلومات قضاياهم واستشاراتهم.',
          'تطوير إجراءات للامتثال المؤسسي وتتبع المستندات تدعم الحوكمة الداخلية وإمكانية تتبع الإجراءات.',
          'تكامل إشعارات Telegram API لتحديثات المهام والتواصل مع العملاء لحظيًا.',
          'أتمتة الإجراءات الداخلية وبناء تقارير تحليلية ولوحات معلومات للفرق القانونية والإدارية.' ] }
      ]
    }
  }
];

/* ---------- capabilities (professional practice) ---------- */
export const capabilities = [
  { id: 'architecture',
    en: { t: 'Enterprise architecture and ERP engineering', d: 'Modular Odoo applications, data models and business logic that stay maintainable as requirements grow.', i: ['Odoo ERP 15–19', 'Odoo ORM', 'Python', 'PostgreSQL', 'Modular design'] },
    ar: { t: 'المعمارية المؤسسية وهندسة أنظمة ERP', d: 'تطبيقات Odoo معيارية ونماذج بيانات ومنطق أعمال تبقى قابلة للصيانة مع نمو المتطلبات.', i: ['Odoo ERP 15–19', 'Odoo ORM', 'Python', 'PostgreSQL', 'التصميم المعياري'] } },
  { id: 'process',
    en: { t: 'Business process automation', d: 'Approval paths, rule engines and scheduled processing for HR, payroll, finance, education and legal operations.', i: ['Workflow design', 'Business rules', 'Scheduled jobs', 'Document automation'] },
    ar: { t: 'أتمتة إجراءات الأعمال', d: 'مسارات اعتماد وقواعد أعمال ومعالجة مجدولة للموارد البشرية والرواتب والمالية والتعليم والعمليات القانونية.', i: ['تصميم الإجراءات', 'قواعد الأعمال', 'المهام المجدولة', 'أتمتة المستندات'] } },
  { id: 'integration',
    en: { t: 'Systems integration and data', d: 'Connecting devices, messaging channels and external services to business records, with synchronization and validation.', i: ['REST APIs', 'Webhooks', 'Hardware integration', 'Data synchronization', 'Relational modeling'] },
    ar: { t: 'تكامل الأنظمة والبيانات', d: 'ربط الأجهزة وقنوات المراسلة والخدمات الخارجية بسجلات الأعمال، مع المزامنة والتحقق من البيانات.', i: ['REST APIs', 'Webhooks', 'التكامل مع الأجهزة', 'مزامنة البيانات', 'النمذجة العلائقية'] } },
  { id: 'interfaces',
    en: { t: 'Portals, interfaces and reporting', d: 'Role-specific portals, interactive interfaces, dashboards and Arabic-first localization.', i: ['OWL', 'QWeb', 'JavaScript', 'Web portals', 'Dashboards'] },
    ar: { t: 'البوابات والواجهات والتقارير', d: 'بوابات مخصصة للأدوار وواجهات تفاعلية ولوحات معلومات وتعريب يضع العربية أولًا.', i: ['OWL', 'QWeb', 'JavaScript', 'البوابات الإلكترونية', 'لوحات المعلومات'] } },
  { id: 'access',
    en: { t: 'Access control', d: 'Role-based permissions, record rules, multi-company access and portal authentication with OTP verification.', i: ['RBAC', 'Record rules', 'Multi-company', 'OTP'] },
    ar: { t: 'التحكم في الصلاحيات', d: 'صلاحيات حسب الأدوار وقواعد السجلات والوصول متعدد الشركات والمصادقة في البوابات مع التحقق برمز OTP.', i: ['RBAC', 'قواعد السجلات', 'متعدد الشركات', 'OTP'] } },
  { id: 'delivery',
    en: { t: 'Technical leadership and delivery', d: 'Requirements analysis, solution design, team coordination and release management across staging and production.', i: ['Team leadership', 'Technical project management', 'Git and GitHub', 'Odoo.sh'] },
    ar: { t: 'القيادة التقنية والتسليم', d: 'تحليل المتطلبات وتصميم الحلول وتنسيق الفريق وإدارة الإصدارات بين بيئتي الاختبار والإنتاج.', i: ['قيادة الفرق', 'إدارة المشاريع التقنية', 'Git وGitHub', 'Odoo.sh'] } }
];

/* ---------- education ---------- */
export const education = {
  en: {
    degree: 'Master of Science in Data Science', school: 'Nanyang Technological University (NTU)', place: 'Singapore', period: '2026 — Present', status: 'In progress',
    intro: 'The programme builds on my enterprise engineering background with the methods of data science, including machine learning, data visualisation and data systems.',
    focusTitle: 'Areas of study', focus: ['Machine learning', 'Applied AI', 'Natural language processing', 'Data analytics and visualisation', 'Data systems'],
    courseTitle: 'Semester 1 coursework', courses: ['Data Science Thinking', 'Data Visualisation', 'Machine Learning', 'Data Systems'],
    nextTitle: 'Next', next: 'Academic projects and research will be added here as they are completed.'
  },
  ar: {
    degree: 'ماجستير العلوم في علوم البيانات', school: 'جامعة نانيانغ التقنية (NTU)', place: 'سنغافورة', period: '٢٠٢٦ — حتى الآن', status: 'قيد الدراسة',
    intro: 'يبني البرنامج على خبرتي في الهندسة المؤسسية بأساليب علوم البيانات، ومنها تعلم الآلة وعرض البيانات وأنظمة البيانات.',
    focusTitle: 'مجالات الدراسة', focus: ['تعلم الآلة', 'الذكاء الاصطناعي التطبيقي', 'معالجة اللغات الطبيعية', 'تحليل البيانات وعرضها', 'أنظمة البيانات'],
    courseTitle: 'مقررات الفصل الأول', courses: ['Data Science Thinking', 'Data Visualisation', 'Machine Learning', 'Data Systems'],
    nextTitle: 'لاحقًا', next: 'ستُضاف المشاريع الأكاديمية والأبحاث هنا عند اكتمالها.'
  }
};

export const contact = {
  en: { title: 'Let’s talk', text: 'For roles in enterprise engineering and technical leadership, in Saudi Arabia or internationally, email is the fastest way to reach me.', place: 'Based in Saudi Arabia' },
  ar: { title: 'لنتحدث', text: 'للفرص في الهندسة المؤسسية والقيادة التقنية، داخل المملكة أو خارجها، البريد الإلكتروني هو أسرع وسيلة للتواصل معي.', place: 'المملكة العربية السعودية' }
};

/* ---------- domains ---------- */
export const domains = {
  hr: { en: 'HR and payroll', ar: 'الموارد البشرية والرواتب' },
  education: { en: 'Education', ar: 'التعليم' },
  finance: { en: 'Finance', ar: 'المالية' },
  legal: { en: 'Legal and governance', ar: 'القانون والحوكمة' },
  platform: { en: 'Platform and integration', ar: 'المنصة والتكامل' }
};

/* status: delivered | deployed | ongoing (shown with the text below) */
export const statuses = {
  ongoing: { en: 'Ongoing — developed and maintained', ar: 'مستمر — تطوير وصيانة' },
  deployed: { en: 'Deployed', ar: 'مُطلق' },
  delivered: { en: 'Delivered', ar: 'مُسلَّم' },
  developed: { en: 'Developed', ar: 'مُطوَّر' }
};

/*
 * Case studies (own pages under /work/<slug>/). Ordered by professional value.
 * diagram: columns of nodes, left to right; each node {en, ar}; arrows connect consecutive columns.
 */
export const cases = [
  {
    slug: 'workforce-payroll', hue: '#A88BFF', short: { en: 'Workforce & payroll', ar: 'القوى العاملة والرواتب' }, motif: 'grid', domain: 'hr', org: 'Maten Investment Company', years: '2023 —', status: 'ongoing',
    aliases: ['workforce-payroll', 'attendance', 'biometric-integration'],
    stack: ['Python', 'Odoo ORM', 'Odoo HR & Payroll', 'PostgreSQL', 'REST API', 'XML / QWeb'],
    diagram: [
      [{ en: 'Biometric devices', ar: 'أجهزة البصمة' }, { en: 'Employee requests', ar: 'طلبات الموظفين' }],
      [{ en: 'Attendance and exceptions', ar: 'الحضور والاستثناءات' }],
      [{ en: 'Work entries by schedule', ar: 'سجلات العمل حسب الجدول' }],
      [{ en: 'Payroll adjustments', ar: 'تعديلات الرواتب' }, { en: 'Approvals', ar: 'الاعتمادات' }],
      [{ en: 'Payslips and reports', ar: 'مسيرات الرواتب والتقارير' }]
    ],
    en: {
      title: 'Integrated Workforce and Saudi Payroll Platform',
      dek: 'Connecting time records, working schedules and business rules to payroll, so that what happens on the floor is reflected correctly in what employees are paid.',
      role: 'Led the design of the integrated workflows and the development team that built them.',
      overview: 'An integrated workforce and payroll solution in a Saudi business context. It brings together attendance, late arrival, absence and corrections, working schedules, overtime and work trips, and carries their effect through work entries into payroll adjustments, approvals and payslips.',
      challenge: 'Attendance and payroll are usually handled as separate steps. Exceptions such as lateness, corrections, exemptions, leave and overtime have to be interpreted against different working schedules, and errors surface only at the end of the month. The business needed one connected flow, with rules applied consistently and every adjustment traceable to its source.',
      ownership: [
        'Designed the end-to-end workflow from attendance events to payroll.',
        'Led the development team and coordinated requirements with HR and payroll stakeholders.',
        'Owned the business rules for schedules, exceptions, deductions and approvals.'
      ],
      architecture: 'Attendance events arrive from biometric devices and from employee requests. They are validated against location and IP restrictions, matched to the employee’s working schedule and converted into work entries. Payroll then consumes those work entries together with contracts, debts, violations and penalties, and adjustments pass through approval before payslips are confirmed.',
      approach: [
        'Work entries are generated per schedule type, covering normal, flexible and multi-period schedules, breaks and shifts, so that payroll reads one consistent record instead of raw punches.',
        'Time-related requests such as corrections and exemptions follow their own approval path before they can affect pay.',
        'Deductions, penalties, debts and salary adjustments are separate, reviewable records rather than manual edits to the payslip.',
        'Biometric devices are integrated through the BioStar 2 API, with scheduled and real-time synchronization of users and attendance logs.'
      ],
      challenges: [
        ['Different working patterns: normal, flexible and multi-period schedules, shifts, breaks and work trips.', 'A schedule-aware work-entry layer that normalizes all of them before payroll runs.'],
        ['Attendance data arriving from several devices and from manual requests.', 'Device synchronization with log matching, combined with a correction and approval workflow for manual changes.'],
        ['Keeping payroll changes explainable.', 'Every deduction and adjustment is its own record linked to its cause, with approval before payslips are confirmed, plus reports and spreadsheet exports for review.']
      ],
      impact: [
        'One connected flow from attendance to payroll instead of separate manual steps.',
        'Business rules applied consistently across schedule types.',
        'Less manual transfer of attendance data from devices.',
        'Payroll adjustments that can be reviewed and traced back to their source.'
      ],
      scope: ['Attendance, lateness, absence, corrections, exemptions and leave', 'Normal, flexible and multi-period schedules; shifts, breaks, overtime and work trips', 'Location and IP-based attendance restrictions', 'Contracts, probation, debts, violations and penalties', 'Payroll deductions, payslip approval and clearance', 'Biometric device integration with BioStar 2', 'Payroll reports and spreadsheet exports'],
      statusNote: 'Part of the systems I lead at Maten Investment Company. Developed and maintained by my team.'
    },
    ar: {
      title: 'منظومة القوى العاملة والرواتب السعودية',
      dek: 'ربط سجلات الوقت وجداول العمل وقواعد الأعمال بالرواتب، حتى ينعكس ما يحدث فعليًا في العمل بشكل صحيح على ما يتقاضاه الموظف.',
      role: 'قدت تصميم الإجراءات المتكاملة وفريق التطوير الذي بناها.',
      overview: 'منظومة متكاملة للقوى العاملة والرواتب في سياق الأعمال السعودي. تجمع الحضور والتأخر والغياب والتصحيحات وجداول العمل والعمل الإضافي والمهمات، وتنقل أثرها عبر سجلات العمل إلى تعديلات الرواتب والاعتمادات ومسيرات الرواتب.',
      challenge: 'عادةً ما يُدار الحضور والرواتب كخطوتين منفصلتين، بينما تحتاج الاستثناءات مثل التأخر والتصحيح والإعفاء والإجازات والعمل الإضافي إلى تفسير وفق جداول عمل مختلفة، فتظهر الأخطاء في نهاية الشهر فقط. احتاجت الشركة إلى مسار واحد مترابط تُطبق فيه القواعد بشكل ثابت، ويمكن تتبع كل تعديل إلى مصدره.',
      ownership: [
        'تصميم الإجراء الكامل من أحداث الحضور حتى الرواتب.',
        'قيادة فريق التطوير وتنسيق المتطلبات مع فرق الموارد البشرية والرواتب.',
        'تحديد قواعد الأعمال للجداول والاستثناءات والخصومات والاعتمادات.'
      ],
      architecture: 'تصل أحداث الحضور من أجهزة البصمة ومن طلبات الموظفين، ويُتحقق منها وفق قيود الموقع وعنوان IP، ثم تُطابق مع جدول عمل الموظف وتتحول إلى سجلات عمل. بعد ذلك تقرأ الرواتب هذه السجلات مع العقود والمديونيات والمخالفات والجزاءات، وتمر التعديلات بالاعتماد قبل تأكيد مسيرات الرواتب.',
      approach: [
        'تُولّد سجلات العمل حسب نوع الجدول، العادي والمرن ومتعدد الفترات، مع الاستراحات والمناوبات، فتقرأ الرواتب سجلًا موحدًا بدل البصمات الخام.',
        'للطلبات المتعلقة بالوقت، مثل التصحيح والإعفاء، مسار اعتماد خاص قبل أن تؤثر على الراتب.',
        'الخصومات والجزاءات والمديونيات وتعديلات الرواتب سجلات مستقلة قابلة للمراجعة، وليست تعديلات يدوية على المسير.',
        'تُربط أجهزة البصمة عبر واجهات BioStar 2، مع مزامنة دورية ولحظية للمستخدمين وسجلات الحضور.'
      ],
      challenges: [
        ['أنماط عمل مختلفة: جداول عادية ومرنة ومتعددة الفترات، ومناوبات واستراحات ومهمات.', 'طبقة لسجلات العمل تراعي نوع الجدول وتوحّد كل ذلك قبل احتساب الرواتب.'],
        ['بيانات حضور تصل من عدة أجهزة ومن طلبات يدوية.', 'مزامنة الأجهزة مع مطابقة السجلات، إلى جانب إجراء للتصحيح والاعتماد للتعديلات اليدوية.'],
        ['إبقاء تغييرات الرواتب قابلة للتفسير.', 'كل خصم أو تعديل سجل مستقل مرتبط بسببه، يُعتمد قبل تأكيد المسير، مع تقارير وتصدير للجداول للمراجعة.']
      ],
      impact: [
        'مسار واحد مترابط من الحضور إلى الرواتب بدل خطوات يدوية منفصلة.',
        'تطبيق قواعد الأعمال بشكل ثابت على مختلف أنواع الجداول.',
        'تقليل النقل اليدوي لبيانات الحضور من الأجهزة.',
        'تعديلات رواتب يمكن مراجعتها وتتبعها إلى مصدرها.'
      ],
      scope: ['الحضور والتأخر والغياب والتصحيح والإعفاءات والإجازات', 'الجداول العادية والمرنة ومتعددة الفترات، والمناوبات والاستراحات والعمل الإضافي والمهمات', 'قيود الحضور حسب الموقع وعنوان IP', 'العقود وفترة التجربة والمديونيات والمخالفات والجزاءات', 'خصومات الرواتب واعتماد المسيرات والمخالصات', 'التكامل مع أجهزة البصمة عبر BioStar 2', 'تقارير الرواتب والتصدير إلى الجداول'],
      statusNote: 'جزء من الأنظمة التي أقودها في Maten Investment Company، يطوّرها ويصونها فريقي.'
    }
  },
  {
    slug: 'school-platform', hue: '#5CC8E8', short: { en: 'School platform', ar: 'منصة المدارس' }, motif: 'timetable', domain: 'education', org: 'Maten Investment Company', years: '2023 —', status: 'deployed',
    aliases: ['school-management', 'school', 'academic-scheduling', 'enrichment-enrollment'],
    stack: ['Python', 'Odoo ORM', 'PostgreSQL', 'OWL', 'QWeb', 'JavaScript', 'Web portals'],
    diagram: [
      [{ en: 'Admission and enrollment', ar: 'القبول والتسجيل' }],
      [{ en: 'Academic core', ar: 'النواة الأكاديمية' }, { en: 'Attendance and behavior', ar: 'الحضور والسلوك' }, { en: 'Fees and contracts', ar: 'الرسوم والعقود' }],
      [{ en: 'Role-based portals', ar: 'بوابات حسب الدور' }, { en: 'Dashboards and reports', ar: 'لوحات المعلومات والتقارير' }]
    ],
    en: {
      title: 'Integrated School Management Platform',
      dek: 'One platform for the academic, administrative and financial life of a school, with a dedicated experience for each role.',
      role: 'Designed and deployed the platform; led the team that develops and maintains it.',
      overview: 'A school management platform that connects administration, students, guardians, teachers, counselors and operational staff. It covers school structure, admission and enrollment, academic records, attendance and behavior, counseling, fees and contracts, and portals for every role.',
      challenge: 'A school runs on many connected processes: admission, timetables, grades, attendance, behavior, counseling and tuition. When each lives in a different place, staff duplicate work and guardians see only fragments. The platform had to model the whole school once and serve different people through the right interface.',
      ownership: [
        'Designed the platform and its data model across academic, administrative and financial areas.',
        'Led delivery of the portals, scheduling and enrichment-program extensions.',
        'Coordinated requirements with school administration and staff.'
      ],
      architecture: 'A shared academic core holds the school structure: stages, tracks, sections, classes, academic years and terms. Admission and enrollment create the student and guardian records that everything else references. Attendance, behavior, grades, counseling and fees attach to those records, and role-based portals and dashboards present them to students, guardians, teachers, counselors, observers and drivers.',
      approach: [
        'The school structure is modeled once and reused by timetables, grades, attendance and reporting, so the same class or term is never defined twice.',
        'Portals are separated by role, with national-ID based signup and OTP verification for portal access.',
        'Financial processes such as tuition, student contracts, discounts, invoicing and promissory notes are connected to enrollment rather than tracked apart from it.',
        'Timetable planning has an interactive OWL grid with filtering, teaching quotas, unavailable periods and overlap handling.'
      ],
      challenges: [
        ['Many user groups with different needs and permissions.', 'Separate portals and access rules per role on top of one shared data model.'],
        ['Timetables with teaching quotas, unavailable periods and overlapping periods or terms.', 'Scheduling rules built into the planning application, with an interactive grid for teachers and classes.'],
        ['Enrichment programs with limited capacity.', 'Online enrollment with student selection, capacity limits and waiting lists, linked to attendance and invoicing.']
      ],
      impact: [
        'Academic, administrative and financial processes connected in one system.',
        'Role-specific services for students, guardians, teachers and staff.',
        'School-wide operational visibility through dashboards and reports.'
      ],
      scope: ['Schools, stages, tracks, sections, classes, academic years, terms and vacations', 'Online admission, enrollment and registration', 'Subjects, exams, grades, assignments, weekly plans and virtual classes', 'Attendance, absence, behavior, permissions and student points', 'Counseling cases and programs, student councils and parent visits', 'Qiyas results and academic comparisons', 'Tuition, contracts, discounts, invoicing and promissory notes', 'Portals for students, guardians, teachers, counselors, observers and drivers', 'Timetable planning and enrichment-program enrollment'],
      statusNote: 'Designed and deployed at Maten Investment Company. Developed and maintained by my team.'
    },
    ar: {
      title: 'منظومة إدارة المدارس المتكاملة',
      dek: 'منصة واحدة للحياة الأكاديمية والإدارية والمالية للمدرسة، مع تجربة خاصة لكل دور.',
      role: 'صممت المنصة وأطلقتها، وأقود الفريق الذي يطوّرها ويصونها.',
      overview: 'منصة لإدارة المدارس تربط الإدارة والطلاب وأولياء الأمور والمعلمين والمرشدين والفرق التشغيلية. تغطي هيكلة المدرسة والقبول والتسجيل والسجلات الأكاديمية والحضور والسلوك والإرشاد والرسوم والعقود، وبوابات لكل دور.',
      challenge: 'تعمل المدرسة عبر إجراءات كثيرة مترابطة: القبول والجداول والدرجات والحضور والسلوك والإرشاد والرسوم. وعندما يكون كل منها في مكان مختلف يتكرر العمل، ولا يرى ولي الأمر إلا أجزاء متفرقة. وكان المطلوب منصة تمثّل المدرسة كاملة في مكان واحد، وتخدم كل فئة بالواجهة المناسبة لها.',
      ownership: [
        'تصميم المنصة ونموذج بياناتها في الجوانب الأكاديمية والإدارية والمالية.',
        'قيادة تنفيذ البوابات وامتدادات الجداول والبرامج الإثرائية.',
        'تنسيق المتطلبات مع إدارة المدرسة وفرق العمل.'
      ],
      architecture: 'تحمل نواة أكاديمية مشتركة هيكلة المدرسة: المراحل والمسارات والأقسام والفصول والسنوات والفصول الدراسية. وينشئ القبول والتسجيل سجلات الطلاب وأولياء الأمور التي يعتمد عليها كل ما عداها. ثم ترتبط بها سجلات الحضور والسلوك والدرجات والإرشاد والرسوم، وتعرضها البوابات ولوحات المعلومات للطلاب وأولياء الأمور والمعلمين والمرشدين والمراقبين والسائقين حسب الدور.',
      approach: [
        'تُمثَّل هيكلة المدرسة مرة واحدة وتستخدمها الجداول والدرجات والحضور والتقارير، فلا يُعرَّف الفصل أو الفصل الدراسي مرتين.',
        'البوابات منفصلة حسب الدور، مع التسجيل بالهوية الوطنية والتحقق برمز OTP للدخول.',
        'العمليات المالية كالرسوم وعقود الطلاب والخصومات والفواتير والسندات لأمر مرتبطة بالتسجيل، لا تُتابع بمعزل عنه.',
        'لتخطيط الجداول شبكة تفاعلية مبنية بـ OWL، مع الفلاتر وأنصبة المعلمين والفترات غير المتاحة ومعالجة التداخل.'
      ],
      challenges: [
        ['فئات مستخدمين كثيرة باحتياجات وصلاحيات مختلفة.', 'بوابات وقواعد وصول منفصلة لكل دور فوق نموذج بيانات واحد مشترك.'],
        ['جداول بأنصبة تدريس وفترات غير متاحة وتداخل في الفترات أو الفصول الدراسية.', 'قواعد جدولة مدمجة في تطبيق التخطيط، مع شبكة تفاعلية للمعلمين والفصول.'],
        ['برامج إثرائية بطاقة استيعابية محدودة.', 'تسجيل إلكتروني مع اختيار الطلاب وحدود للطاقة وقوائم انتظار، مرتبط بالحضور والفوترة.']
      ],
      impact: [
        'ربط العمليات الأكاديمية والإدارية والمالية في نظام واحد.',
        'خدمات مخصصة لكل دور للطلاب وأولياء الأمور والمعلمين والموظفين.',
        'رؤية تشغيلية على مستوى المدرسة عبر لوحات المعلومات والتقارير.'
      ],
      scope: ['المدارس والمراحل والمسارات والأقسام والفصول والسنوات والفصول الدراسية والإجازات', 'القبول والتسجيل الإلكتروني', 'المواد والاختبارات والدرجات والواجبات والخطط الأسبوعية والفصول الافتراضية', 'الحضور والغياب والسلوك والاستئذان ونقاط الطلاب', 'حالات وبرامج الإرشاد والمجالس الطلابية وزيارات أولياء الأمور', 'نتائج قياس والمقارنات الأكاديمية', 'الرسوم والعقود والخصومات والفواتير والسندات لأمر', 'بوابات للطلاب وأولياء الأمور والمعلمين والمرشدين والمراقبين والسائقين', 'تخطيط الجداول والتسجيل في البرامج الإثرائية'],
      statusNote: 'صُممت وأُطلقت في Maten Investment Company، ويطوّرها ويصونها فريقي.'
    }
  },
  {
    slug: 'legal-operations', hue: '#E9B872', short: { en: 'Legal operations', ar: 'العمليات القانونية' }, motif: 'pipeline', domain: 'legal', org: 'The City Law Firm', years: '2021 — 2023', status: 'delivered',
    aliases: ['legal-operations', 'legal', 'messaging-automation', 'telegram', 'reporting'],
    stack: ['Python', 'Odoo ORM', 'PostgreSQL', 'QWeb', 'Web portals', 'Telegram API'],
    diagram: [
      [{ en: 'Client requests', ar: 'طلبات العملاء' }],
      [{ en: 'Cases and litigation', ar: 'القضايا والتقاضي' }, { en: 'Consultations and services', ar: 'الاستشارات والخدمات' }],
      [{ en: 'Documents', ar: 'المستندات' }, { en: 'Tasks and service stages', ar: 'المهام ومراحل الخدمة' }],
      [{ en: 'Client portal', ar: 'بوابة العملاء' }, { en: 'Telegram updates', ar: 'تحديثات Telegram' }, { en: 'Reports', ar: 'التقارير' }]
    ],
    en: {
      title: 'Legal Operations and Case Management Platform',
      dek: 'Moving a law firm’s cases, consultations and documents onto one platform, with clients able to follow their own matters securely.',
      role: 'Designed and developed the platform as the firm’s software developer.',
      overview: 'A legal operations platform built on Odoo that connects litigation, legal consultations, service requests, documents, client portals and operational tracking, with Telegram notifications and analytical reporting.',
      challenge: 'Legal work produces many cases, deadlines and documents, and clients expect to know where their matter stands. Tracking this through files and messages makes follow-up slow and hard to audit. The firm needed digitized legal operations with secure client access.',
      ownership: [
        'Designed and developed the case, consultation and document workflows.',
        'Built the client-facing portal and secure access to case information.',
        'Integrated Telegram notifications and built reports and dashboards for legal and administrative teams.'
      ],
      architecture: 'Client requests become cases or consultation and contract-service requests. Each matter carries its documents, tasks and service stages. Clients see their own matters through a portal, the team receives Telegram updates on tasks, and management reads workload, quality and service-level reports.',
      approach: [
        'Cases, consultations and service requests are separate record types with their own classifications and stages, so each kind of legal work follows its own path.',
        'Documents and attachments are linked to the matter they belong to, not stored separately.',
        'Client access goes through a portal limited to the client’s own matters.',
        'Notifications are pushed to Telegram for real-time task updates and client communication.'
      ],
      challenges: [
        ['Different kinds of legal work in one system.', 'Distinct record types, classifications and service stages for litigation, consultations and contract services.'],
        ['Giving clients visibility without exposing other matters.', 'A client portal scoped to each client’s own cases and consultations.'],
        ['Keeping management informed.', 'Reports on workload, weekly tasks, quality and service levels.']
      ],
      impact: [
        'Digitized delivery of legal services.',
        'Clear visibility of cases for the firm and for clients.',
        'Traceable operational workflows and faster communication through notifications.'
      ],
      scope: ['Case and litigation management with classifications and legal tasks', 'Consultation and contract-service requests', 'Client-facing legal service portal', 'Helpdesk and service-delivery stages', 'Attachment and document workflows', 'Workload, weekly tasks, quality and SLA-related reporting', 'Telegram API notifications'],
      statusNote: 'Delivered at The City Law Firm (2021–2023).'
    },
    ar: {
      title: 'منصة العمليات والخدمات القانونية',
      dek: 'نقل قضايا المكتب واستشاراته ومستنداته إلى منصة واحدة، مع تمكين العملاء من متابعة قضاياهم بأمان.',
      role: 'صممت المنصة وطوّرتها بصفتي مطوّرة البرمجيات في المكتب.',
      overview: 'منصة للعمليات القانونية مبنية على Odoo تربط التقاضي والاستشارات القانونية وطلبات الخدمات والمستندات وبوابات العملاء والمتابعة التشغيلية، مع إشعارات Telegram وتقارير تحليلية.',
      challenge: 'ينتج العمل القانوني قضايا ومواعيد ومستندات كثيرة، ويتوقع العميل أن يعرف موقف قضيته. وإدارة ذلك عبر الملفات والرسائل تُبطئ المتابعة وتصعّب التدقيق. احتاج المكتب إلى رقمنة عملياته القانونية مع وصول آمن للعملاء.',
      ownership: [
        'تصميم وتطوير إجراءات القضايا والاستشارات والمستندات.',
        'بناء بوابة العملاء والوصول الآمن إلى معلومات القضايا.',
        'تكامل إشعارات Telegram وبناء التقارير ولوحات المعلومات للفرق القانونية والإدارية.'
      ],
      architecture: 'تتحول طلبات العملاء إلى قضايا أو طلبات استشارات وخدمات عقود، ولكل منها مستنداتها ومهامها ومراحل خدمتها. يرى العميل قضاياه عبر البوابة، ويتلقى الفريق تحديثات المهام عبر Telegram، وتطّلع الإدارة على تقارير أعباء العمل والجودة ومستويات الخدمة.',
      approach: [
        'القضايا والاستشارات وطلبات الخدمات أنواع سجلات منفصلة لكل منها تصنيفاتها ومراحلها، فيسير كل نوع من العمل القانوني في مساره الخاص.',
        'المستندات والمرفقات مرتبطة بالقضية التي تخصها، ولا تُحفظ بمعزل عنها.',
        'وصول العميل عبر بوابة تقتصر على قضاياه هو.',
        'تُرسل الإشعارات إلى Telegram لتحديثات المهام والتواصل مع العملاء لحظيًا.'
      ],
      challenges: [
        ['أنواع مختلفة من العمل القانوني في نظام واحد.', 'أنواع سجلات وتصنيفات ومراحل خدمة مستقلة للتقاضي والاستشارات وخدمات العقود.'],
        ['إتاحة الاطلاع للعميل دون كشف قضايا الآخرين.', 'بوابة عملاء تقتصر على قضايا كل عميل واستشاراته.'],
        ['إبقاء الإدارة على اطلاع.', 'تقارير عن أعباء العمل والمهام الأسبوعية والجودة ومستويات الخدمة.']
      ],
      impact: [
        'رقمنة تقديم الخدمات القانونية.',
        'وضوح متابعة القضايا للمكتب وللعملاء.',
        'إجراءات تشغيلية قابلة للتتبع وتواصل أسرع عبر الإشعارات.'
      ],
      scope: ['إدارة القضايا والتقاضي مع التصنيفات والمهام القانونية', 'طلبات الاستشارات وخدمات العقود', 'بوابة العملاء للخدمات القانونية', 'التذاكر ومراحل تقديم الخدمة', 'إجراءات المرفقات والمستندات', 'تقارير أعباء العمل والمهام الأسبوعية والجودة ومستويات الخدمة', 'إشعارات Telegram API'],
      statusNote: 'سُلّمت في The City Law Firm (٢٠٢١–٢٠٢٣).'
    }
  },
  {
    slug: 'financial-custody', hue: '#6ED6A6', short: { en: 'Finance & custody', ar: 'المالية والعهد' }, motif: 'ledger', domain: 'finance', org: null, years: null, status: 'developed',
    aliases: ['financial-custody'],
    stack: ['Python', 'Odoo ORM', 'Odoo Accounting', 'PostgreSQL', 'QWeb reports'],
    diagram: [
      [{ en: 'Expense and purchase requests', ar: 'طلبات المصروفات والشراء' }, { en: 'Custody requests', ar: 'طلبات العهد' }],
      [{ en: 'Multi-level approvals', ar: 'اعتمادات متعددة المستويات' }],
      [{ en: 'Settlement and payment', ar: 'التسوية والصرف' }],
      [{ en: 'Accounting entries', ar: 'القيود المحاسبية' }, { en: 'Budgets and reports', ar: 'الموازنات والتقارير' }]
    ],
    en: {
      title: 'Enterprise Financial and Custody Management',
      dek: 'Giving every expense, purchase request and custody a clear owner, an approval path and a place in the accounts.',
      role: 'Engineering contribution to the custom financial workflows.',
      overview: 'Customized financial workflows for expenses, purchase requests, allowances and commissions, cash and asset custody, settlements and payments, connected to accounting, tax, journals, assets and analytic budgets.',
      challenge: 'Financial requests pass through several departments before money moves, and custody of cash or assets has to be tracked until it is settled or handed back. Without a structured flow, approvals and outstanding custody are hard to follow.',
      ownership: [
        'Developed request, approval, custody and settlement workflows.',
        'Extended accounting, tax, journal, asset and analytic-budget behavior to fit those workflows.'
      ],
      architecture: 'Requests for expenses, purchases, allowances, bonuses, commissions and custody move through administrative, HR and accounting approvals. Approved items are settled and paid, and the resulting entries reach accounting, assets and analytic budgets, where reports show the position.',
      approach: [
        'Temporary and permanent cash custody and asset custody are tracked as records with an owner until settlement or handover.',
        'Approval steps follow the department that owns each decision: administrative, HR or accounting.',
        'Accounting, sales-order, customer-classification and fiscal-year customizations keep reporting aligned with the new workflows.'
      ],
      challenges: [
        ['Following custody until it is closed.', 'Custody records with handover and settlement steps, for both cash and assets.'],
        ['Approvals that cross several departments.', 'Configured approval stages per request type.']
      ],
      impact: [
        'Financial requests, custody, approvals and accounting connected in one structured flow.',
        'Clear follow-up of outstanding custody and pending approvals.'
      ],
      scope: ['Expense and purchase-request management', 'Allowance, bonus and commission requests', 'Administrative, HR and accounting approvals', 'Temporary and permanent cash custody', 'Asset custody and handover', 'Settlement and payment workflow', 'Accounting, tax, journal, asset and analytic-budget extensions', 'Sales order, customer classification, fiscal year and report customizations'],
      statusNote: 'Developed as part of my professional work.'
    },
    ar: {
      title: 'منظومة الإدارة المالية والعهد المؤسسية',
      dek: 'لكل مصروف وطلب شراء وعهدة مالك واضح ومسار اعتماد ومكان في الحسابات.',
      role: 'مساهمة هندسية في تطوير الإجراءات المالية المخصصة.',
      overview: 'إجراءات مالية مخصصة للمصروفات وطلبات الشراء والبدلات والعمولات والعهد المالية والعينية والتسويات والصرف، مرتبطة بالمحاسبة والضرائب والقيود والأصول والموازنات التحليلية.',
      challenge: 'تمر الطلبات المالية بعدة إدارات قبل الصرف، ويجب تتبع العهد المالية أو العينية حتى تسويتها أو إعادتها. ومن دون مسار منظم يصعب متابعة الاعتمادات والعهد المفتوحة.',
      ownership: [
        'تطوير إجراءات الطلبات والاعتمادات والعهد والتسويات.',
        'توسيع سلوك المحاسبة والضرائب والقيود والأصول والموازنات التحليلية ليتوافق مع هذه الإجراءات.'
      ],
      architecture: 'تمر طلبات المصروفات والشراء والبدلات والمكافآت والعمولات والعهد عبر اعتمادات إدارية وموارد بشرية ومحاسبية. ثم تُسوّى البنود المعتمدة وتُصرف، وتصل قيودها إلى المحاسبة والأصول والموازنات التحليلية حيث تعرض التقارير الوضع.',
      approach: [
        'تُتابع العهد المالية المؤقتة والمستديمة والعهد العينية كسجلات لها مالك حتى التسوية أو التسليم.',
        'تتبع خطوات الاعتماد الإدارة المسؤولة عن كل قرار: الإدارية أو الموارد البشرية أو المحاسبة.',
        'تخصيصات المحاسبة وأوامر البيع وتصنيفات العملاء والسنة المالية تُبقي التقارير متسقة مع الإجراءات الجديدة.'
      ],
      challenges: [
        ['متابعة العهدة حتى إغلاقها.', 'سجلات عهد بخطوات تسليم وتسوية للعهد المالية والعينية.'],
        ['اعتمادات تمر بعدة إدارات.', 'مراحل اعتماد مهيأة لكل نوع من الطلبات.']
      ],
      impact: [
        'ربط الطلبات المالية والعهد والاعتمادات والمحاسبة في مسار منظم واحد.',
        'متابعة واضحة للعهد المفتوحة والاعتمادات المعلقة.'
      ],
      scope: ['إدارة المصروفات وطلبات الشراء', 'طلبات البدلات والمكافآت والعمولات', 'الاعتمادات الإدارية والمالية والموارد البشرية', 'العهد المالية المؤقتة والمستديمة', 'العهد العينية وتسليم الأصول', 'التسويات وإجراءات الصرف', 'تخصيص المحاسبة والضرائب والقيود والأصول والموازنات التحليلية', 'تخصيص أوامر البيع وتصنيفات العملاء والسنة المالية والتقارير'],
      statusNote: 'طُوّرت ضمن عملي المهني.'
    }
  },
  {
    slug: 'governance-compliance', hue: '#EE8FBF', short: { en: 'Governance', ar: 'الحوكمة' }, motif: 'vote', domain: 'legal', org: 'The City Law Firm', years: '2021 — 2023', status: 'delivered',
    aliases: ['compliance-governance', 'compliance'],
    stack: ['Python', 'Odoo ORM', 'PostgreSQL', 'QWeb reports'],
    diagram: [
      [{ en: 'Organizations and activities', ar: 'المنشآت والأنشطة' }],
      [{ en: 'Compliance requirements', ar: 'متطلبات الامتثال' }, { en: 'Boards and assemblies', ar: 'المجالس والجمعيات' }],
      [{ en: 'Obligations and violations', ar: 'الالتزامات والمخالفات' }, { en: 'Meetings, votes and decisions', ar: 'الاجتماعات والتصويت والقرارات' }],
      [{ en: 'Compliance reports', ar: 'تقارير الامتثال' }, { en: 'Minutes and signatures', ar: 'المحاضر والتوقيعات' }]
    ],
    en: {
      title: 'Corporate Compliance and Digital Governance',
      dek: 'Turning regulatory obligations and board-level decisions into structured, traceable records.',
      role: 'Developed the compliance and document-tracking workflows.',
      overview: 'Enterprise applications for tracking regulatory obligations and running formal governance: assemblies, boards and committees, meetings, agenda items, votes, decisions, minutes and signatures.',
      challenge: 'Regulatory obligations depend on the type of organization and its activities, and governance decisions need a clear record of who was invited, who attended, what was voted on and what was decided. Spread across documents, both are hard to follow and to audit.',
      ownership: [
        'Developed corporate compliance and document-tracking workflows that support internal governance and traceability.'
      ],
      architecture: 'Organizations are classified by system, type and activity, which determines the compliance questions and requirements that apply. Obligations, violations and penalties are tracked against them. In parallel, governance bodies run meetings with invitations, attendance, agenda items, discussions, votes and decisions, closed by minutes, signatures and objections.',
      approach: [
        'Compliance requirements are configured, not hard-coded, so they can follow the organization’s classification.',
        'Every governance step from invitation to minutes is its own record, which keeps decisions traceable.'
      ],
      challenges: [
        ['Requirements that differ by organization type and activity.', 'Configurable questions and requirements driven by classification.'],
        ['Making decisions auditable.', 'Structured records for agenda items, votes, decisions, signatures and objections.']
      ],
      impact: [
        'Structured follow-up of regulatory obligations.',
        'Traceable meetings and decisions for formal governance.'
      ],
      scope: ['Classification of organizations, systems, types and activities', 'Configurable compliance questions and requirements', 'Obligations, violations and penalties where defined', 'Compliance reports', 'Assemblies, partners, boards and committees', 'Invitations, attendance, agenda items, discussions, votes and decisions', 'Minutes, signatures and objections'],
      statusNote: 'Compliance and document-tracking workflows delivered at The City Law Firm (2021–2023).'
    },
    ar: {
      title: 'الامتثال المؤسسي والحوكمة الرقمية',
      dek: 'تحويل الالتزامات النظامية وقرارات مجالس الإدارة إلى سجلات منظمة يمكن تتبعها.',
      role: 'طوّرت إجراءات الامتثال وتتبع المستندات.',
      overview: 'تطبيقات مؤسسية لمتابعة الالتزامات النظامية وإدارة الحوكمة الرسمية: الجمعيات ومجالس الإدارة واللجان والاجتماعات وبنود جدول الأعمال والتصويت والقرارات والمحاضر والتوقيعات.',
      challenge: 'تعتمد الالتزامات النظامية على نوع المنشأة وأنشطتها، وتحتاج قرارات الحوكمة إلى سجل واضح بمن دُعي ومن حضر وما صُوّت عليه وما تقرر. وعندما يتوزع ذلك بين المستندات يصعب متابعته وتدقيقه.',
      ownership: [
        'تطوير إجراءات الامتثال المؤسسي وتتبع المستندات لدعم الحوكمة الداخلية وإمكانية التتبع.'
      ],
      architecture: 'تُصنَّف المنشآت حسب النظام والنوع والنشاط، وهذا التصنيف يحدد أسئلة الامتثال ومتطلباته المنطبقة، وتُتابع الالتزامات والمخالفات والجزاءات بناءً عليها. وبالتوازي تعقد جهات الحوكمة اجتماعاتها بالدعوات والحضور وبنود الجدول والمناقشات والتصويت والقرارات، وتُختم بالمحاضر والتوقيعات والاعتراضات.',
      approach: [
        'تُهيّأ متطلبات الامتثال من الإعدادات بدل كتابتها في الكود، وتتبع تصنيف المنشأة.',
        'كل خطوة في الحوكمة، من الدعوة إلى المحضر، سجل مستقل، مما يبقي القرارات قابلة للتتبع.'
      ],
      challenges: [
        ['متطلبات تختلف حسب نوع المنشأة ونشاطها.', 'أسئلة ومتطلبات قابلة للتهيئة يحددها التصنيف.'],
        ['جعل القرارات قابلة للتدقيق.', 'سجلات منظمة لبنود الجدول والتصويت والقرارات والتوقيعات والاعتراضات.']
      ],
      impact: [
        'متابعة منظمة للالتزامات النظامية.',
        'اجتماعات وقرارات قابلة للتتبع في الحوكمة الرسمية.'
      ],
      scope: ['تصنيف المنشآت والأنظمة والأنواع والأنشطة', 'أسئلة ومتطلبات امتثال قابلة للتهيئة', 'الالتزامات والمخالفات والجزاءات حيث تكون معرّفة', 'تقارير الامتثال', 'الجمعيات والشركاء ومجالس الإدارة واللجان', 'الدعوات والحضور وبنود الجدول والمناقشات والتصويت والقرارات', 'المحاضر والتوقيعات والاعتراضات'],
      statusNote: 'سُلّمت إجراءات الامتثال وتتبع المستندات في The City Law Firm (٢٠٢١–٢٠٢٣).'
    }
  },
  {
    slug: 'legal-document-automation', hue: '#8FA9FF', short: { en: 'Legal documents', ar: 'المستندات القانونية' }, motif: 'doc', domain: 'legal', org: null, years: null, status: 'developed',
    aliases: ['legal-document-automation'],
    stack: ['Python', 'Odoo ORM', 'PostgreSQL', 'QWeb', 'Bilingual templates'],
    diagram: [
      [{ en: 'Templates and clauses', ar: 'القوالب والبنود' }],
      [{ en: 'Variables and options', ar: 'المتغيرات والخيارات' }, { en: 'Parties and terms', ar: 'الأطراف والشروط' }],
      [{ en: 'Draft and review', ar: 'المسودة والمراجعة' }],
      [{ en: 'Generated document', ar: 'المستند النهائي' }]
    ],
    en: {
      title: 'Dynamic Legal Document and Contract Automation',
      dek: 'Building contracts, standard forms and legal notices from reusable clauses and variables instead of starting from a blank page.',
      role: 'Engineering contribution to the template and generation workflows.',
      overview: 'Configurable generation of legal documents and contracts, standardized forms, internal labor regulations and legal notification documents, with drafting, submission and review before a document is produced.',
      challenge: 'Contracts and legal forms repeat the same structures with different parties, terms and options. Writing each by hand is slow and invites inconsistency, especially when documents are bilingual.',
      ownership: [
        'Developed the dynamic template, clause and variable model and the drafting and review workflow.'
      ],
      architecture: 'A template defines clauses, options and replacement variables. A user selects the options, adds parties, tables and payment terms, and submits a draft for review. The approved draft produces the final bilingual document. The same model supports labor regulation sections and violation categories, and legal notices with recipients and request tracking.',
      approach: [
        'Documents are assembled from structured parts, clauses, variables and selections, so a change in a template applies everywhere it is used.',
        'Bilingual content is part of the template model, not a separate copy.'
      ],
      challenges: [
        ['Many variations of similar documents.', 'Reusable templates with options and variables.'],
        ['Arabic and English versions that must match.', 'Bilingual content held in the same template.']
      ],
      impact: [
        'Reusable, configurable legal document workflows.',
        'More structured and consistent document preparation.'
      ],
      scope: ['Dynamic contract and form templates', 'Clauses, options, replacement variables and selections', 'Related parties, tables and payment terms', 'Bilingual document content', 'Labor regulation sections and violation categories', 'Drafting, submission, review and generation', 'Legal notification templates, recipients and request tracking'],
      statusNote: 'Developed as part of my professional work.'
    },
    ar: {
      title: 'أتمتة العقود والمستندات القانونية',
      dek: 'بناء العقود والنماذج والإشعارات القانونية من بنود ومتغيرات قابلة لإعادة الاستخدام، بدل البدء من صفحة فارغة.',
      role: 'مساهمة هندسية في تطوير القوالب وإجراءات توليد المستندات.',
      overview: 'نظام قابل للتهيئة لتوليد المستندات القانونية والعقود والنماذج الموحدة ولوائح تنظيم العمل والإشعارات القانونية، يمر فيه كل مستند بالمسودة والتقديم والمراجعة قبل إصداره.',
      challenge: 'تتكرر في العقود والنماذج القانونية البنية نفسها مع اختلاف الأطراف والشروط والخيارات. وكتابة كل منها يدويًا بطيئة وتفتح الباب لعدم الاتساق، خاصة عندما تكون المستندات بلغتين.',
      ownership: [
        'تطوير نموذج القوالب والبنود والمتغيرات وإجراء المسودة والمراجعة.'
      ],
      architecture: 'يحدد القالب البنود والخيارات والمتغيرات. يختار المستخدم الخيارات ويضيف الأطراف والجداول وشروط الدفع، ثم يقدّم المسودة للمراجعة، وتُنتج المسودة المعتمدة المستند النهائي باللغتين. ويدعم النموذج نفسه أقسام لوائح تنظيم العمل وتصنيفات المخالفات، والإشعارات القانونية بمستلميها ومتابعة طلباتها.',
      approach: [
        'تُجمَّع المستندات من أجزاء منظمة، بنود ومتغيرات وخيارات، فيسري أي تعديل على القالب في كل مكان يُستخدم فيه.',
        'المحتوى باللغتين جزء من نموذج القالب، وليس نسخة منفصلة.'
      ],
      challenges: [
        ['صيغ كثيرة لمستندات متشابهة.', 'قوالب قابلة لإعادة الاستخدام بخيارات ومتغيرات.'],
        ['نسخ عربية وإنجليزية يجب أن تتطابق.', 'محتوى باللغتين داخل القالب نفسه.']
      ],
      impact: [
        'إجراءات مستندات قانونية قابلة لإعادة الاستخدام والتهيئة.',
        'إعداد أكثر تنظيمًا واتساقًا للمستندات.'
      ],
      scope: ['قوالب ديناميكية للعقود والنماذج', 'البنود والخيارات والمتغيرات وحقول الاختيار', 'الأطراف والجداول وشروط الدفع', 'محتوى المستندات باللغتين', 'أقسام لوائح تنظيم العمل وتصنيفات المخالفات', 'المسودة والتقديم والمراجعة والتوليد', 'قوالب الإشعارات القانونية والمستلمون ومتابعة الطلبات'],
      statusNote: 'طُوّرت ضمن عملي المهني.'
    }
  }
];

/* ---------- archive (on the home page; no separate pages) ---------- */
export const archive = [
  { id: 'employee-services', domain: 'hr', org: null, status: 'developed', related: 'workforce-payroll',
    en: { title: 'Employee self-service and talent management', text: 'Employee portal for attendance corrections, leave and approvals, tasks and time, employee documents with expiry reminders, personnel and appraisal records, and recruitment with applicant qualifications and résumés.', tags: ['Employee portals', 'HRIS', 'Recruitment', 'Access control'] },
    ar: { title: 'الخدمات الذاتية وإدارة الموظفين والتوظيف', text: 'بوابة للموظفين لتصحيح الحضور والإجازات والموافقات والمهام والوقت، ومستندات الموظفين مع تذكيرات الانتهاء، والسجلات الوظيفية وسجلات التقييم، والتوظيف مع مؤهلات المتقدمين وسيرهم الذاتية.', tags: ['بوابات الموظفين', 'أنظمة الموارد البشرية', 'التوظيف', 'الصلاحيات'] } },
  { id: 'performance-gamification', domain: 'hr', org: 'Maten Investment Company', status: 'ongoing', related: 'workforce-payroll',
    en: { title: 'Employee performance, assessment and rewards', text: 'Configurable points, levels and rewards, automated and recurring points, remote-work rewards, onboarding, and management of Birkman assessment records, integrated with HR and payroll.', tags: ['Business rules', 'HR automation', 'Assessment data'] },
    ar: { title: 'أداء الموظفين والتقييم والمكافآت', text: 'نقاط ومستويات ومكافآت قابلة للتهيئة، ونقاط آلية ودورية، ومكافآت العمل عن بُعد، وتأهيل الموظفين الجدد، وإدارة سجلات تقييمات Birkman، بتكامل مع الموارد البشرية والرواتب.', tags: ['قواعد الأعمال', 'أتمتة الموارد البشرية', 'بيانات التقييم'] } },
  { id: 'messaging-automation', domain: 'platform', org: null, status: 'developed', related: 'legal-operations',
    en: { title: 'Enterprise messaging and workflow automation', text: 'Telegram API integrations, customized WhatsApp and helpdesk messaging, application notifications and employee announcements, webhook integrations and scheduled synchronization jobs with error logging and retries.', tags: ['Telegram API', 'Webhooks', 'Scheduled jobs', 'Messaging'] },
    ar: { title: 'المراسلة المؤسسية وأتمتة الإجراءات', text: 'تكاملات Telegram API، وتخصيص المراسلة عبر WhatsApp والتذاكر، وإشعارات التطبيقات وإعلانات الموظفين، وتكاملات Webhooks ومهام مزامنة مجدولة مع تسجيل الأخطاء وإعادة المحاولة.', tags: ['Telegram API', 'Webhooks', 'المهام المجدولة', 'المراسلة'] } },
  { id: 'erp-platform-engineering', domain: 'platform', org: null, status: 'ongoing', related: null,
    en: { title: 'ERP platform engineering', text: 'The shared engineering behind the systems above: custom module design and maintenance, data models and cross-module integration, interface and report customization, Arabic typography and language switching, issue tracking, and release management across staging and production.', tags: ['ERP architecture', 'Modular development', 'Localization', 'Releases'] },
    ar: { title: 'هندسة منصة ERP', text: 'العمل الهندسي المشترك خلف الأنظمة السابقة: تصميم الوحدات المخصصة وصيانتها، ونماذج البيانات والتكامل بين الوحدات، وتخصيص الواجهات والتقارير، والخطوط العربية والتبديل بين اللغات، ومتابعة المشكلات، وإدارة الإصدارات بين بيئتي الاختبار والإنتاج.', tags: ['معمارية ERP', 'التطوير المعياري', 'التعريب', 'الإصدارات'] } }
];

/* Older shared links: #project-<old id> → new location */
export const legacy = (() => {
  const m = {};
  cases.forEach(c => c.aliases.forEach(a => { m[a] = `/work/${c.slug}/`; }));
  archive.forEach(a => { if (!m[a.id]) m[a.id] = `/#a-${a.id}`; });
  m.erp = '/#a-erp-platform-engineering';
  m['biometric-integration'] = '/work/workforce-payroll/';
  return m;
})();

/* ---------- résumé (public; no phone, no undergraduate entry) ---------- */
export const resume = {
  en: {
    summary: 'Lead software engineer and technical project manager with 5+ years designing, building and delivering enterprise applications for HR and payroll, education, finance, legal services and corporate governance. Leads a development team that develops and maintains 30+ custom Odoo modules, with hands-on work in Python, JavaScript, PostgreSQL, workflow automation and systems integration. Currently studying for an MSc in Data Science at NTU Singapore.',
    projects: [
      ['workforce-payroll', 'Integrated attendance, schedules, work entries, overtime, payroll adjustments and approvals, including biometric device integration.'],
      ['school-platform', 'Designed and deployed connected workflows for students, guardians, teachers and administration: admission, academic records, attendance, portals, reporting and fees.'],
      ['legal-operations', 'Digitized case, consultation, client portal, document and legal service workflows, with Telegram notifications.'],
      ['financial-custody', 'Customized expense, purchasing, cash and asset custody, settlement and financial approval processes.'],
      ['governance-compliance', 'Structured obligation, meeting, decision and voting workflows.'],
      ['legal-document-automation', 'Configurable contract and document generation from reusable clauses, variables and templates.']
    ],
    skills: [
      ['Engineering', 'Python, JavaScript, SQL, PostgreSQL, XML, HTML, CSS; Odoo ERP 15–19, Odoo ORM, OWL, QWeb'],
      ['Architecture and data', 'ERP architecture, modular development, relational data modeling, workflow automation, document management'],
      ['Integration', 'REST APIs, webhooks, hardware integration, messaging integrations, data synchronization, scheduled jobs'],
      ['Delivery', 'Git, GitHub, Odoo.sh, staging and production environments, debugging, release management'],
      ['Leadership', 'Development team leadership, technical project management, requirements analysis, solution design'],
      ['Access and reporting', 'Role-based access control, record rules, multi-company access, portal authentication, dashboards']
    ]
  },
  ar: {
    summary: 'قائدة هندسة برمجيات ومديرة مشاريع تقنية بخبرة تتجاوز خمس سنوات في تصميم وبناء وتسليم تطبيقات مؤسسية للموارد البشرية والرواتب والتعليم والمالية والخدمات القانونية والحوكمة المؤسسية. أقود فريق تطوير يطوّر ويصون أكثر من ٣٠ وحدة Odoo مخصصة، مع عمل مباشر في Python وJavaScript وPostgreSQL وأتمتة الإجراءات وتكامل الأنظمة. أدرس حاليًا ماجستير علوم البيانات في جامعة نانيانغ التقنية في سنغافورة.',
    projects: [
      ['workforce-payroll', 'ربط الحضور والجداول وسجلات العمل والعمل الإضافي وتعديلات الرواتب والاعتمادات، بما يشمل التكامل مع أجهزة البصمة.'],
      ['school-platform', 'تصميم وإطلاق إجراءات مترابطة للطلاب وأولياء الأمور والمعلمين والإدارة: القبول والسجلات الأكاديمية والحضور والبوابات والتقارير والرسوم.'],
      ['legal-operations', 'رقمنة إجراءات القضايا والاستشارات وبوابة العملاء والمستندات والخدمات القانونية، مع إشعارات Telegram.'],
      ['financial-custody', 'تخصيص إجراءات المصروفات والشراء والعهد المالية والعينية والتسويات والاعتمادات المالية.'],
      ['governance-compliance', 'إجراءات منظمة للالتزامات والاجتماعات والقرارات والتصويت.'],
      ['legal-document-automation', 'توليد العقود والمستندات من بنود ومتغيرات وقوالب قابلة لإعادة الاستخدام.']
    ],
    skills: [
      ['الهندسة', 'Python وJavaScript وSQL وPostgreSQL وXML وHTML وCSS؛ Odoo ERP 15–19 وOdoo ORM وOWL وQWeb'],
      ['المعمارية والبيانات', 'معمارية أنظمة ERP، والتطوير المعياري، ونمذجة البيانات العلائقية، وأتمتة الإجراءات، وإدارة المستندات'],
      ['التكامل', 'REST APIs وWebhooks والتكامل مع الأجهزة وتكاملات المراسلة ومزامنة البيانات والمهام المجدولة'],
      ['التسليم', 'Git وGitHub وOdoo.sh، وبيئات الاختبار والإنتاج، وتصحيح الأخطاء، وإدارة الإصدارات'],
      ['القيادة', 'قيادة فرق التطوير، وإدارة المشاريع التقنية، وتحليل المتطلبات، وتصميم الحلول'],
      ['الصلاحيات والتقارير', 'التحكم في الصلاحيات حسب الأدوار، وقواعد السجلات، والوصول متعدد الشركات، والمصادقة في البوابات، ولوحات المعلومات']
    ]
  }
};

/*
 * Refinement layer (29 Dec 2026).
 * caseExtra: per-case engineering diagram labels, integration tags and a three-line brief
 * (challenge, my part, result) used on the home explorer and at the top of each case page.
 * Every line restates approved case content; nothing here adds a claim.
 */
export const caseExtra = {
  'workforce-payroll': {
    layers: [{ en: 'Sources', ar: 'المصادر' }, { en: 'Validation', ar: 'التحقق' }, { en: 'Schedule engine', ar: 'محرك الجداول' }, { en: 'Rules and approvals', ar: 'القواعد والاعتمادات' }, { en: 'Outputs', ar: 'المخرجات' }],
    tags: ['BioStar 2 API', 'Scheduled sync', 'Location and IP rules', 'Approval workflow'],
    pattern: 'grid',
    brief: {
      en: { c: 'Attendance and payroll ran as separate steps, so exceptions surfaced only at month end.', r: 'Led the workflow design and the team that built it.', o: 'One traceable flow from device punch to approved payslip.' },
      ar: { c: 'كان الحضور والرواتب خطوتين منفصلتين، فلا تظهر الاستثناءات إلا في نهاية الشهر.', r: 'قدت تصميم الإجراءات والفريق الذي نفّذها.', o: 'مسار واحد قابل للتتبع من بصمة الجهاز إلى مسير الراتب المعتمد.' }
    }
  },
  'school-platform': {
    layers: [{ en: 'Intake', ar: 'الاستقبال' }, { en: 'Core records', ar: 'السجلات الأساسية' }, { en: 'Services', ar: 'الخدمات' }],
    tags: ['National ID sign-up', 'OTP sign-in', 'OWL timetable grid', 'QWeb reports'],
    pattern: 'timetable',
    brief: {
      en: { c: 'Academic, administrative and financial work lived in separate places.', r: 'Designed and deployed the platform; lead the team that maintains it.', o: 'One system with a portal for each role and school-wide reporting.' },
      ar: { c: 'كانت الأعمال الأكاديمية والإدارية والمالية موزعة في أماكن منفصلة.', r: 'صممت المنصة وأطلقتها، وأقود الفريق الذي يطوّرها.', o: 'نظام واحد ببوابة لكل دور وتقارير على مستوى المدرسة.' }
    }
  },
  'legal-operations': {
    layers: [{ en: 'Intake', ar: 'الاستقبال' }, { en: 'Matters', ar: 'الملفات' }, { en: 'Work', ar: 'التنفيذ' }, { en: 'Channels', ar: 'قنوات التواصل' }],
    tags: ['Telegram API', 'Client portal', 'Service stages', 'Document tracking'],
    pattern: 'pipeline',
    brief: {
      en: { c: 'Cases, consultations and client updates had no shared digital record.', r: 'Designed and built the platform as the firm’s developer.', o: 'Digitized legal services with a client portal and instant notifications.' },
      ar: { c: 'لم يكن للقضايا والاستشارات وتحديثات العملاء سجل رقمي مشترك.', r: 'صممت المنصة وبنيتها بصفتي مطوّرة البرمجيات في المكتب.', o: 'خدمات قانونية رقمية مع بوابة للعملاء وإشعارات فورية.' }
    }
  },
  'financial-custody': {
    layers: [{ en: 'Requests', ar: 'الطلبات' }, { en: 'Control', ar: 'الرقابة' }, { en: 'Settlement', ar: 'التسوية' }, { en: 'Accounting', ar: 'المحاسبة' }],
    tags: ['Multi-level approvals', 'Custody tracking', 'Accounting entries', 'Budget reports'],
    pattern: 'ledger',
    brief: {
      en: { c: 'Requests, custody and approvals were followed up separately.', r: 'Engineering contribution to the custom financial workflows.', o: 'One controlled path from request to accounting entry.' },
      ar: { c: 'كانت الطلبات والعهد والاعتمادات تُتابع كلٌّ على حدة.', r: 'مساهمة هندسية في تطوير الإجراءات المالية المخصصة.', o: 'مسار واحد منضبط من الطلب حتى القيد المحاسبي.' }
    }
  },
  'governance-compliance': {
    layers: [{ en: 'Entities', ar: 'الجهات' }, { en: 'Requirements', ar: 'المتطلبات' }, { en: 'Follow-up', ar: 'المتابعة' }, { en: 'Records', ar: 'السجلات' }],
    tags: ['Obligation tracking', 'Voting', 'Minutes', 'Digital signatures'],
    pattern: 'vote',
    brief: {
      en: { c: 'Regulatory obligations and board decisions were hard to trace.', r: 'Developed the compliance and document-tracking workflows.', o: 'Structured follow-up of obligations and traceable decisions.' },
      ar: { c: 'كان تتبع الالتزامات النظامية وقرارات المجالس صعبًا.', r: 'طوّرت إجراءات الامتثال وتتبع المستندات.', o: 'متابعة منظمة للالتزامات وقرارات قابلة للتتبع.' }
    }
  },
  'legal-document-automation': {
    layers: [{ en: 'Library', ar: 'المكتبة' }, { en: 'Inputs', ar: 'المدخلات' }, { en: 'Review', ar: 'المراجعة' }, { en: 'Output', ar: 'المخرج' }],
    tags: ['Reusable clauses', 'Variables', 'Conditional sections', 'Generated documents'],
    pattern: 'doc',
    brief: {
      en: { c: 'Each contract and legal document was prepared from scratch.', r: 'Engineering contribution to the template and generation workflows.', o: 'Configurable templates that produce consistent drafts.' },
      ar: { c: 'كان كل عقد ومستند قانوني يُعدّ من البداية.', r: 'مساهمة هندسية في تطوير القوالب وإجراءات التوليد.', o: 'قوالب قابلة للتهيئة تُنتج مسودات متسقة.' }
    }
  }
};

/*
 * Engineering Impact. Only documented outcomes from approved case content.
 * metrics: measured before/after figures. Leave empty until Afnan supplies figures she
 * approves for publication; the site renders a chart only when this list has entries.
 *   { area, en, ar, before, after, unit, period }   (lower is better unless better: 'up')
 */
export const impact = {
  metrics: [],
  shifts: [
    { case: 'workforce-payroll', area: { en: 'Integration', ar: 'التكامل' },
      en: { b: 'Attendance moved from devices to payroll through separate manual steps.', a: 'Devices sync on a schedule; work entries feed payroll directly.' },
      ar: { b: 'تنتقل بيانات الحضور من الأجهزة إلى الرواتب عبر خطوات يدوية منفصلة.', a: 'مزامنة مجدولة مع الأجهزة، وسجلات عمل تغذي الرواتب مباشرة.' } },
    { case: 'workforce-payroll', area: { en: 'Data integrity', ar: 'سلامة البيانات' },
      en: { b: 'Exceptions were interpreted at month end and adjustments were hard to explain.', a: 'Every deduction is its own record, linked to its cause and approved before payslips.' },
      ar: { b: 'تُفسَّر الاستثناءات في نهاية الشهر، ويصعب تفسير التعديلات.', a: 'كل خصم سجل مستقل مرتبط بسببه ومعتمد قبل إصدار المسير.' } },
    { case: 'school-platform', area: { en: 'Consolidation', ar: 'التوحيد' },
      en: { b: 'Academic, administrative and financial processes handled apart.', a: 'One platform, with a portal for each role and shared reporting.' },
      ar: { b: 'العمليات الأكاديمية والإدارية والمالية تُدار منفصلة.', a: 'منصة واحدة ببوابة لكل دور وتقارير مشتركة.' } },
    { case: 'legal-operations', area: { en: 'Digitization', ar: 'الرقمنة' },
      en: { b: 'Case follow-up and client updates without a shared record.', a: 'Digital case workflow, client portal and Telegram notifications.' },
      ar: { b: 'متابعة القضايا وتحديثات العملاء دون سجل مشترك.', a: 'مسار رقمي للقضايا وبوابة للعملاء وإشعارات Telegram.' } },
    { case: 'financial-custody', area: { en: 'Process control', ar: 'ضبط الإجراءات' },
      en: { b: 'Requests, custody and approvals followed up one by one.', a: 'A single approval path to settlement and accounting, with open custody visible.' },
      ar: { b: 'الطلبات والعهد والاعتمادات تُتابع واحدًا واحدًا.', a: 'مسار اعتماد واحد حتى التسوية والمحاسبة، مع ظهور العهد المفتوحة.' } },
    { case: 'legal-document-automation', area: { en: 'Reuse', ar: 'إعادة الاستخدام' },
      en: { b: 'Each legal document drafted individually.', a: 'Reusable clauses and variables generate consistent drafts.' },
      ar: { b: 'كل مستند قانوني يُصاغ على حدة.', a: 'بنود ومتغيرات قابلة لإعادة الاستخدام تُنتج مسودات متسقة.' } }
  ],
  delivery: {
    en: [
      { k: '30+', v: 'custom Odoo modules developed and maintained by the team I lead' },
      { k: '15 → 19', v: 'Odoo versions the applications have been built and maintained on' },
      { k: 'Developer → Lead', v: 'from building one firm’s legal platform in 2021 to leading a development team today' },
      { k: 'Staging → Production', v: 'release flow with Git, GitHub and Odoo.sh, including debugging and release management' }
    ],
    ar: [
      { k: '+30', v: 'وحدة Odoo مخصصة يطوّرها ويصونها الفريق الذي أقوده' },
      { k: '15 ← 19', v: 'إصدارات Odoo التي بُنيت عليها التطبيقات وصيانتها' },
      { k: 'مطوّرة ← قائدة', v: 'من بناء منصة قانونية لمكتب واحد في ٢٠٢١ إلى قيادة فريق تطوير اليوم' },
      { k: 'الاختبار ← الإنتاج', v: 'مسار إصدار عبر Git وGitHub وOdoo.sh، يشمل تصحيح الأخطاء وإدارة الإصدارات' }
    ]
  },
  versions: [15, 16, 17, 18, 19]
};

/* Education: the bridge from enterprise engineering to data science, and room to grow. */
export const eduExtra = {
  en: {
    from: 'From enterprise systems', to: 'Toward data science and AI',
    pairs: [
      ['Relational data models', 'Data systems'],
      ['Reports and dashboards', 'Data visualisation'],
      ['Business rules and workflows', 'Machine learning'],
      ['Legal documents and templates', 'Natural language processing']
    ],
    bridge: 'Years of modeling business data and rules now meet the methods that learn from that data.',
    slots: [
      { t: 'Academic projects', s: 'Added as they are completed' },
      { t: 'Capstone project', s: 'Added once it starts' },
      { t: 'Research and writing', s: 'Added when published' }
    ],
    semester: 'Semester 1'
  },
  ar: {
    from: 'من الأنظمة المؤسسية', to: 'إلى علوم البيانات والذكاء الاصطناعي',
    pairs: [
      ['نماذج البيانات العلائقية', 'أنظمة البيانات'],
      ['التقارير ولوحات المعلومات', 'عرض البيانات'],
      ['قواعد الأعمال والإجراءات', 'تعلم الآلة'],
      ['المستندات والقوالب القانونية', 'معالجة اللغات الطبيعية']
    ],
    bridge: 'سنوات من نمذجة بيانات الأعمال وقواعدها تلتقي الآن بالأساليب التي تتعلم من هذه البيانات.',
    slots: [
      { t: 'المشاريع الأكاديمية', s: 'تُضاف عند اكتمالها' },
      { t: 'مشروع التخرج', s: 'يُضاف عند بدئه' },
      { t: 'الأبحاث والكتابات', s: 'تُضاف عند نشرها' }
    ],
    semester: 'الفصل الأول'
  }
};
