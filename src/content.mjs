/*
 * All site copy, English and Arabic (rewritten 31 Dec 2026).
 * Every professional fact comes from Afnan's CV and her approved career brief.
 * Do not add claims, numbers, projects or titles they do not support.
 * Structural data for the case studies (diagrams, colours, scope, technology) is in structure.mjs.
 * After editing, run: node scripts/build.mjs
 */
import { caseData, archiveData, domains } from './structure.mjs';
export { domains };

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
    skip: 'Skip to content', menu: 'Menu', home: 'Home',
    nav: { profile: 'Profile', work: 'Work', experience: 'Experience', capabilities: 'Expertise', education: 'Education', contact: 'Contact' },
    resume: 'Résumé', downloadPdf: 'Download PDF', viewResume: 'View résumé', print: 'Print',
    otherLang: 'العربية',
    based: 'Based in Saudi Arabia',
    exploreAll: 'Explore my work', emailMe: 'Email', copy: 'Copy', copied: 'Copied',
    profileT: 'Profile',
    workT: 'Selected case studies', readCase: 'Read the case study', moreWork: 'More work',
    briefP: 'Problem', briefS: 'Solution', briefR: 'My role', briefV: 'Value',
    experienceT: 'Experience', present: 'Present',
    capsT: 'Expertise', capsHint: 'Select an area to see the technologies behind it.', techT: 'Technologies',
    educationT: 'Education', expected: 'Expected graduation 2027', bridgeFrom: 'From enterprise systems', bridgeTo: 'To data science', coursework: 'Coursework',
    contactT: 'Get in touch',
    hubTitle: 'Enterprise platform', hubSub: 'Python · PostgreSQL · Odoo',
    topNode: 'Portals · APIs · Devices', botNode: 'Data · Reports · Dashboards', mapLabel: 'Map of the systems in this portfolio',
    caseStudy: 'Case study', organization: 'Organization', period: 'Period', domain: 'Domain', professionalWork: 'Professional work',
    sections: { problem: 'The problem', solution: 'The solution', decisions: 'Key engineering decisions', role: 'My contribution', value: 'Value delivered', scope: 'Scope and technology' },
    sysDiagram: 'System diagram', diagramNote: 'Simplified view of the main data flow, not the production architecture.',
    toc: 'On this page', prevCase: 'Previous', nextCase: 'Next', backToWork: 'All case studies', moreCases: 'More case studies',
    rights: 'Saudi Arabia', related: 'Related',
    notFound: 'This page does not exist.', notFoundLink: 'Go to the home page',
    resumeTitle: 'Résumé', summary: 'Summary', experienceR: 'Experience', selectedProjects: 'Selected projects',
    skillsT: 'Technical skills', educationR: 'Education', portfolioLink: 'Full case studies'
  },
  ar: {
    skip: 'انتقل إلى المحتوى', menu: 'القائمة', home: 'الرئيسية',
    nav: { profile: 'نبذة', work: 'المشاريع', experience: 'الخبرات', capabilities: 'التخصصات', education: 'التعليم', contact: 'التواصل' },
    resume: 'السيرة الذاتية', downloadPdf: 'تنزيل PDF', viewResume: 'عرض السيرة الذاتية', print: 'طباعة',
    otherLang: 'English',
    based: 'المملكة العربية السعودية',
    exploreAll: 'استكشف مشاريعي', emailMe: 'البريد', copy: 'نسخ', copied: 'تم النسخ',
    profileT: 'نبذة',
    workT: 'دراسات حالة مختارة', readCase: 'اقرأ دراسة الحالة', moreWork: 'أعمال أخرى',
    briefP: 'المشكلة', briefS: 'الحل', briefR: 'دوري', briefV: 'القيمة',
    experienceT: 'الخبرات', present: 'حتى الآن',
    capsT: 'التخصصات التقنية', capsHint: 'اختر مجالًا لعرض التقنيات المرتبطة به.', techT: 'التقنيات',
    educationT: 'التعليم', expected: 'التخرج المتوقع ٢٠٢٧', bridgeFrom: 'من الأنظمة المؤسسية', bridgeTo: 'إلى علم البيانات', coursework: 'المقررات',
    contactT: 'تواصل معي',
    hubTitle: 'المنصة المؤسسية', hubSub: 'Python · PostgreSQL · Odoo',
    topNode: 'البوابات · الواجهات البرمجية · الأجهزة', botNode: 'البيانات · التقارير · لوحات المعلومات', mapLabel: 'خريطة الأنظمة التي عملت عليها',
    caseStudy: 'دراسة حالة', organization: 'الجهة', period: 'الفترة', domain: 'المجال', professionalWork: 'عمل مهني',
    sections: { problem: 'المشكلة', solution: 'الحل', decisions: 'قرارات هندسية رئيسية', role: 'مساهمتي', value: 'القيمة المتحققة', scope: 'النطاق والتقنيات' },
    sysDiagram: 'مخطط النظام', diagramNote: 'عرض مبسط لمسار البيانات الرئيسي، وليس المعمارية الفعلية لبيئة الإنتاج.',
    toc: 'في هذه الصفحة', prevCase: 'السابق', nextCase: 'التالي', backToWork: 'كل دراسات الحالة', moreCases: 'دراسات حالة أخرى',
    rights: 'المملكة العربية السعودية', related: 'مرتبط',
    notFound: 'هذه الصفحة غير موجودة.', notFoundLink: 'الانتقال إلى الصفحة الرئيسية',
    resumeTitle: 'السيرة الذاتية', summary: 'الملخص', experienceR: 'الخبرات المهنية', selectedProjects: 'مشاريع مختارة',
    skillsT: 'المهارات التقنية', educationR: 'التعليم', portfolioLink: 'دراسات الحالة الكاملة'
  }
};

