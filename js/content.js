/*
 * Site content: the single source of truth for every professional fact and translation.
 * Edit this file to change text, add projects or skills. Then run `node scripts/build.mjs`
 * to refresh the pre-rendered HTML in index.html and resume.html (for search engines and no-JS visitors).
 * Every entry has an English (en) and Arabic (ar) version.
 */

export const site = {
  url: 'https://afnanaltamimi.com',
  email: 'afnanaltamimi98@gmail.com',
  linkedin: 'https://www.linkedin.com/in/afnan-altamimi-75961a2a2/',
  github: 'https://github.com/afnan-altamimi',
  version: 'V3.2 — Career & Portfolio Expansion'
};

/* Interface strings */
export const ui = {
  en: {
    brand: 'Connected Intelligence', skip: 'Skip to content', menu: 'Menu', close: 'Close',
    galaxy: 'Galaxy', portfolio: 'Portfolio', resume: 'View resume', lang: 'العربية', langCode: 'ar',
    explore: 'Explore the galaxy', openPortfolio: 'Portfolio view',
    hintTouch: 'Drag to orbit · Pinch to zoom · Tap a planet', hintMouse: 'Drag to orbit · Scroll to zoom · Select a planet or the A',
    back: 'Back to galaxy', prev: 'Previous', next: 'Next', inPortfolio: 'Open in portfolio view',
    copyLink: 'Copy link to this section', copied: 'Link copied', copyEmail: 'Copy email', emailCopied: 'Email copied',
    all: 'All projects', featuredF: 'Featured', featured: 'Featured', organization: 'Organization', category: 'Domain', overview: 'Overview', contributions: 'Key contributions',
    domains: 'Business domains', impact: 'Business purpose & impact', related: 'Related projects', viewProject: 'View project', techSkills: 'Technical expertise',
    proWork: 'Professional work', selected: 'Selected projects', fullPortfolio: 'Full project portfolio', summary: 'Professional summary', skillsT: 'Technical skills',
    projectsAt: 'Projects', responsibilities: 'Responsibilities & achievements', present: 'Present',
    illus: 'Abstract illustration of the project scope. It is not a diagram of the actual system.',
    practice: 'Professional practice', study: 'Current academic focus', studyNote: 'Areas I am studying now, kept separate from professional experience.',
    filterLabel: 'Filter projects by domain', showing: n => `${n} ${n === 1 ? 'project' : 'projects'}`,
    timeline: 'Career timeline', print: 'Print or save as PDF', backToSite: 'Back to website',
    fallback: 'The 3D galaxy is not available on this device, so the full portfolio is shown.',
    projectN: n => `Project ${n}`, of: 'of', footer: 'Afnan Altamimi · Saudi Arabia',
    aboutA: 'About', sections: 'Sections', location: 'Location', website: 'Website', email: 'Email'
  },
  ar: {
    brand: 'الذكاء المترابط', skip: 'انتقل إلى المحتوى', menu: 'القائمة', close: 'إغلاق',
    galaxy: 'المجرة', portfolio: 'الملف المهني', resume: 'عرض السيرة الذاتية', lang: 'English', langCode: 'en',
    explore: 'استكشف المجرة', openPortfolio: 'عرض الملف المهني',
    hintTouch: 'اسحب للتدوير · قرّب بإصبعين · اضغط على كوكب', hintMouse: 'اسحب للتدوير · مرّر للتقريب · اختر كوكبًا أو حرف A',
    back: 'العودة إلى المجرة', prev: 'السابق', next: 'التالي', inPortfolio: 'افتح في عرض الملف المهني',
    copyLink: 'نسخ رابط هذا القسم', copied: 'تم نسخ الرابط', copyEmail: 'نسخ البريد', emailCopied: 'تم نسخ البريد',
    all: 'كل المشاريع', featuredF: 'المشاريع المميزة', featured: 'مميز', organization: 'الجهة', category: 'المجال', overview: 'نظرة عامة', contributions: 'أبرز المساهمات',
    domains: 'مجالات الأعمال', impact: 'الغرض والأثر', related: 'مشاريع مرتبطة', viewProject: 'عرض المشروع', techSkills: 'الخبرات التقنية',
    proWork: 'عمل مهني', selected: 'مشاريع مختارة', fullPortfolio: 'الملف الكامل للمشاريع', summary: 'الملخص المهني', skillsT: 'المهارات التقنية',
    projectsAt: 'المشاريع', responsibilities: 'المسؤوليات والإنجازات', present: 'حتى الآن',
    illus: 'رسم تجريدي يوضّح نطاق المشروع، وليس مخططًا هندسيًا للنظام الفعلي.',
    practice: 'خبرة مهنية', study: 'التركيز الأكاديمي الحالي', studyNote: 'مجالات أدرسها حاليًا، منفصلة عن الخبرة المهنية الفعلية.',
    filterLabel: 'تصفية المشاريع حسب المجال', showing: n => n === 1 ? 'مشروع واحد' : n === 2 ? 'مشروعان' : `${toAr(n)} ${n <= 10 ? 'مشاريع' : 'مشروعًا'}`,
    timeline: 'الخط الزمني المهني', print: 'طباعة أو حفظ بصيغة PDF', backToSite: 'العودة إلى الموقع',
    fallback: 'تجربة المجرة ثلاثية الأبعاد غير متاحة على هذا الجهاز، لذلك يُعرض الملف المهني كاملًا.',
    projectN: n => `المشروع ${toAr(n)}`, of: 'من', footer: 'أفنان التميمي · المملكة العربية السعودية',
    aboutA: 'نبذة عني', sections: 'الأقسام', location: 'الموقع', website: 'الموقع الإلكتروني', email: 'البريد الإلكتروني'
  }
};

export function toAr(n) { return String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); }