/* ---------- identity ---------- */
export const profile = {
  en: {
    name: 'Afnan Altamimi',
    title: 'Lead Software Developer & Technical Project Manager',
    pillars: ['Technical leadership', 'Enterprise systems & digital transformation', 'Data science & AI'],
    intro: 'I lead the engineering of enterprise systems that run core operations in HR and payroll, education, finance and legal services, from first requirement to production.',
    study: 'MSc Data Science, Nanyang Technological University (NTU), Singapore',
    facts: [
      { k: '5+', v: 'years building enterprise software' },
      { k: '30+', v: 'custom modules delivered by the team I lead' }
    ],
    statement: 'Good enterprise software makes complex operations feel simple, and stays clear to the next engineer who works on it.',
    pillarText: [
      'I lead the development team at Maten Investment Company: turning requirements into a delivery plan, setting technical direction and taking each release from staging to production.',
      'I design systems that replace scattered manual work with connected records, approval paths and clear reporting. Python, PostgreSQL and Odoo are the stack I know most deeply, and much of the value comes from integrating them with devices, portals and messaging channels.',
      'Years of modeling business data and rules are the foundation I am building on as I move into machine learning and natural language processing for business settings.'
    ]
  },
  ar: {
    name: 'أفنان التميمي',
    title: 'قائدة تطوير البرمجيات ومديرة المشاريع التقنية',
    pillars: ['القيادة التقنية', 'الأنظمة المؤسسية والتحول الرقمي', 'علم البيانات والذكاء الاصطناعي'],
    intro: 'أقود هندسة أنظمة مؤسسية تدير العمليات الأساسية في الموارد البشرية والرواتب والتعليم والمالية والخدمات القانونية، من تحليل الاحتياج حتى التشغيل.',
    study: 'ماجستير علم البيانات، جامعة نانيانغ التقنية (NTU)، سنغافورة',
    facts: [
      { k: '+٥', v: 'سنوات في تطوير البرمجيات المؤسسية' },
      { k: '+٣٠', v: 'وحدة برمجية مخصصة يطوّرها الفريق الذي أقوده' }
    ],
    statement: 'البرمجيات المؤسسية الجيدة تجعل العمليات المعقدة تبدو بسيطة، وتبقى واضحة للمهندس الذي يعمل عليها من بعدك.',
    pillarText: [
      'أقود فريق التطوير في Maten Investment Company: أحوّل المتطلبات إلى خطة تنفيذ واضحة، وأحدد التوجه التقني، وأتابع كل إصدار حتى بيئة الإنتاج.',
      'أصمم أنظمة تحل محل العمل اليدوي المتفرق بسجلات مترابطة ومسارات اعتماد وتقارير واضحة. أعمل بعمق على Python وPostgreSQL وOdoo، ويأتي جزء كبير من القيمة من ربط هذه الأنظمة بالأجهزة والبوابات وقنوات التواصل.',
      'سنوات من نمذجة بيانات الأعمال وقواعدها هي الأساس الذي أبني عليه توجهي نحو تعلم الآلة ومعالجة اللغات الطبيعية في بيئات العمل.'
    ]
  }
};

/* ---------- experience ---------- */
export const experience = [
  {
    id: 'maten', org: 'Maten Investment Company', from: 2023,
    en: {
      title: 'Lead Software Developer | Technical Project Manager', period: 'Feb 2023 — Present', place: 'Saudi Arabia',
      scope: 'I lead the development team responsible for the company’s enterprise applications across HR, payroll, education, finance and legal operations.',
      points: [
        'Lead a team that develops and maintains more than 30 custom Odoo modules, from requirements and technical design to release.',
        'Designed the integrated workforce and payroll flow that links attendance, working schedules and approvals to payroll.',
        'Designed and deployed the school management platform used by students, guardians, teachers and administrators.',
        'Built employee performance and reward systems and self-service portals integrated with HR and payroll.',
        'Manage releases across staging and production with Git, GitHub and Odoo.sh, on Odoo versions 15 to 19.'
      ]
    },
    ar: {
      title: 'قائدة تطوير البرمجيات | مديرة المشاريع التقنية', period: 'فبراير ٢٠٢٣ — حتى الآن', place: 'المملكة العربية السعودية',
      scope: 'أقود فريق التطوير المسؤول عن التطبيقات المؤسسية في الشركة، في مجالات الموارد البشرية والرواتب والتعليم والمالية والشؤون القانونية.',
      points: [
        'أقود فريقًا يطوّر ويصون أكثر من ٣٠ وحدة Odoo مخصصة، من تحليل المتطلبات والتصميم التقني حتى الإصدار.',
        'صممت منظومة القوى العاملة والرواتب التي تربط الحضور وجداول العمل والاعتمادات بالرواتب.',
        'صممت منصة إدارة المدارس وأطلقتها لخدمة الطلاب وأولياء الأمور والمعلمين والإدارة.',
        'بنيت أنظمة لأداء الموظفين ومكافآتهم وبوابات للخدمات الذاتية متكاملة مع الموارد البشرية والرواتب.',
        'أدير الإصدارات بين بيئتي الاختبار والإنتاج باستخدام Git وGitHub وOdoo.sh، على إصدارات Odoo من ١٥ إلى ١٩.'
      ]
    }
  },
  {
    id: 'citylaw', org: 'The City Law Firm', from: 2021,
    en: {
      title: 'Software Developer', period: 'Jan 2021 — Feb 2023', place: 'Saudi Arabia',
      scope: 'I built the firm’s legal operations software.',
      points: [
        'Designed and developed the firm’s case, consultation and document platform, including a secure client portal.',
        'Developed compliance and document-tracking workflows that support internal governance.',
        'Integrated Telegram notifications for task updates and client communication.',
        'Automated internal workflows and built reports and dashboards for legal and administrative teams.'
      ]
    },
    ar: {
      title: 'مطوّرة برمجيات', period: 'يناير ٢٠٢١ — فبراير ٢٠٢٣', place: 'المملكة العربية السعودية',
      scope: 'بنيت برمجيات العمليات القانونية في المكتب.',
      points: [
        'صممت وطوّرت منصة القضايا والاستشارات والمستندات، ومعها بوابة آمنة للعملاء.',
        'طوّرت إجراءات الامتثال وتتبع المستندات لدعم الحوكمة الداخلية.',
        'ربطت النظام بإشعارات Telegram لتحديثات المهام والتواصل مع العملاء.',
        'أتمتّ الإجراءات الداخلية وبنيت تقارير ولوحات معلومات للفرق القانونية والإدارية.'
      ]
    }
  }
];

/* ---------- expertise ---------- */
export const capabilities = [
  { en: { t: 'Technical leadership', d: 'Turning business requirements into scoped plans, guiding a development team and owning delivery through to production.', i: ['Team leadership', 'Technical project management', 'Requirements analysis', 'Release management'] },
    ar: { t: 'القيادة التقنية', d: 'تحويل متطلبات الأعمال إلى خطط محددة النطاق، وتوجيه فريق التطوير، ومتابعة التنفيذ حتى بيئة الإنتاج.', i: ['قيادة الفرق', 'إدارة المشاريع التقنية', 'تحليل المتطلبات', 'إدارة الإصدارات'] } },
  { en: { t: 'Enterprise architecture', d: 'Modular applications, relational data models and business logic that stay maintainable as an organization grows.', i: ['Python', 'PostgreSQL', 'Odoo ERP 15–19', 'Odoo ORM', 'Modular design', 'Role-based access'] },
    ar: { t: 'هندسة الأنظمة المؤسسية', d: 'تطبيقات معيارية ونماذج بيانات علائقية ومنطق أعمال يبقى قابلًا للصيانة مع نمو المنشأة.', i: ['Python', 'PostgreSQL', 'Odoo ERP 15–19', 'Odoo ORM', 'التصميم المعياري', 'الصلاحيات حسب الأدوار'] } },
  { en: { t: 'Process automation', d: 'Approval paths, business rules and scheduled processing for HR, finance, education and legal work.', i: ['Workflow design', 'Business rules', 'Scheduled jobs', 'Document automation'] },
    ar: { t: 'أتمتة الإجراءات', d: 'مسارات اعتماد وقواعد أعمال ومعالجة مجدولة لأعمال الموارد البشرية والمالية والتعليم والشؤون القانونية.', i: ['تصميم الإجراءات', 'قواعد الأعمال', 'المهام المجدولة', 'أتمتة المستندات'] } },
  { en: { t: 'Systems integration', d: 'Connecting biometric devices, messaging channels and external services to business records.', i: ['REST APIs', 'Webhooks', 'Hardware integration', 'Data synchronization', 'Telegram API'] },
    ar: { t: 'تكامل الأنظمة', d: 'ربط أجهزة البصمة وقنوات التواصل والخدمات الخارجية بسجلات الأعمال.', i: ['REST APIs', 'Webhooks', 'التكامل مع الأجهزة', 'مزامنة البيانات', 'Telegram API'] } },
  { en: { t: 'Portals and reporting', d: 'Role-based portals, interactive interfaces and dashboards, built Arabic-first.', i: ['OWL', 'QWeb', 'JavaScript', 'Web portals', 'Dashboards'] },
    ar: { t: 'البوابات والتقارير', d: 'بوابات حسب الأدوار وواجهات تفاعلية ولوحات معلومات تضع العربية أولًا.', i: ['OWL', 'QWeb', 'JavaScript', 'البوابات الإلكترونية', 'لوحات المعلومات'] } },
  { en: { t: 'Data science and AI', d: 'Machine learning, natural language processing and data visualisation, through my MSc at NTU.', i: ['Machine learning', 'NLP', 'Data visualisation', 'Data systems'] },
    ar: { t: 'علم البيانات والذكاء الاصطناعي', d: 'تعلم الآلة ومعالجة اللغات الطبيعية وعرض البيانات، من خلال دراستي للماجستير في NTU.', i: ['تعلم الآلة', 'معالجة اللغات الطبيعية', 'عرض البيانات', 'أنظمة البيانات'] } }
];