/* Identity */
export const profile = {
  en: {
    name: 'Afnan Altamimi', alt: 'أفنان التميمي',
    title: 'Enterprise Lead Software Developer',
    sub: 'Technical Project Manager | MSc Data Science Candidate',
    statement: 'Designing connected enterprise systems that turn complex business processes into structured, maintainable software solutions.',
    highlights: [['5+', 'Years of professional experience'], ['30+', 'Custom enterprise modules'], ['Cross-industry', 'Enterprise solutions', 'w'], ['MSc', 'Data Science — NTU']],
    aboutTitle: 'About me',
    about: [
      'I am an Enterprise Lead Software Developer and Technical Project Manager with over five years of professional experience building enterprise software across multiple business domains. My work connects systems architecture, business logic, data models, user interfaces, integrations, and technical delivery.',
      'My portfolio spans integrated education platforms, workforce and Saudi payroll workflows, employee services, financial operations, legal case and document management, digital governance, and enterprise messaging automation. I have led development teams and contributed to more than 30 custom Odoo modules, with an emphasis on translating business requirements into coherent, maintainable systems.',
      'I am currently pursuing a Master of Science in Data Science at Nanyang Technological University (NTU), Singapore, complementing my enterprise software engineering background with study in machine learning, artificial intelligence, and data analytics.'
    ],
    summary: 'Enterprise Lead Software Developer and Technical Project Manager with 5+ years of experience designing, architecting, and delivering enterprise applications across education, human resources, payroll, financial operations, legal services, and corporate governance. Experienced in Python, JavaScript, PostgreSQL, modular ERP architecture, full-stack development, workflow automation, API integration, and technical team leadership. Led the development and maintenance of 30+ custom Odoo modules, translating complex business requirements into integrated, maintainable solutions. Currently pursuing an MSc in Data Science at Nanyang Technological University (NTU), Singapore, expanding expertise in machine learning, AI, and data analytics.'
  },
  ar: {
    name: 'أفنان التميمي', alt: 'Afnan Altamimi',
    title: 'قائدة تطوير البرمجيات المؤسسية',
    sub: 'مديرة مشاريع تقنية | طالبة ماجستير علوم البيانات',
    statement: 'أصمم أنظمة مؤسسية مترابطة تحوّل عمليات الأعمال المعقدة إلى حلول برمجية منظمة وقابلة للصيانة.',
    highlights: [['+٥', 'سنوات من الخبرة المهنية'], ['+٣٠', 'وحدة برمجية مؤسسية مخصصة'], ['متعددة القطاعات', 'حلول مؤسسية', 'w'], ['ماجستير', 'علوم البيانات — NTU']],
    aboutTitle: 'نبذة عني',
    about: [
      'أنا قائدة تطوير برمجيات مؤسسية ومديرة مشاريع تقنية، بخبرة مهنية تتجاوز خمس سنوات في بناء البرمجيات المؤسسية عبر مجالات أعمال متعددة. يجمع عملي بين معمارية الأنظمة ومنطق الأعمال ونماذج البيانات وواجهات المستخدم والتكاملات والتنفيذ التقني.',
      'تشمل مشاريعي منصات التعليم المتكاملة، وأنظمة القوى العاملة والرواتب السعودية، وخدمات الموظفين، والعمليات المالية، وإدارة القضايا والمستندات القانونية، والحوكمة الرقمية، وأتمتة الاتصالات المؤسسية. قدت فرق تطوير وساهمت في أكثر من ٣٠ وحدة Odoo مخصصة، مع التركيز على تحويل متطلبات الأعمال إلى أنظمة مترابطة وقابلة للصيانة.',
      'أدرس حاليًا ماجستير علوم البيانات في جامعة نانيانغ التقنية في سنغافورة، لاستكمال خبرتي في هندسة البرمجيات المؤسسية بالدراسة في تعلم الآلة والذكاء الاصطناعي وتحليل البيانات.'
    ],
    summary: 'قائدة تطوير برمجيات مؤسسية ومديرة مشاريع تقنية، بخبرة مهنية تتجاوز خمس سنوات في تصميم وهندسة وتنفيذ تطبيقات مؤسسية في قطاعات التعليم والموارد البشرية والرواتب والعمليات المالية والخدمات القانونية والحوكمة المؤسسية. أمتلك خبرة في Python وJavaScript وPostgreSQL ومعمارية أنظمة ERP المعيارية وتطوير التطبيقات المتكاملة وأتمتة الإجراءات وتكامل الأنظمة وقيادة فرق التطوير. قدت تطوير وصيانة أكثر من ٣٠ وحدة مخصصة على Odoo، وتحويل متطلبات الأعمال المعقدة إلى حلول مترابطة وقابلة للصيانة. أدرس حاليًا ماجستير علوم البيانات في جامعة نانيانغ التقنية في سنغافورة لتوسيع خبرتي في تعلم الآلة والذكاء الاصطناعي وتحليل البيانات.'
  }
};

/* Sections. `planet` is the index of the planet that represents the section in the galaxy. */
export const sections = [
  { id: 'experience', planet: 0, en: 'Experience', ar: 'الخبرات المهنية' },
  { id: 'projects', planet: 1, en: 'Projects', ar: 'المشاريع' },
  { id: 'expertise', planet: 2, en: 'Technical Expertise', ar: 'الخبرات التقنية' },
  { id: 'education', planet: 3, en: 'Education', ar: 'التعليم' },
  { id: 'leadership', planet: 4, en: 'Technical Leadership', ar: 'القيادة التقنية' },
  { id: 'contact', planet: 5, en: 'Contact', ar: 'التواصل' }
];

export const orgs = {
  maten: { en: 'Maten Investment Company', ar: 'Maten Investment Company' },
  citylaw: { en: 'The City Law Firm', ar: 'The City Law Firm' }
};

/* Experience. `projects` lists only the project links confirmed for each role. `from`/`to` are years for the timeline (null = present). */
export const experience = [
  {
    id: 'maten', org: 'maten', from: 2023.1, to: null, projects: ['school-management', 'workforce-payroll', 'performance-gamification'],
    en: {
      role: 'Lead Software Developer | Technical Project Manager', period: 'February 2023 — Present', loc: 'Saudi Arabia',
      points: [
        'Lead a development team in architecting, developing, and maintaining 30+ custom Odoo modules across HR, payroll, education, and legal operations, aligning cross-department requirements with scalable enterprise solutions.',
        'Design integrated workforce workflows connecting attendance, work entries, timesheets, employee schedules, overtime, payroll deductions, and approval processes.',
        'Engineer employee performance and reward systems integrated with HR and payroll, and develop employee-facing portals and personnel management workflows.',
        'Design and deploy a comprehensive school management platform connecting students, parents, teachers, and administrators through digital services and data-driven dashboards.',
        'Develop enterprise integrations, workflow automation, relational data models, and user-facing interfaces; coordinate requirements, technical implementation, and delivery.'
      ]
    },
    ar: {
      role: 'قائدة تطوير البرمجيات | مديرة المشاريع التقنية', period: 'فبراير ٢٠٢٣ — حتى الآن', loc: 'المملكة العربية السعودية',
      points: [
        'قيادة فريق تطوير لهندسة وتطوير وصيانة أكثر من ٣٠ وحدة Odoo مخصصة في مجالات الموارد البشرية والرواتب والتعليم والعمليات القانونية، ومواءمة المتطلبات المشتركة بين الإدارات مع الحلول المؤسسية القابلة للتوسع.',
        'تصميم إجراءات متكاملة لإدارة القوى العاملة تربط الحضور وسجلات العمل وساعات العمل والجداول والعمل الإضافي وخصومات الرواتب ومسارات الاعتماد.',
        'هندسة أنظمة تقييم أداء الموظفين والمكافآت المتكاملة مع الموارد البشرية والرواتب، وتطوير بوابات الموظفين وإجراءات إدارة شؤونهم.',
        'تصميم وإطلاق منصة شاملة لإدارة المدارس تربط الطلاب وأولياء الأمور والمعلمين والإدارة عبر خدمات رقمية ولوحات معلومات قائمة على البيانات.',
        'تطوير التكاملات المؤسسية والأتمتة ونماذج البيانات العلائقية وواجهات المستخدم، وتنسيق المتطلبات والتنفيذ والتسليم التقني.'
      ]
    }
  },
  {
    id: 'citylaw', org: 'citylaw', from: 2021.0, to: 2023.1, projects: ['legal-operations', 'compliance-governance', 'messaging-automation'],
    en: {
      role: 'Software Developer', period: 'January 2021 — February 2023', loc: 'Saudi Arabia',
      points: [
        'Designed and developed an Odoo-based legal case and document management platform covering litigation, legal consultations, and regulatory documentation, enabling secure client access to case and consultation information.',
        'Developed corporate compliance and document-tracking workflows supporting internal governance, process traceability, and digitized legal operations.',
        'Integrated Telegram API notifications for real-time task updates and client communications.',
        'Automated internal business workflows and developed analytical reports and dashboards supporting legal and administrative decision-making.'
      ]
    },
    ar: {
      role: 'مطوّرة برمجيات', period: 'يناير ٢٠٢١ — فبراير ٢٠٢٣', loc: 'المملكة العربية السعودية',
      points: [
        'تصميم وتطوير منصة قانونية على Odoo لإدارة القضايا والتقاضي والاستشارات والمستندات النظامية، وإتاحة الوصول الآمن للعملاء إلى معلومات قضاياهم واستشاراتهم.',
        'تطوير إجراءات الامتثال المؤسسي وتتبع المستندات لدعم الحوكمة الداخلية وإمكانية تتبع العمليات القانونية ورقمنتها.',
        'تكامل Telegram API لإرسال تحديثات المهام وإشعارات العملاء لحظيًا.',
        'أتمتة إجراءات الأعمال الداخلية وتطوير التقارير التحليلية ولوحات المعلومات لدعم اتخاذ القرار لدى الفرق القانونية والإدارية.'
      ]
    }
  }
];