/* ---------- education ---------- */
export const education = {
  en: {
    degree: 'MSc Data Science', school: 'Nanyang Technological University (NTU)', place: 'Singapore', period: '2026 — 2027',
    text: 'The programme adds machine learning, natural language processing and data systems to how I approach enterprise problems. Business data, rules and documents, the material I have worked with for years, are where I intend to apply them.',
    pairs: [['Relational data models', 'Data systems'], ['Reports and dashboards', 'Data visualisation'], ['Business rules and workflows', 'Machine learning'], ['Legal documents and templates', 'Natural language processing']],
    courses: ['Data Science Thinking', 'Data Visualisation', 'Machine Learning', 'Data Systems']
  },
  ar: {
    degree: 'ماجستير علم البيانات', school: 'جامعة نانيانغ التقنية (NTU)', place: 'سنغافورة', period: '٢٠٢٦ — ٢٠٢٧',
    text: 'يضيف البرنامج تعلم الآلة ومعالجة اللغات الطبيعية وأنظمة البيانات إلى طريقة تعاملي مع المشكلات المؤسسية. وبيانات الأعمال وقواعدها ومستنداتها، وهي المادة التي عملت عليها لسنوات، هي المجال الذي أعتزم توظيف هذه الأساليب فيه.',
    pairs: [['نماذج البيانات العلائقية', 'أنظمة البيانات'], ['التقارير ولوحات المعلومات', 'عرض البيانات'], ['قواعد الأعمال والإجراءات', 'تعلم الآلة'], ['المستندات والقوالب القانونية', 'معالجة اللغات الطبيعية']],
    courses: ['Data Science Thinking', 'Data Visualisation', 'Machine Learning', 'Data Systems']
  }
};

export const contact = {
  en: { text: 'Open to senior roles in engineering leadership, enterprise systems and applied data, in Saudi Arabia and internationally.' },
  ar: { text: 'أرحب بالفرص القيادية في هندسة البرمجيات والأنظمة المؤسسية والبيانات التطبيقية، داخل المملكة وخارجها.' }
};

/* ---------- case studies ---------- */
const copy = {
  'workforce-payroll': {
    en: {
      title: 'Workforce and Saudi Payroll Platform', short: 'Workforce & payroll',
      dek: 'Connecting attendance, working schedules and business rules to payroll, so every adjustment can be traced to its cause.',
      problem: 'Attendance and payroll were handled as separate steps. Lateness, corrections, leave and overtime had to be interpreted against different working schedules, and errors surfaced only at month end, when they were hardest to fix.',
      solution: 'A single flow from attendance to payslip. Events from biometric devices and employee requests are validated, matched to each employee’s schedule and turned into work entries. Payroll reads those entries together with contracts, debts and penalties, and no payslip is confirmed until every adjustment is approved.',
      decisions: ['Normalize every schedule type, from flexible to multi-period and shift-based, into one work-entry layer before payroll runs.', 'Treat deductions, penalties and salary adjustments as reviewable records, never as manual edits to a payslip.', 'Synchronize biometric devices through the BioStar 2 API, both on a schedule and in real time.'],
      role: ['Designed the end-to-end workflow and the business rules that govern it.', 'Led the development team and coordinated requirements with HR and payroll.'],
      value: ['One connected flow in place of separate manual steps.', 'Rules applied the same way across every schedule type.', 'Payroll changes that can be explained and reviewed.'],
      brief: { p: 'Attendance and payroll ran as separate steps, and errors appeared only at month end.', s: 'One schedule-aware flow from device punch to approved payslip.', r: 'Workflow design, business rules and team leadership.', v: 'Consistent payroll that can be traced to its source.' }
    },
    ar: {
      title: 'منظومة القوى العاملة والرواتب', short: 'القوى العاملة والرواتب',
      dek: 'ربط الحضور وجداول العمل وقواعد الأعمال بالرواتب، بحيث يمكن تتبع كل تعديل إلى سببه.',
      problem: 'كان الحضور والرواتب يُداران كخطوتين منفصلتين، وكان التأخر والتصحيحات والإجازات والعمل الإضافي تُفسَّر وفق جداول عمل مختلفة، فلا تظهر الأخطاء إلا في نهاية الشهر، حين يكون تصحيحها أصعب.',
      solution: 'مسار واحد من الحضور حتى مسير الراتب. تصل الأحداث من أجهزة البصمة وطلبات الموظفين، فيُتحقق منها وتُطابق مع جدول كل موظف وتتحول إلى سجلات عمل. ثم تقرأ الرواتب هذه السجلات مع العقود والمديونيات والجزاءات، ولا يُعتمد أي مسير قبل اعتماد كل تعديل فيه.',
      decisions: ['توحيد جميع أنواع الجداول، من المرنة إلى متعددة الفترات والمناوبات، في طبقة واحدة لسجلات العمل قبل احتساب الرواتب.', 'معاملة الخصومات والجزاءات وتعديلات الرواتب كسجلات قابلة للمراجعة، لا كتعديلات يدوية على المسير.', 'مزامنة أجهزة البصمة عبر واجهة BioStar 2 بشكل دوري ولحظي.'],
      role: ['صممت مسار العمل الكامل وقواعد الأعمال التي تحكمه.', 'قدت فريق التطوير، ونسّقت المتطلبات مع إدارتي الموارد البشرية والرواتب.'],
      value: ['مسار مترابط واحد بدل خطوات يدوية منفصلة.', 'قواعد تُطبق بالطريقة نفسها على جميع أنواع الجداول.', 'تعديلات رواتب يمكن تفسيرها ومراجعتها.'],
      brief: { p: 'كان الحضور والرواتب خطوتين منفصلتين، ولا تظهر الأخطاء إلا في نهاية الشهر.', s: 'مسار واحد يراعي جداول العمل، من البصمة حتى المسير المعتمد.', r: 'تصميم المسار وقواعد الأعمال وقيادة الفريق.', v: 'رواتب متسقة يمكن تتبعها إلى مصدرها.' }
    }
  },
  'school-platform': {
    en: {
      title: 'Integrated School Management Platform', short: 'School platform',
      dek: 'One platform for the academic, administrative and financial life of a school, with the right interface for every role.',
      problem: 'Admission, timetables, grades, attendance, counseling and tuition lived in different places. Staff entered the same information more than once, and guardians saw only fragments of their child’s school life.',
      solution: 'A shared academic core models the school once: stages, sections, classes, years and terms. Enrollment creates the student and guardian records that grades, attendance, counseling and fees build on, and separate portals serve students, guardians, teachers, counselors and staff.',
      decisions: ['Model the school structure once and reuse it everywhere, so no class or term is defined twice.', 'Separate portals and permissions by role, with national-ID sign-up and OTP verification.', 'Tie tuition, contracts and invoicing to enrollment instead of tracking them apart.'],
      role: ['Designed the platform and its data model, and led its deployment.', 'Lead the team that develops and maintains it, including the portals and the interactive timetable grid.'],
      value: ['Academic, administrative and financial work in one system.', 'A dedicated experience for each group, from guardians to drivers.', 'A school-wide view through dashboards and reports.'],
      brief: { p: 'School processes were scattered, and guardians saw only fragments.', s: 'One academic core, with a portal for every role.', r: 'Platform design, deployment and team leadership.', v: 'A single view of the whole school.' }
    },
    ar: {
      title: 'منصة إدارة المدارس المتكاملة', short: 'منصة المدارس',
      dek: 'منصة واحدة للحياة الأكاديمية والإدارية والمالية في المدرسة، بواجهة مناسبة لكل فئة.',
      problem: 'كانت إجراءات القبول والجداول والدرجات والحضور والإرشاد والرسوم موزعة في أماكن مختلفة، فيتكرر إدخال البيانات، ولا يرى ولي الأمر إلا صورة جزئية عن حياة ابنه المدرسية.',
      solution: 'نواة أكاديمية مشتركة تمثّل المدرسة مرة واحدة: المراحل والأقسام والفصول والأعوام والفصول الدراسية. وينشئ التسجيل سجلات الطلاب وأولياء الأمور التي تُبنى عليها الدرجات والحضور والإرشاد والرسوم، فيما تخدم بوابات منفصلة الطلاب وأولياء الأمور والمعلمين والمرشدين والموظفين.',
      decisions: ['تمثيل هيكل المدرسة مرة واحدة وإعادة استخدامه في كل مكان، فلا يُعرَّف الفصل أو الفصل الدراسي مرتين.', 'فصل البوابات وصلاحياتها حسب الدور، مع التسجيل بالهوية الوطنية والتحقق برمز OTP.', 'ربط الرسوم والعقود والفوترة بالتسجيل بدل متابعتها بمعزل عنه.'],
      role: ['صممت المنصة ونموذج بياناتها، وقدت إطلاقها.', 'أقود الفريق الذي يطوّرها ويصونها، بما في ذلك البوابات وشبكة الجداول التفاعلية.'],
      value: ['العمل الأكاديمي والإداري والمالي في نظام واحد.', 'تجربة مخصصة لكل فئة، من أولياء الأمور إلى السائقين.', 'رؤية شاملة للمدرسة عبر لوحات المعلومات والتقارير.'],
      brief: { p: 'إجراءات مدرسية متفرقة وصورة جزئية لدى أولياء الأمور.', s: 'نواة أكاديمية واحدة وبوابة لكل فئة.', r: 'تصميم المنصة وإطلاقها وقيادة الفريق.', v: 'صورة موحدة للمدرسة كاملة.' }
    }
  },
  'legal-operations': {
    en: {
      title: 'Legal Operations and Case Management Platform', short: 'Legal operations',
      dek: 'Bringing a law firm’s cases, consultations and documents into one platform, with secure access for clients.',
      problem: 'Cases, deadlines and documents were followed through files and messages. Follow-up was slow and hard to audit, and clients had no direct view of where their matter stood.',
      solution: 'An Odoo-based platform where client requests become cases, consultations or contract-service requests, each with its documents, tasks and service stages. Clients follow their own matters through a portal, the team receives Telegram updates, and management reviews workload and service-level reports.',
      decisions: ['Give litigation, consultations and contract services their own record types and stages.', 'Scope the client portal strictly to each client’s own matters.', 'Push task updates to Telegram, so the team does not have to check the system for changes.'],
      role: ['Designed and built the platform as the firm’s software developer.', 'Built the client portal, the Telegram integration and the management reporting.'],
      value: ['Legal services delivered digitally from intake to closure.', 'The firm and its clients see the same, current status.', 'Every step of a matter can be traced.'],
      brief: { p: 'Cases and deadlines were tracked through files and messages.', s: 'A case platform with a client portal and Telegram updates.', r: 'Designed and built it as the firm’s developer.', v: 'Digital, traceable legal services.' }
    },
    ar: {
      title: 'منصة العمليات القانونية وإدارة القضايا', short: 'العمليات القانونية',
      dek: 'جمع قضايا المكتب واستشاراته ومستنداته في منصة واحدة، مع وصول آمن للعملاء.',
      problem: 'كانت القضايا والمواعيد والمستندات تُتابع عبر الملفات والرسائل، فتبطؤ المتابعة ويصعب التدقيق، ولا يملك العميل رؤية مباشرة لموقف قضيته.',
      solution: 'منصة مبنية على Odoo تتحول فيها طلبات العملاء إلى قضايا أو استشارات أو طلبات خدمات عقود، ولكل منها مستنداتها ومهامها ومراحلها. يتابع العميل قضاياه عبر بوابة خاصة، ويتلقى الفريق التحديثات عبر Telegram، وتطّلع الإدارة على تقارير أعباء العمل ومستويات الخدمة.',
      decisions: ['تخصيص نوع سجل ومراحل مستقلة لكل من التقاضي والاستشارات وخدمات العقود.', 'حصر بوابة العميل في قضاياه واستشاراته فقط.', 'إرسال تحديثات المهام إلى Telegram، حتى لا يضطر الفريق إلى مراجعة النظام باستمرار.'],
      role: ['صممت المنصة وبنيتها بصفتي مطوّرة البرمجيات في المكتب.', 'بنيت بوابة العملاء وتكامل Telegram وتقارير الإدارة.'],
      value: ['خدمات قانونية تُقدَّم رقميًا من استلام الطلب حتى إغلاقه.', 'رؤية واحدة ومحدّثة للقضية لدى المكتب والعميل.', 'إمكانية تتبع كل خطوة في القضية.'],
      brief: { p: 'قضايا ومواعيد تُتابع عبر الملفات والرسائل.', s: 'منصة قضايا ببوابة للعملاء وتحديثات عبر Telegram.', r: 'صممتها وبنيتها بصفتي مطوّرة البرمجيات في المكتب.', v: 'خدمات قانونية رقمية قابلة للتتبع.' }
    }
  },
  'financial-custody': {
    en: {
      title: 'Financial Requests and Custody Management', short: 'Finance & custody',
      dek: 'Giving every expense, purchase request and custody item an owner, an approval path and a place in the accounts.',
      problem: 'Financial requests crossed several departments before money moved, and cash or asset custody had to be followed until it was settled. Without a structured flow, pending approvals and open custody were difficult to track.',
      solution: 'Custom workflows take expenses, purchases, allowances, commissions and custody through administrative, HR and accounting approvals, then settlement and payment. The resulting entries flow into accounting, assets and analytic budgets.',
      decisions: ['Track cash and asset custody as owned records until settlement or handover.', 'Route each approval to the department that owns the decision.'],
      role: ['Engineering contribution to the request, approval, custody and settlement workflows and the related accounting extensions.'],
      value: ['A controlled path from request to accounting entry.', 'Open custody and pending approvals visible at any time.'],
      brief: { p: 'Requests and custody were followed up one by one.', s: 'One approval path from request to accounting entry.', r: 'Engineering contribution to the workflows.', v: 'Open custody visible at any time.' }
    },
    ar: {
      title: 'إدارة الطلبات المالية والعهد', short: 'المالية والعهد',
      dek: 'لكل مصروف وطلب شراء وعهدة مالك واضح ومسار اعتماد ومكان في الحسابات.',
      problem: 'كانت الطلبات المالية تمر بعدة إدارات قبل الصرف، وكان لا بد من متابعة العهد النقدية والعينية حتى تسويتها. ومن دون مسار منظم، يصعب تتبع الاعتمادات المعلقة والعهد المفتوحة.',
      solution: 'إجراءات مخصصة تنقل المصروفات والمشتريات والبدلات والعمولات والعهد عبر الاعتمادات الإدارية واعتمادات الموارد البشرية والمحاسبة، ثم التسوية والصرف، لتصل قيودها إلى المحاسبة والأصول والموازنات التحليلية.',
      decisions: ['متابعة العهد النقدية والعينية كسجلات لها مالك حتى التسوية أو التسليم.', 'توجيه كل اعتماد إلى الإدارة المسؤولة عن القرار.'],
      role: ['مساهمة هندسية في إجراءات الطلبات والاعتمادات والعهد والتسويات، وما يرتبط بها من تخصيصات محاسبية.'],
      value: ['مسار منضبط من الطلب حتى القيد المحاسبي.', 'العهد المفتوحة والاعتمادات المعلقة واضحة في أي وقت.'],
      brief: { p: 'طلبات وعهد تُتابع كلٌّ على حدة.', s: 'مسار اعتماد واحد من الطلب حتى القيد المحاسبي.', r: 'مساهمة هندسية في تطوير الإجراءات.', v: 'العهد المفتوحة واضحة في أي وقت.' }
    }
  },
  'governance-compliance': {
    en: {
      title: 'Corporate Compliance and Digital Governance', short: 'Governance',
      dek: 'Turning regulatory obligations and board decisions into structured records that can be audited.',
      problem: 'Obligations depend on an organization’s type and activities, and governance decisions need a clear record of who was invited, who attended, what was voted on and what was decided. Spread across documents, neither was easy to follow or audit.',
      solution: 'Organizations are classified by regime, type and activity, and that classification determines the compliance requirements that apply. Governance bodies run their meetings inside the system, from invitations and agenda items to votes, decisions, minutes and signatures.',
      decisions: ['Configure compliance requirements instead of hard-coding them, so they follow each organization’s classification.', 'Record every governance step, from invitation to minutes, as its own entry.'],
      role: ['Developed the compliance and document-tracking workflows.'],
      value: ['Structured follow-up of regulatory obligations.', 'Board and committee decisions that can be traced and audited.'],
      brief: { p: 'Obligations and decisions were spread across documents.', s: 'Configurable compliance and governance recorded in the system.', r: 'Developed the compliance and document-tracking workflows.', v: 'Decisions that can be audited.' }
    },
    ar: {
      title: 'الامتثال المؤسسي والحوكمة الرقمية', short: 'الحوكمة والامتثال',
      dek: 'تحويل الالتزامات النظامية وقرارات المجالس إلى سجلات منظمة قابلة للتدقيق.',
      problem: 'تختلف الالتزامات النظامية باختلاف نوع المنشأة ونشاطها، وتحتاج قرارات الحوكمة إلى سجل واضح بمن دُعي ومن حضر وما صُوّت عليه وما تقرر. وحين تتوزع هذه المعلومات بين المستندات يصعب تتبعها وتدقيقها.',
      solution: 'تُصنَّف المنشآت حسب النظام والنوع والنشاط، ويحدد هذا التصنيف متطلبات الامتثال المنطبقة. وتعقد جهات الحوكمة اجتماعاتها داخل النظام، من الدعوات وجدول الأعمال إلى التصويت والقرارات والمحاضر والتوقيعات.',
      decisions: ['تهيئة متطلبات الامتثال من الإعدادات بدل كتابتها في الكود، لتتبع تصنيف كل منشأة.', 'تسجيل كل خطوة في الحوكمة، من الدعوة إلى المحضر، كسجل مستقل.'],
      role: ['طوّرت إجراءات الامتثال وتتبع المستندات.'],
      value: ['متابعة منظمة للالتزامات النظامية.', 'قرارات مجالس ولجان يمكن تتبعها وتدقيقها.'],
      brief: { p: 'التزامات وقرارات موزعة بين المستندات.', s: 'امتثال قابل للتهيئة وحوكمة مسجلة داخل النظام.', r: 'تطوير إجراءات الامتثال وتتبع المستندات.', v: 'قرارات قابلة للتدقيق.' }
    }
  },
  'legal-document-automation': {
    en: {
      title: 'Legal Document and Contract Automation', short: 'Legal documents',
      dek: 'Assembling contracts and legal notices from reusable clauses and variables instead of starting from a blank page.',
      problem: 'Contracts and legal forms repeat the same structure with different parties, terms and options. Drafting each one by hand was slow and invited inconsistency, especially between the Arabic and English versions.',
      solution: 'Templates define clauses, options and variables. Users choose the options, add parties and payment terms, and submit a draft for review; the approved draft produces the final bilingual document. The same model covers labor regulations and legal notices.',
      decisions: ['Build documents from structured parts, so a change to a template applies everywhere it is used.', 'Keep both languages inside the same template rather than as separate copies.'],
      role: ['Engineering contribution to the template model and the drafting and review workflow.'],
      value: ['Consistent documents in both languages.', 'Less manual drafting for recurring contracts and forms.'],
      brief: { p: 'Every contract was drafted by hand.', s: 'Bilingual templates built from reusable clauses.', r: 'Engineering contribution to the template model.', v: 'Consistent documents in both languages.' }
    },
    ar: {
      title: 'أتمتة العقود والمستندات القانونية', short: 'المستندات القانونية',
      dek: 'بناء العقود والإشعارات القانونية من بنود ومتغيرات قابلة لإعادة الاستخدام، بدل البدء من صفحة فارغة.',
      problem: 'تتكرر في العقود والنماذج القانونية البنية نفسها مع اختلاف الأطراف والشروط والخيارات. وكانت صياغة كل مستند يدويًا تستهلك الوقت وتفتح الباب لعدم الاتساق، خاصة بين النسختين العربية والإنجليزية.',
      solution: 'يحدد القالب البنود والخيارات والمتغيرات، فيختار المستخدم الخيارات ويضيف الأطراف وشروط الدفع ثم يقدّم المسودة للمراجعة، وتُنتج المسودة المعتمدة المستند النهائي باللغتين. ويغطي النموذج نفسه لوائح تنظيم العمل والإشعارات القانونية.',
      decisions: ['بناء المستندات من أجزاء منظمة، فينعكس أي تعديل على القالب في كل مكان يُستخدم فيه.', 'حفظ اللغتين داخل القالب نفسه بدل نسختين منفصلتين.'],
      role: ['مساهمة هندسية في نموذج القوالب وإجراءات الصياغة والمراجعة.'],
      value: ['مستندات متسقة باللغتين.', 'صياغة يدوية أقل للعقود والنماذج المتكررة.'],
      brief: { p: 'كل عقد يُصاغ يدويًا من البداية.', s: 'قوالب ثنائية اللغة مبنية من بنود قابلة لإعادة الاستخدام.', r: 'مساهمة هندسية في نموذج القوالب.', v: 'مستندات متسقة باللغتين.' }
    }
  }
};
export const cases = caseData.map(c => ({ ...c, en: { ...copy[c.slug].en, scope: c.scope.en }, ar: { ...copy[c.slug].ar, scope: c.scope.ar } }));