/* Project domains (filters). Each project has one `domain`; `featured` projects also carry the 'featured' filter. */
export const filters = [
  { id: 'education', en: 'Education Technology', ar: 'تقنيات التعليم' },
  { id: 'hr', en: 'HR Technology', ar: 'تقنيات الموارد البشرية' },
  { id: 'finance', en: 'Financial Systems', ar: 'الأنظمة المالية' },
  { id: 'legal', en: 'LegalTech & Corporate Governance', ar: 'التقنيات القانونية والحوكمة' },
  { id: 'integration', en: 'Enterprise Systems & Integration', ar: 'هندسة الأنظمة والتكاملات' }
];

/* Projects: 13 portfolio groups (editorial groupings of professional work, not separate commercial products).
   `org` is set only where the employer link is confirmed; `related` lists real relationships only;
   `aliases` keeps older shared links (#project-<alias>) working. */
export const projects = [
  {
    id: 'school-management', n: '01', domain: 'education', featured: true, org: 'maten', aliases: ['school'],
    related: ['academic-scheduling', 'enrichment-enrollment', 'biometric-integration'],
    en: { title: 'Integrated School Management Platform',
      overview: 'A comprehensive education management platform connecting school administration, students, guardians, teachers, counselors, and operational staff through integrated academic, administrative, financial, and portal workflows.',
      scope: ['School structure: schools, stages, tracks, sections, classes, class groups, academic years, terms, and vacations.',
        'Student and guardian records; online admission, enrollment, and student registration workflows.',
        'Academic records and certificates; subjects, examinations, grades, assignments, participation, weekly learning plans, and virtual classes.',
        'Attendance, absence, behavior, student permissions and call-up workflows; student points and behavior tracking.',
        'Counseling cases, sessions, guidance programs, student councils, parent visits, and support for students requiring academic follow-up.',
        'Qiyas results and academic comparisons; dashboards and reporting.',
        'Tuition fees, student contracts, invoicing, discounts, and promissory-note workflows.',
        'Multi-role portals for students, guardians, teachers, counselors, observers, and drivers; national-ID-based signup and OTP verification; portal messaging.'],
      impact: 'Connects academic, administrative and financial processes through shared workflows and role-specific services; supports school-wide operational visibility.',
      skills: ['Full-Stack Development', 'Relational Data Modeling', 'Odoo ORM', 'Web Portals', 'Business Workflow Automation', 'Dashboards'] },
    ar: { title: 'منظومة إدارة المدارس المتكاملة',
      overview: 'منصة شاملة لإدارة المدارس تربط الإدارة والطلاب وأولياء الأمور والمعلمين والمرشدين والفرق التشغيلية عبر إجراءات أكاديمية وإدارية ومالية وبوابات إلكترونية مترابطة.',
      scope: ['هيكلة المدارس والمراحل والمسارات والأقسام والفصول والشعب والسنوات والفصول الدراسية والإجازات.',
        'بيانات الطلاب وأولياء الأمور والقبول والتسجيل الإلكتروني.',
        'السجلات والشهادات الأكاديمية والمواد والاختبارات والدرجات والواجبات والمشاركات والخطط الأسبوعية والفصول الافتراضية.',
        'الحضور والغياب والسلوك والاستئذان والاستدعاء ونقاط الطلاب.',
        'الحالات والجلسات والبرامج الإرشادية والمجالس الطلابية وزيارات أولياء الأمور ومتابعة الطلاب أكاديميًا.',
        'نتائج قياس والمقارنات الأكاديمية والتقارير ولوحات المعلومات.',
        'الرسوم وعقود الطلاب والفواتير والخصومات وإجراءات السندات لأمر.',
        'بوابات للطلاب وأولياء الأمور والمعلمين والمرشدين والمراقبين والسائقين، والتسجيل بالهوية الوطنية والتحقق برمز OTP والتواصل عبر البوابة.'],
      impact: 'يربط العمليات الأكاديمية والإدارية والمالية ويتيح خدمات مخصصة للأدوار المختلفة ورؤية تشغيلية موحدة.',
      skills: ['التطوير المتكامل (Full-Stack)', 'نمذجة البيانات العلائقية', 'Odoo ORM', 'البوابات الإلكترونية', 'أتمتة إجراءات الأعمال', 'لوحات المعلومات'] }
  },
  {
    id: 'academic-scheduling', n: '02', domain: 'education', featured: false, related: ['school-management'],
    en: { title: 'Academic Scheduling & Resource Planning',
      overview: 'A scheduling and planning application for academic periods, teaching workloads, subject allocations, and interactive timetable visualization.',
      scope: ['Subject and teacher allocation.', 'Teaching quotas and unavailable periods.', 'Timetable creation.', 'Period and term overlap handling.',
        'Interactive OWL timetable grid with filtering and visual differentiation.', 'Teacher and class schedules.', 'Planning analysis and reports.'],
      impact: 'Supports coordinated timetable planning and makes teaching schedules and resource allocation easier to inspect.',
      skills: ['Scheduling', 'Resource Planning', 'OWL', 'JavaScript', 'Interactive UI', 'Business Rules'] },
    ar: { title: 'نظام الجداول الدراسية وتخطيط الموارد التعليمية',
      overview: 'تطبيق لتخطيط الفترات الدراسية وأنصبة المعلمين وتوزيع المواد وعرض الجداول بواجهات تفاعلية.',
      scope: ['توزيع المواد والمعلمين.', 'الأنصبة والفترات غير المتاحة.', 'إنشاء الجداول.', 'التعامل مع تداخل الفترات والفصول الدراسية.',
        'شبكة جداول تفاعلية باستخدام OWL مع الفلاتر والتمييز البصري.', 'جداول المعلمين والفصول.', 'تحليل التخطيط والتقارير.'],
      impact: 'يدعم تنسيق الجداول وتوضيح توزيع الحصص والموارد التعليمية.',
      skills: ['الجدولة', 'تخطيط الموارد', 'OWL', 'JavaScript', 'الواجهات التفاعلية', 'قواعد الأعمال'] }
  },
  {
    id: 'enrichment-enrollment', n: '03', domain: 'education', featured: false, related: ['school-management'],
    en: { title: 'Educational Enrichment & Enrollment Platform',
      overview: 'A dedicated management and enrollment workflow for educational enrichment programs, classes, groups, and participation.',
      scope: ['Program and group configuration.', 'Online enrollment and student selection.', 'Capacity and waiting-list management.', 'Attendance tracking.',
        'Pricing and sales/invoicing workflows.', 'Participation and group reports.'],
      impact: 'Connects enrichment program administration, enrollment, participation, and financial follow-up.',
      skills: ['Enrollment Systems', 'Capacity Management', 'Portal Workflows', 'Reporting', 'ERP Integration'] },
    ar: { title: 'منصة البرامج الإثرائية والتسجيل',
      overview: 'منظومة مخصصة لإدارة البرامج الإثرائية والفصول والمجموعات والتسجيل والمشاركة.',
      scope: ['تهيئة البرامج والمجموعات.', 'التسجيل الإلكتروني واختيار الطلاب.', 'الطاقة الاستيعابية وقوائم الانتظار.', 'متابعة الحضور.',
        'التسعير وإجراءات المبيعات والفوترة.', 'تقارير المشاركات والمجموعات.'],
      impact: 'يربط إدارة البرامج والتسجيل والمشاركة والمتابعة المالية.',
      skills: ['أنظمة التسجيل', 'إدارة الطاقة الاستيعابية', 'إجراءات البوابات', 'التقارير', 'التكامل مع ERP'] }
  },
  {
    id: 'workforce-payroll', n: '04', domain: 'hr', featured: true, org: 'maten', aliases: ['attendance'],
    related: ['biometric-integration', 'employee-services', 'performance-gamification'],
    en: { title: 'Integrated Workforce & Saudi Payroll Platform',
      overview: 'An integrated workforce and payroll solution connecting time management, working schedules, attendance exceptions, work entries, payroll adjustments, and approval workflows in a Saudi business context.',
      scope: ['Attendance, late arrival, absence, corrections, exemptions, leave and timesheet processing.',
        'Work-entry generation for normal, flexible, and multi-period working schedules; breaks, shifts, overtime, and work trips.',
        'Location/IP-based attendance restrictions and approval of time-related requests.',
        'Employee contracts, probation-related workflows, debts, violations, penalties, salary adjustments, and payroll deductions.',
        'Payslip approval, clearance workflows, payroll reports and spreadsheet exports.'],
      impact: 'Links workforce time records and business rules with payroll-related processing and review.',
      skills: ['Payroll Workflow Engineering', 'Business Rules', 'Odoo HR', 'Automation', 'Reporting'] },
    ar: { title: 'منظومة إدارة القوى العاملة والرواتب السعودية',
      overview: 'منظومة متكاملة تربط إدارة أوقات العمل والجداول واستثناءات الحضور وسجلات العمل وتعديلات الرواتب والموافقات ضمن سياق الأعمال السعودي.',
      scope: ['الحضور والتأخر والغياب والتصحيح والإعفاءات والإجازات وساعات العمل.',
        'توليد سجلات العمل للجداول العادية والمرنة ومتعددة الفترات؛ الاستراحات والمناوبات والعمل الإضافي والمهمات.',
        'قيود الحضور المرتبطة بالموقع وعنوان IP واعتماد طلبات الوقت.',
        'العقود وفترات التجربة والمديونيات والمخالفات والجزاءات وتعديلات الرواتب وخصوماتها.',
        'اعتماد مسيرات الرواتب والمخالصات والتقارير والتصدير.'],
      impact: 'يربط سجلات أوقات العمل وقواعد الأعمال بمعالجة الرواتب ومراجعتها.',
      skills: ['هندسة إجراءات الرواتب', 'قواعد الأعمال', 'Odoo HR', 'الأتمتة', 'التقارير'] }
  },
  {
    id: 'employee-services', n: '05', domain: 'hr', featured: false, related: ['workforce-payroll', 'performance-gamification'],
    en: { title: 'Employee Self-Service & Talent Management',
      overview: 'Employee-facing digital services and personnel workflows that connect self-service requests, employee information, operational tasks, and recruitment.',
      scope: ['Employee portal.', 'Attendance and correction requests; leave and approval workflows.', 'Task, project and time management.',
        'Employee documents and expiration reminders.', 'Personnel information, operational HR records and appraisal-related records.',
        'Recruitment forms, applicant qualifications and skills, résumé and attachment handling.'],
      impact: 'Brings employee-facing requests and personnel processes into a connected digital workflow.',
      skills: ['Employee Portals', 'HRIS', 'Recruitment Workflows', 'Full-Stack Development', 'Access Control'] },
    ar: { title: 'منصة الخدمات الذاتية وإدارة الموظفين والتوظيف',
      overview: 'خدمات رقمية للموظفين تربط طلبات الخدمة الذاتية والمعلومات الوظيفية والمهام التشغيلية والتوظيف.',
      scope: ['بوابة الموظف.', 'طلبات الحضور وتصحيحه؛ الإجازات والموافقات.', 'إدارة المهام والمشاريع والوقت.',
        'مستندات الموظفين وتذكيرات انتهاء الوثائق.', 'البيانات الوظيفية والإدارية وسجلات مرتبطة بالتقييم.',
        'نماذج التوظيف ومؤهلات ومهارات المتقدمين والتعامل مع السير الذاتية والمرفقات.'],
      impact: 'يوحد طلبات الموظفين وإجراءات شؤونهم ضمن مسار رقمي مترابط.',
      skills: ['بوابات الموظفين', 'أنظمة معلومات الموارد البشرية', 'إجراءات التوظيف', 'التطوير المتكامل (Full-Stack)', 'التحكم في الصلاحيات'] }
  },
  {
    id: 'performance-gamification', n: '06', domain: 'hr', featured: false, org: 'maten', aliases: ['performance'],
    related: ['employee-services', 'workforce-payroll'],
    en: { title: 'Employee Performance, Assessment & Gamification',
      overview: 'Employee engagement and performance workflows combining evaluation, points, levels, rewards, onboarding, and assessment records.',
      scope: ['Performance-related workflows.', 'Configurable points, levels and rewards.', 'Automated and recurring points.', 'Remote-work-related reward workflows.',
        'Onboarding.', 'Integration with employee information and HR workflows.', 'Management of Birkman assessment information and indicators.'],
      impact: 'Supports structured performance-related records, employee recognition, and consistent reward workflows.',
      skills: ['Gamification', 'Business Rules', 'HR Automation', 'Assessment Data Management'] },
    ar: { title: 'نظام أداء الموظفين والتقييم والمكافآت',
      overview: 'إجراءات لتقييم أداء الموظفين وتحفيزهم تجمع التقييم والنقاط والمستويات والمكافآت والتأهيل وسجلات الاختبارات التقييمية.',
      scope: ['إجراءات مرتبطة بالأداء.', 'النقاط والمستويات والمكافآت القابلة للتهيئة.', 'النقاط الآلية والدورية.', 'إجراءات المكافآت المرتبطة بالعمل عن بُعد.',
        'تأهيل الموظفين الجدد.', 'التكامل مع بيانات الموظفين وإجراءات الموارد البشرية.', 'إدارة بيانات ومؤشرات تقييمات Birkman.'],
      impact: 'يدعم تنظيم سجلات الأداء والتقدير الوظيفي وإجراءات المكافآت.',
      skills: ['التحفيز بالألعاب (Gamification)', 'قواعد الأعمال', 'أتمتة الموارد البشرية', 'إدارة بيانات التقييم'] }
  },
  {
    id: 'biometric-integration', n: '07', domain: 'hr', featured: false, related: ['workforce-payroll', 'school-management'],
    en: { title: 'Biometric Attendance Integration',
      overview: 'A connector between Suprema BioStar 2 and enterprise attendance workflows, supporting device management and synchronization of attendance records.',
      scope: ['BioStar API connectivity.', 'Server and device configuration.', 'User import and synchronization.', 'Scheduled and real-time event handling.',
        'Attendance-log processing and matching.', 'Multi-device support.', 'Employee and student attendance workflows and absence-risk indicators where configured.'],
      impact: 'Connects device-generated attendance events with business records and reduces reliance on manual data transfer.',
      skills: ['Hardware Integration', 'REST API', 'Data Synchronization', 'Event Processing', 'Attendance Systems'] },
    ar: { title: 'التكامل مع أجهزة الحضور البيومترية',
      overview: 'تكامل بين Suprema BioStar 2 وإجراءات الحضور المؤسسية، لدعم إدارة الأجهزة ومزامنة سجلات الحضور.',
      scope: ['الاتصال بواجهات BioStar.', 'تهيئة الخوادم والأجهزة.', 'استيراد المستخدمين ومزامنتهم.', 'معالجة الأحداث الدورية واللحظية.',
        'معالجة سجلات الحضور ومطابقتها.', 'دعم أجهزة متعددة.', 'إجراءات حضور الموظفين والطلاب ومؤشرات مخاطر الغياب حيث تكون مهيأة.'],
      impact: 'يربط أحداث الحضور الصادرة من الأجهزة بسجلات الأعمال ويقلل الحاجة إلى النقل اليدوي للبيانات.',
      skills: ['التكامل مع الأجهزة', 'REST API', 'مزامنة البيانات', 'معالجة الأحداث', 'أنظمة الحضور'] }
  },
  {
    id: 'financial-custody', n: '08', domain: 'finance', featured: true, related: ['erp-platform-engineering'],
    en: { title: 'Enterprise Financial & Custody Management',
      overview: 'Customized enterprise financial workflows for expenses, purchasing requests, cash and asset custody, settlements, and accounting-related approvals.',
      scope: ['Expense and purchase-request management.', 'Allowances, bonuses and commission requests.', 'Administrative, HR and accounting approvals.',
        'Temporary and permanent financial custody.', 'Asset custody and handover.', 'Settlement and payment workflow.',
        'Accounting, tax, journal, asset and analytic-budget extensions.', 'Sales orders, customer classifications, fiscal-year and report customizations.'],
      impact: 'Connects financial requests, custody records, approvals and accounting operations for structured operational follow-up.',
      skills: ['Financial Software', 'Accounting Workflows', 'Approval Processes', 'ERP Customization', 'Reporting'] },
    ar: { title: 'منظومة الإدارة المالية والعهد المؤسسية',
      overview: 'إجراءات مالية مؤسسية مخصصة للمصروفات وطلبات الشراء والعهد المالية والعينية والتسويات والموافقات المرتبطة بالمحاسبة.',
      scope: ['المصروفات وطلبات الشراء.', 'طلبات البدلات والمكافآت والعمولات.', 'الموافقات الإدارية والمالية والموارد البشرية.',
        'العهد المالية المؤقتة والمستديمة.', 'العهد العينية وتسليم الأصول.', 'التسويات وإجراءات الصرف.',
        'تخصيص المحاسبة والضرائب والقيود والأصول والموازنات التحليلية.', 'تخصيص أوامر البيع وتصنيفات العملاء والسنة المالية والتقارير.'],
      impact: 'يربط الطلبات المالية والعهد والموافقات والعمليات المحاسبية ضمن إجراءات منظمة للمتابعة.',
      skills: ['البرمجيات المالية', 'إجراءات المحاسبة', 'مسارات الاعتماد', 'تخصيص أنظمة ERP', 'التقارير'] }
  },
  {
    id: 'legal-operations', n: '09', domain: 'legal', featured: true, org: 'citylaw', aliases: ['legal'],
    related: ['legal-document-automation', 'compliance-governance', 'messaging-automation'],
    en: { title: 'Legal Operations & Case Management Platform',
      overview: 'A legal operations platform connecting litigation, legal consultations, service requests, document handling, client portals, and operational tracking.',
      scope: ['Case and litigation management.', 'Case classifications, legal tasks and reporting.', 'Consultation and contract-service requests.',
        'Client-facing legal service portals.', 'Helpdesk and service-delivery stages.', 'Attachment and document workflows.',
        'Employee workload, weekly tasks, quality, tracking and SLA-related reporting.'],
      impact: 'Supports digitized legal service delivery, case visibility and traceable operational workflows.',
      skills: ['LegalTech', 'Case Management', 'Document Management', 'Web Portals', 'Service Workflows', 'Analytics'] },
    ar: { title: 'منصة إدارة العمليات والخدمات القانونية',
      overview: 'منصة للعمليات القانونية تربط التقاضي والاستشارات وطلبات الخدمات والمستندات وبوابات العملاء والمتابعة التشغيلية.',
      scope: ['إدارة القضايا والتقاضي.', 'تصنيفات القضايا والمهام والتقارير القانونية.', 'طلبات الاستشارات وخدمات العقود.',
        'بوابات العملاء للخدمات القانونية.', 'التذاكر ومراحل تقديم الخدمة.', 'إجراءات المرفقات والمستندات.',
        'أعباء العمل والمهام الأسبوعية والجودة والمتابعة وتقارير مرتبطة بمستويات الخدمة.'],
      impact: 'يدعم تقديم الخدمات القانونية رقميًا ووضوح متابعة القضايا وإمكانية تتبع الإجراءات التشغيلية.',
      skills: ['التقنيات القانونية', 'إدارة القضايا', 'إدارة المستندات', 'البوابات الإلكترونية', 'إجراءات الخدمات', 'التحليلات'] }
  },
  {
    id: 'legal-document-automation', n: '10', domain: 'legal', featured: true, related: ['legal-operations', 'compliance-governance'],
    en: { title: 'Dynamic Legal Document & Contract Automation',
      overview: 'Configurable legal document generation and workflow automation for contracts, standardized forms, internal labor regulations, and notification documents.',
      scope: ['Dynamic contract and form templates.', 'Clauses, options, replacement variables and selections.', 'Related parties, tables and payment terms.',
        'Bilingual document content.', 'Labor regulation sections and violation categories.', 'Drafting, submission, review and document generation.',
        'Legal notification templates, recipient information and request tracking.'],
      impact: 'Supports reusable, configurable legal document workflows and more structured document preparation.',
      skills: ['Document Automation', 'Dynamic Templates', 'Relational Modeling', 'Workflow Engineering', 'Localization'] },
    ar: { title: 'نظام أتمتة العقود والمستندات القانونية',
      overview: 'نظام قابل للتهيئة لتوليد المستندات القانونية وأتمتة إجراءات العقود والنماذج الموحدة ولوائح تنظيم العمل والوثائق التبليغية.',
      scope: ['قوالب ديناميكية للعقود والنماذج.', 'البنود والخيارات والمتغيرات وحقول الاختيار.', 'الأطراف والجداول وشروط الدفع.',
        'محتوى مستندات باللغتين.', 'أقسام لوائح تنظيم العمل وتصنيفات المخالفات.', 'المسودات والتقديم والمراجعة وتوليد المستندات.',
        'قوالب الرسائل التبليغية والمستلمين ومتابعة الطلبات.'],
      impact: 'يدعم إجراءات مستندات قانونية قابلة لإعادة الاستخدام والتهيئة وإعداد الوثائق بصورة منظمة.',
      skills: ['أتمتة المستندات', 'القوالب الديناميكية', 'النمذجة العلائقية', 'هندسة الإجراءات', 'التعريب'] }
  },
  {
    id: 'compliance-governance', n: '11', domain: 'legal', featured: true, org: 'citylaw', aliases: ['compliance'],
    related: ['legal-operations', 'legal-document-automation'],
    en: { title: 'Corporate Compliance & Digital Governance',
      overview: 'Enterprise applications supporting corporate regulatory-obligation tracking and formal governance workflows, including meetings, decisions, and digital voting.',
      scope: ['Classification of organizations, systems, types and activities.', 'Configurable compliance questions and requirements.',
        'Tracking of obligations, violations and penalties where defined.', 'Compliance reports.', 'Company assemblies, partners, boards and committees.',
        'Invitations, meeting attendance, agenda items, discussions, questions, choices, votes and decisions.', 'Meeting minutes, signatures and objections.'],
      impact: 'Structures regulatory follow-up and formal governance records, supporting traceability of meetings and decisions.',
      skills: ['Corporate Governance', 'Regulatory Workflows', 'Digital Voting', 'Business Rules', 'Reporting'] },
    ar: { title: 'نظام الامتثال والحوكمة الرقمية',
      overview: 'تطبيقات مؤسسية لدعم متابعة الالتزامات النظامية وإجراءات الحوكمة الرسمية، بما فيها الاجتماعات والقرارات والتصويت الرقمي.',
      scope: ['تصنيف المنشآت والأنظمة والأنواع والأنشطة.', 'أسئلة ومتطلبات امتثال قابلة للتهيئة.',
        'متابعة الالتزامات والمخالفات والجزاءات حيث تكون معرفة.', 'تقارير الامتثال.', 'الجمعيات والشركاء ومجالس الإدارة واللجان.',
        'الدعوات والحضور وبنود الاجتماعات والمناقشات والأسئلة والخيارات والتصويت والقرارات.', 'المحاضر والتوقيعات والاعتراضات.'],
      impact: 'ينظم متابعة الالتزامات وسجلات الحوكمة ويدعم تتبع الاجتماعات والقرارات.',
      skills: ['الحوكمة المؤسسية', 'إجراءات الالتزامات النظامية', 'التصويت الرقمي', 'قواعد الأعمال', 'التقارير'] }
  },
  {
    id: 'messaging-automation', n: '12', domain: 'integration', featured: false, aliases: ['telegram', 'reporting'],
    related: ['legal-operations', 'workforce-payroll', 'erp-platform-engineering'],
    en: { title: 'Enterprise Messaging & Workflow Automation',
      overview: 'Integration and automation work connecting business events and enterprise workflows with messaging channels and application notifications.',
      scope: ['Telegram API integrations.', 'Customized WhatsApp and helpdesk messaging workflows.', 'Application notification subscriptions and employee announcements.',
        'Automated updates for tasks, approvals, attendance, HR/payroll, financial, education and legal operations.', 'Webhook-based integration.',
        'Use and customization of queued and scheduled synchronization jobs, trigger handling, error logging and retries where supported.'],
      impact: 'Connects business events with timely communication and structured operational follow-up.',
      skills: ['API Integration', 'Webhooks', 'Messaging Systems', 'Scheduled Jobs', 'Workflow Automation'] },
    ar: { title: 'منصة التكاملات والأتمتة والإشعارات المؤسسية',
      overview: 'تطويرات تكامل وأتمتة تربط أحداث الأعمال والإجراءات المؤسسية بقنوات المراسلة وإشعارات التطبيقات.',
      scope: ['تكاملات Telegram API.', 'تخصيص إجراءات المراسلة عبر WhatsApp والتذاكر.', 'اشتراكات إشعارات التطبيقات وإعلانات الموظفين.',
        'التحديثات الآلية للمهام والموافقات والحضور والموارد البشرية والرواتب والعمليات المالية والتعليمية والقانونية.', 'التكامل باستخدام Webhooks.',
        'استخدام وتخصيص مهام المزامنة المجدولة والمؤجلة والمحفزات وتسجيل الأخطاء وإعادة المحاولة حيث يدعمها الكود.'],
      impact: 'يربط أحداث الأعمال بالتواصل في الوقت المناسب والمتابعة التشغيلية المنظمة.',
      skills: ['تكامل واجهات API', 'Webhooks', 'أنظمة المراسلة', 'المهام المجدولة', 'أتمتة الإجراءات'] }
  },
  {
    id: 'erp-platform-engineering', n: '13', domain: 'integration', featured: false, aliases: ['erp'],
    related: ['messaging-automation', 'financial-custody'],
    en: { title: 'Enterprise ERP Architecture & Platform Engineering',
      overview: 'A cross-cutting engineering workstream for modular enterprise applications, shared platform capabilities, localized interfaces, reporting, and technical operations.',
      scope: ['Custom Odoo module design and maintenance.', 'Relational data models and business logic.', 'Cross-module integration.', 'Web interface customization.',
        'Dashboard and report customization.', 'Technical issue and suggestion tracking.', 'Arabic typography, interface branding, and language switching; reusable platform extensions.',
        'Supporting engineering practice: source control, debugging, staging/production workflows, technical coordination, and release management.'],
      impact: 'Supports maintainable, consistent enterprise applications and reuse of shared platform capabilities.',
      skills: ['ERP Architecture', 'Modular Development', 'Full-Stack Engineering', 'Localization', 'Dashboards', 'Software Delivery'] },
    ar: { title: 'هندسة المنصات والأنظمة المؤسسية',
      overview: 'نطاق هندسي مشترك لتطبيقات مؤسسية معيارية، وقدرات المنصة المشتركة، والواجهات المعربة، والتقارير والعمليات التقنية.',
      scope: ['تصميم وصيانة وحدات Odoo المخصصة.', 'نماذج البيانات العلائقية ومنطق الأعمال.', 'التكامل بين الوحدات.', 'تخصيص واجهات الويب.',
        'تطوير وتخصيص لوحات المعلومات والتقارير.', 'متابعة المشكلات والمقترحات التقنية.', 'الخطوط العربية والهوية البصرية والتبديل بين اللغات؛ امتدادات مشتركة قابلة لإعادة الاستخدام.',
        'الممارسات الهندسية المساندة: إدارة الإصدارات البرمجية وتصحيح الأخطاء وبيئات الاختبار والإنتاج والتنسيق التقني وإدارة النشر.'],
      impact: 'يدعم قابلية صيانة التطبيقات المؤسسية واتساقها وإعادة استخدام القدرات المشتركة للمنصة.',
      skills: ['معمارية أنظمة ERP', 'التطوير المعياري', 'الهندسة المتكاملة (Full-Stack)', 'التعريب', 'لوحات المعلومات', 'التسليم البرمجي'] }
  }
];
projects.forEach(p => { p.tags = p.featured ? [p.domain, 'featured'] : [p.domain]; });