/* ---------- more work ---------- */
const archiveCopy = {
  'employee-services': {
    en: { title: 'Employee self-service', text: 'A portal for attendance corrections, leave and approvals, employee documents with expiry reminders, and recruitment.' },
    ar: { title: 'الخدمات الذاتية للموظفين', text: 'بوابة لتصحيح الحضور والإجازات والموافقات، ومستندات الموظفين مع تذكيرات انتهائها، والتوظيف.' } },
  'performance-gamification': {
    en: { title: 'Performance and recognition', text: 'Configurable points, levels and rewards, and assessment records, integrated with HR and payroll.' },
    ar: { title: 'الأداء والتقدير الوظيفي', text: 'نقاط ومستويات ومكافآت قابلة للتهيئة، وسجلات للتقييم، متكاملة مع الموارد البشرية والرواتب.' } },
  'messaging-automation': {
    en: { title: 'Messaging and integration', text: 'Telegram and WhatsApp integrations, application notifications, and scheduled synchronization jobs with error logging and retries.' },
    ar: { title: 'التكامل وأتمتة المراسلة', text: 'تكاملات Telegram وWhatsApp وإشعارات التطبيقات، ومهام مزامنة مجدولة مع تسجيل الأخطاء وإعادة المحاولة.' } },
  'erp-platform-engineering': {
    en: { title: 'Enterprise platform engineering', text: 'The shared engineering behind these systems: module design, data models, Arabic localization and release management.' },
    ar: { title: 'هندسة المنصة المؤسسية', text: 'العمل الهندسي المشترك خلف هذه الأنظمة: تصميم الوحدات، ونماذج البيانات، والتعريب، وإدارة الإصدارات.' } }
};
export const archive = archiveData.map(a => ({ ...a, ...archiveCopy[a.id] }));

export const legacy = (() => {
  const m = {};
  cases.forEach(c => c.aliases.forEach(a => { m[a] = `/work/${c.slug}/`; }));
  archive.forEach(a => { if (!m[a.id]) m[a.id] = `/#a-${a.id}`; });
  m.erp = '/#a-erp-platform-engineering';
  m['biometric-integration'] = '/work/workforce-payroll/';
  return m;
})();

/* ---------- résumé ---------- */
export const resume = {
  en: {
    summary: 'Lead software developer and technical project manager with 5+ years building enterprise systems for HR and payroll, education, finance, legal services and corporate governance. Leads a development team that develops and maintains 30+ custom Odoo modules, working hands-on in Python, JavaScript and PostgreSQL across workflow automation and systems integration. Completing an MSc in Data Science at Nanyang Technological University, Singapore (expected 2027).',
    skills: [
      ['Engineering', 'Python, JavaScript, SQL, PostgreSQL, XML, HTML, CSS; Odoo ERP 15–19, Odoo ORM, OWL, QWeb'],
      ['Architecture and data', 'Enterprise architecture, modular development, relational data modeling, workflow automation, document management'],
      ['Integration', 'REST APIs, webhooks, hardware integration, messaging integrations, data synchronization, scheduled jobs'],
      ['Delivery', 'Git, GitHub, Odoo.sh, staging and production environments, debugging, release management'],
      ['Leadership', 'Development team leadership, technical project management, requirements analysis, solution design'],
      ['Access and reporting', 'Role-based access control, record rules, multi-company access, portal authentication, dashboards']
    ]
  },
  ar: {
    summary: 'قائدة تطوير برمجيات ومديرة مشاريع تقنية بخبرة تزيد على خمس سنوات في بناء أنظمة مؤسسية للموارد البشرية والرواتب والتعليم والمالية والخدمات القانونية والحوكمة المؤسسية. أقود فريق تطوير يطوّر ويصون أكثر من ٣٠ وحدة Odoo مخصصة، مع عمل مباشر في Python وJavaScript وPostgreSQL وأتمتة الإجراءات وتكامل الأنظمة. أدرس ماجستير علم البيانات في جامعة نانيانغ التقنية بسنغافورة، والتخرج المتوقع في ٢٠٢٧.',
    skills: [
      ['الهندسة', 'Python وJavaScript وSQL وPostgreSQL وXML وHTML وCSS؛ Odoo ERP 15–19 وOdoo ORM وOWL وQWeb'],
      ['المعمارية والبيانات', 'هندسة الأنظمة المؤسسية، والتطوير المعياري، ونمذجة البيانات العلائقية، وأتمتة الإجراءات، وإدارة المستندات'],
      ['التكامل', 'REST APIs وWebhooks والتكامل مع الأجهزة وتكاملات المراسلة ومزامنة البيانات والمهام المجدولة'],
      ['التنفيذ والإصدارات', 'Git وGitHub وOdoo.sh، وبيئات الاختبار والإنتاج، وتصحيح الأخطاء، وإدارة الإصدارات'],
      ['القيادة', 'قيادة فرق التطوير، وإدارة المشاريع التقنية، وتحليل المتطلبات، وتصميم الحلول'],
      ['الصلاحيات والتقارير', 'الصلاحيات حسب الأدوار، وقواعد السجلات، والوصول متعدد الشركات، والمصادقة في البوابات، ولوحات المعلومات']
    ]
  }
};