/* Technical expertise. kind: 'practice' = professional experience, 'study' = current academic focus. */
export const skills = [
  { id: 'programming', kind: 'practice', en: { t: 'Programming & Databases', i: ['Python', 'JavaScript', 'SQL', 'PostgreSQL', 'XML', 'HTML', 'CSS'] },
    ar: { t: 'البرمجة وقواعد البيانات', i: ['Python', 'JavaScript', 'SQL', 'PostgreSQL', 'XML', 'HTML', 'CSS'] } },
  { id: 'enterprise', kind: 'practice', en: { t: 'Enterprise & Backend Engineering', i: ['Odoo ERP v15–19', 'Odoo ORM', 'ERP Architecture', 'Modular Development', 'Business Logic', 'Business Rule Automation'] },
    ar: { t: 'هندسة الأنظمة المؤسسية والخلفية', i: ['Odoo ERP الإصدارات ١٥–١٩', 'Odoo ORM', 'معمارية أنظمة ERP', 'التطوير المعياري', 'منطق الأعمال', 'أتمتة قواعد الأعمال'] } },
  { id: 'frontend', kind: 'practice', en: { t: 'Frontend & Portal Development', i: ['OWL', 'QWeb', 'Web Portals', 'Interactive Timetable Interfaces', 'Dashboard Development', 'Arabic Localization'] },
    ar: { t: 'تطوير الواجهات والبوابات', i: ['OWL', 'QWeb', 'البوابات الإلكترونية', 'واجهات الجداول التفاعلية', 'تطوير لوحات المعلومات', 'التعريب'] } },
  { id: 'data', kind: 'practice', en: { t: 'Data Modeling & Analytics', i: ['Relational Data Modeling', 'Data Synchronization', 'Data Validation', 'Analytical Reporting', 'Operational Dashboards'] },
    ar: { t: 'نمذجة البيانات والتحليلات', i: ['نمذجة البيانات العلائقية', 'مزامنة البيانات', 'التحقق من البيانات', 'التقارير التحليلية', 'لوحات المعلومات التشغيلية'] } },
  { id: 'integration', kind: 'practice', en: { t: 'Systems Integration', i: ['API Integration', 'REST APIs', 'Webhooks', 'Hardware Integration', 'Messaging Integrations', 'Scheduled Jobs'] },
    ar: { t: 'تكامل الأنظمة', i: ['تكامل واجهات API', 'REST APIs', 'Webhooks', 'التكامل مع الأجهزة', 'تكاملات المراسلة', 'المهام المجدولة'] } },
  { id: 'access', kind: 'practice', en: { t: 'Application Access & Security', i: ['Role-Based Access Control', 'Odoo Record Rules', 'Multi-company Access', 'Portal Authentication', 'OTP Verification'] },
    ar: { t: 'صلاحيات التطبيقات', i: ['التحكم في الصلاحيات حسب الأدوار', 'قواعد السجلات في Odoo', 'الصلاحيات متعددة الشركات', 'المصادقة في البوابات', 'التحقق برمز OTP'] } },
  { id: 'delivery', kind: 'practice', en: { t: 'Software Delivery', i: ['Git', 'GitHub', 'Odoo.sh', 'Staging & Production', 'Debugging', 'Release Management'] },
    ar: { t: 'إدارة التنفيذ البرمجي', i: ['Git', 'GitHub', 'Odoo.sh', 'بيئات الاختبار والإنتاج', 'تصحيح الأخطاء', 'إدارة الإصدارات'] } },
  { id: 'leadership', kind: 'practice', en: { t: 'Technical Leadership', i: ['Development Team Leadership', 'Technical Project Management', 'Requirements Analysis', 'Solution Design', 'Cross-functional Delivery'] },
    ar: { t: 'القيادة التقنية', i: ['قيادة فرق التطوير', 'إدارة المشاريع التقنية', 'تحليل المتطلبات', 'تصميم الحلول', 'التسليم بين الفرق المختلفة'] } },
  { id: 'academic', kind: 'study', en: { t: 'Current Academic Focus', i: ['Data Science', 'Machine Learning', 'Artificial Intelligence', 'Data Analytics'] },
    ar: { t: 'التركيز الأكاديمي الحالي', i: ['علوم البيانات', 'تعلم الآلة', 'الذكاء الاصطناعي', 'تحليل البيانات'] } }
];

/* Printable resume (resume.html): concise, same facts as the site. */
export const resumeData = {
  en: {
    projects: [
      ['school-management', 'Designed and deployed connected student, guardian, teacher and administration workflows covering academic records, admission, attendance, portals, reporting and education finance.'],
      ['workforce-payroll', 'Developed integrated attendance, schedules, work entries, overtime, payroll adjustment and approval workflows.'],
      ['financial-custody', 'Developed customized expense, purchasing, cash/asset custody, settlement and financial approval processes.'],
      ['legal-operations', 'Developed digitized case, consultation, client portal, document management and legal service workflows.'],
      ['legal-document-automation', 'Developed configurable document and contract generation workflows using reusable clauses, variables, selections and templates.'],
      ['compliance-governance', 'Developed structured corporate obligation, meeting, decision and voting workflows.']
    ],
    skills: [
      ['Programming & Data', 'Python, JavaScript, SQL, PostgreSQL, XML, HTML, CSS, relational data modeling.'],
      ['Enterprise Engineering', 'Odoo ERP (v15–19), Odoo ORM, ERP architecture, modular development, workflow automation, document management.'],
      ['Frontend & Integration', 'OWL, QWeb, web portals, REST APIs, webhooks, hardware integration, data synchronization.'],
      ['Delivery & Leadership', 'Git, GitHub, Odoo.sh, staging/production workflows, debugging, requirements analysis, technical project management, team leadership.'],
      ['Analytics & Access', 'Dashboard development, analytical reporting, role-based access control, portal authentication.']
    ]
  },
  ar: {
    projects: [
      ['school-management', 'تصميم وإطلاق إجراءات مترابطة للطلاب وأولياء الأمور والمعلمين والإدارة تشمل السجلات الأكاديمية والقبول والحضور والبوابات والتقارير والعمليات المالية التعليمية.'],
      ['workforce-payroll', 'تطوير إجراءات متكاملة للحضور والجداول وسجلات العمل والعمل الإضافي وتعديلات الرواتب والموافقات.'],
      ['financial-custody', 'تطوير إجراءات مخصصة للمصروفات والشراء والعهد المالية والعينية والتسويات والاعتمادات المالية.'],
      ['legal-operations', 'تطوير إجراءات رقمية للقضايا والاستشارات وبوابات العملاء والمستندات والخدمات القانونية.'],
      ['legal-document-automation', 'تطوير إجراءات لتوليد العقود والمستندات باستخدام بنود ومتغيرات وخيارات وقوالب قابلة لإعادة الاستخدام.'],
      ['compliance-governance', 'تطوير إجراءات منظمة للالتزامات المؤسسية والاجتماعات والقرارات والتصويت.']
    ],
    skills: [
      ['البرمجة والبيانات', 'Python وJavaScript وSQL وPostgreSQL وXML وHTML وCSS، ونمذجة البيانات العلائقية.'],
      ['الهندسة المؤسسية', 'Odoo ERP (الإصدارات ١٥–١٩) وOdoo ORM، ومعمارية أنظمة ERP، والتطوير المعياري، وأتمتة الإجراءات، وإدارة المستندات.'],
      ['الواجهات والتكامل', 'OWL وQWeb، والبوابات الإلكترونية، وREST APIs، وWebhooks، والتكامل مع الأجهزة، ومزامنة البيانات.'],
      ['التنفيذ والقيادة', 'Git وGitHub وOdoo.sh، وبيئات الاختبار والإنتاج، وتصحيح الأخطاء، وتحليل المتطلبات، وإدارة المشاريع التقنية، وقيادة الفرق.'],
      ['التحليلات والصلاحيات', 'تطوير لوحات المعلومات، والتقارير التحليلية، والتحكم في الصلاحيات حسب الأدوار، والمصادقة في البوابات.']
    ]
  }
};

export const education = {
  en: { school: 'Nanyang Technological University (NTU)', degree: 'Master of Science in Data Science', loc: 'Singapore', period: '2026 — Present', status: 'In progress',
    dirTitle: 'Academic direction', dir: 'Expanding expertise in data science, artificial intelligence, machine learning, and data analytics.' },
  ar: { school: 'جامعة نانيانغ التقنية (NTU)', degree: 'ماجستير العلوم في علوم البيانات', loc: 'سنغافورة', period: '٢٠٢٦ — حتى الآن', status: 'قيد الدراسة',
    dirTitle: 'التوجه الأكاديمي', dir: 'توسيع الخبرة في علوم البيانات والذكاء الاصطناعي وتعلم الآلة وتحليل البيانات.' }
};

/* Leadership: three connected stages from leadership to engineering to delivery. */
export const leadership = {
  en: { title: 'Connecting Business Requirements with Engineering Delivery',
    text: 'My technical leadership combines business requirements analysis, solution design, modular software architecture, development coordination, integration, and delivery. I focus on translating operational requirements into maintainable workflows and aligning implementation across teams and business domains.',
    coreTitle: 'Core responsibilities',
    stages: [
      { t: 'Lead', i: ['Development Team Leadership', 'Requirements Analysis', 'Technical Planning'] },
      { t: 'Engineer', i: ['Solution Architecture', 'Data Models', 'Interfaces', 'Integrations'] },
      { t: 'Deliver', i: ['Workflow Automation', 'Reporting', 'Debugging', 'Release Coordination'] }
    ] },
  ar: { title: 'ربط متطلبات الأعمال بالتنفيذ الهندسي',
    text: 'تجمع قيادتي التقنية بين تحليل متطلبات الأعمال وتصميم الحلول ومعمارية البرمجيات المعيارية وتنسيق التطوير والتكامل والتسليم. أركز على تحويل الاحتياجات التشغيلية إلى إجراءات قابلة للصيانة ومواءمة التنفيذ بين الفرق ومجالات الأعمال.',
    coreTitle: 'المسؤوليات الأساسية',
    stages: [
      { t: 'قيادة', i: ['قيادة فرق التطوير', 'تحليل المتطلبات', 'التخطيط التقني'] },
      { t: 'هندسة', i: ['معمارية الحلول', 'نماذج البيانات', 'الواجهات', 'التكاملات'] },
      { t: 'تنفيذ وتسليم', i: ['أتمتة الإجراءات', 'التقارير', 'تصحيح الأخطاء', 'تنسيق الإصدارات'] }
    ] }
};

export const contact = {
  en: { title: "Let's Connect", text: 'Open to professional connections, technical collaboration, and meaningful conversations in software engineering, enterprise systems, and data science.', loc: 'Saudi Arabia' },
  ar: { title: 'لنتواصل', text: 'أرحّب بالتواصل المهني والتعاون التقني والحوارات الهادفة في هندسة البرمجيات والأنظمة المؤسسية وعلوم البيانات.', loc: 'المملكة العربية السعودية' }
};
