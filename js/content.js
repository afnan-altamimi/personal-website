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
  version: 'V3.0 — Professional Portfolio'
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
    all: 'All', organization: 'Organization', category: 'Category', overview: 'Overview', contributions: 'Key contributions',
    domains: 'Business domains', impact: 'Impact', related: 'Related projects', viewProject: 'View project',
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
    all: 'الكل', organization: 'الجهة', category: 'المجال', overview: 'نظرة عامة', contributions: 'أبرز المساهمات',
    domains: 'مجالات الأعمال', impact: 'الأثر', related: 'مشاريع مرتبطة', viewProject: 'عرض المشروع',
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
    sub: 'MSc Data Science Candidate — NTU Singapore',
    statement: 'Designing, architecting, and delivering enterprise software solutions that connect business processes, technology, and data.',
    highlights: [['5+', 'Years of professional experience'], ['30+', 'Custom enterprise modules'], ['4', 'Business domains'], ['MSc', 'Data Science — NTU']],
    aboutTitle: 'About me',
    about: [
      'I am a Lead Enterprise Software Developer with over five years of professional experience designing, architecting, and delivering enterprise software solutions across multiple industries.',
      'My expertise spans enterprise software development, systems architecture, business process automation, system integration, and technical leadership.',
      'Throughout my career, I have led the development of enterprise applications across human resources, payroll, education, and legal services, connecting complex business requirements with scalable technical solutions.',
      'I am currently pursuing a Master of Science in Data Science at Nanyang Technological University (NTU), Singapore, expanding my expertise in artificial intelligence, machine learning, and data analytics.'
    ]
  },
  ar: {
    name: 'أفنان التميمي', alt: 'Afnan Altamimi',
    title: 'قائدة تطوير البرمجيات المؤسسية',
    sub: 'طالبة ماجستير علوم البيانات — جامعة نانيانغ التقنية (NTU)، سنغافورة',
    statement: 'أصمّم الحلول البرمجية المؤسسية وأهندسها وأنفّذها، لتربط عمليات الأعمال بالتقنية والبيانات.',
    highlights: [['+٥', 'سنوات من الخبرة المهنية'], ['+٣٠', 'وحدة مؤسسية مخصصة'], ['٤', 'مجالات أعمال'], ['ماجستير', 'علوم البيانات — NTU']],
    aboutTitle: 'نبذة عني',
    about: [
      'مطوّرة برمجيات مؤسسية وقائدة تقنية، أمتلك أكثر من خمس سنوات من الخبرة المهنية في تصميم وهندسة وتنفيذ الحلول البرمجية المؤسسية عبر قطاعات متعددة.',
      'تتركز خبرتي في تطوير البرمجيات المؤسسية، ومعمارية الأنظمة، وأتمتة العمليات، وتكامل الأنظمة، والقيادة التقنية.',
      'خلال مسيرتي المهنية، قدت تطوير تطبيقات وأنظمة مؤسسية في قطاعات الموارد البشرية والرواتب والتعليم والخدمات القانونية، من خلال تحويل متطلبات الأعمال المعقدة إلى حلول تقنية قابلة للتوسع.',
      'أدرس حاليًا ماجستير علوم البيانات في جامعة نانيانغ التقنية (NTU) في سنغافورة، لتوسيع خبرتي في الذكاء الاصطناعي وتعلم الآلة وتحليل البيانات.'
    ]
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

/* Experience. `projects` links each role to its project ids. `from`/`to` are years for the timeline (null = present). */
export const experience = [
  {
    id: 'maten', org: 'maten', from: 2023.1, to: null, projects: ['erp', 'performance', 'attendance', 'school'],
    en: {
      role: 'Lead Software Developer | Technical Project Manager', period: 'February 2023 — Present', loc: 'Saudi Arabia',
      points: [
        'Led a development team in architecting and delivering tailored enterprise ERP solutions across human resources, payroll, education, and legal sectors.',
        'Developed and maintained more than 30 custom Odoo modules, supporting scalability and cross-department business processes.',
        'Engineered performance-based employee evaluation and reward systems integrated with HR and payroll workflows.',
        'Developed advanced attendance and timesheet tracking systems integrated with payroll structures and compliance requirements.',
        'Designed and deployed a comprehensive school management platform connecting students, parents, teachers, and administrators through unified, data-driven dashboards.'
      ]
    },
    ar: {
      role: 'قائدة تطوير البرمجيات | مديرة المشاريع التقنية', period: 'فبراير ٢٠٢٣ — حتى الآن', loc: 'المملكة العربية السعودية',
      points: [
        'قيادة فريق تطوير في هندسة وتنفيذ حلول ERP مؤسسية مخصصة لقطاعات الموارد البشرية والرواتب والتعليم والقانون.',
        'تطوير وصيانة أكثر من ٣٠ وحدة Odoo مخصصة تدعم قابلية التوسع وعمليات الأعمال المشتركة بين الإدارات.',
        'هندسة أنظمة لتقييم أداء الموظفين ومكافأتهم بناءً على الأداء، ومتكاملة مع إجراءات الموارد البشرية والرواتب.',
        'تطوير أنظمة متقدمة لتتبع الحضور وسجلات ساعات العمل، متكاملة مع هياكل الرواتب ومتطلبات الامتثال.',
        'تصميم وإطلاق منصة متكاملة لإدارة المدارس تربط الطلاب وأولياء الأمور والمعلمين والإداريين عبر لوحات معلومات موحّدة قائمة على البيانات.'
      ]
    }
  },
  {
    id: 'citylaw', org: 'citylaw', from: 2021.0, to: 2023.1, projects: ['legal', 'compliance', 'telegram', 'reporting'],
    en: {
      role: 'Software Developer', period: 'January 2021 — February 2023', loc: 'Saudi Arabia',
      points: [
        'Designed and developed an Odoo-based legal platform covering litigation, legal consultations, and regulatory documentation.',
        'Digitized legal case and document management processes, enabling clients to securely access their cases and consultations.',
        'Developed corporate compliance and document-tracking modules supporting internal governance and process traceability.',
        'Integrated Odoo with the Telegram API to deliver real-time task updates and client notifications.',
        'Automated internal workflows and developed analytical reports supporting legal and administrative decision-making.'
      ]
    },
    ar: {
      role: 'مطوّرة برمجيات', period: 'يناير ٢٠٢١ — فبراير ٢٠٢٣', loc: 'المملكة العربية السعودية',
      points: [
        'تصميم وتطوير منصة قانونية مبنية على Odoo تغطي التقاضي والاستشارات القانونية والتوثيق النظامي.',
        'رقمنة إجراءات إدارة القضايا والمستندات القانونية، بما يتيح للعملاء الوصول الآمن إلى قضاياهم واستشاراتهم.',
        'تطوير وحدات للامتثال المؤسسي وتتبع المستندات تدعم الحوكمة الداخلية وإمكانية تتبع الإجراءات.',
        'ربط Odoo بواجهة Telegram API لإرسال تحديثات المهام وإشعارات العملاء لحظيًا.',
        'أتمتة سير العمل الداخلي وتطوير تقارير تحليلية تدعم اتخاذ القرارات القانونية والإدارية.'
      ]
    }
  }
];

/* Project filters (by domain). Each project lists the filters it belongs to in `tags`. */
export const filters = [
  { id: 'erp', en: 'Enterprise ERP', ar: 'أنظمة ERP المؤسسية' },
  { id: 'hr', en: 'HR & Payroll', ar: 'الموارد البشرية والرواتب' },
  { id: 'education', en: 'Education', ar: 'التعليم' },
  { id: 'legal', en: 'Legal', ar: 'القانون' },
  { id: 'integration', en: 'Integration', ar: 'التكامل' },
  { id: 'automation', en: 'Automation & Analytics', ar: 'الأتمتة والتحليلات' }
];

export const projects = [
  {
    id: 'erp', n: '01', org: 'maten', tags: ['erp', 'integration', 'automation'],
    en: { title: 'Enterprise ERP Solutions', cat: 'Enterprise Software Engineering',
      overview: 'Architecture, development, and maintenance of customized enterprise ERP solutions across multiple business domains.',
      contrib: ['Development and maintenance of 30+ custom Odoo modules.', 'Cross-department system integration.', 'Business workflow automation.', 'Scalable enterprise application design.'],
      domains: ['Human Resources', 'Payroll', 'Education', 'Legal Services'],
      impact: 'Supporting integrated business operations, scalability, and alignment across departments.' },
    ar: { title: 'حلول ERP المؤسسية', cat: 'هندسة البرمجيات المؤسسية',
      overview: 'هندسة وتطوير وصيانة حلول ERP مؤسسية مخصصة عبر مجالات أعمال متعددة.',
      contrib: ['تطوير وصيانة أكثر من ٣٠ وحدة Odoo مخصصة.', 'تكامل الأنظمة بين الإدارات.', 'أتمتة سير عمل الأعمال.', 'تصميم تطبيقات مؤسسية قابلة للتوسع.'],
      domains: ['الموارد البشرية', 'الرواتب', 'التعليم', 'الخدمات القانونية'],
      impact: 'دعم العمليات المؤسسية المتكاملة وقابلية التوسع والتنسيق بين الإدارات.' }
  },
  {
    id: 'performance', n: '02', org: 'maten', tags: ['hr', 'automation'],
    en: { title: 'Employee Performance & Reward Systems', cat: 'HR Technology',
      overview: 'Development of performance-based employee evaluation and reward systems integrated with enterprise HR and payroll workflows.',
      contrib: ['Employee performance evaluation.', 'Performance-based reward mechanisms.', 'HR and payroll integration.', 'Automation of employee evaluation workflows.'],
      impact: 'Improved transparency and efficiency in employee performance management.' },
    ar: { title: 'أنظمة تقييم أداء الموظفين ومكافآتهم', cat: 'تقنيات الموارد البشرية',
      overview: 'تطوير أنظمة لتقييم أداء الموظفين ومكافأتهم بناءً على الأداء، متكاملة مع إجراءات الموارد البشرية والرواتب المؤسسية.',
      contrib: ['تقييم أداء الموظفين.', 'آليات مكافآت مرتبطة بالأداء.', 'التكامل مع الموارد البشرية والرواتب.', 'أتمتة إجراءات تقييم الموظفين.'],
      impact: 'تعزيز الشفافية والكفاءة في إدارة أداء الموظفين.' }
  },
  {
    id: 'attendance', n: '03', org: 'maten', tags: ['hr', 'automation'],
    en: { title: 'Attendance & Timesheet Management', cat: 'Enterprise Automation',
      overview: 'Development and customization of advanced attendance and timesheet tracking systems connected to enterprise payroll structures.',
      contrib: ['Attendance tracking.', 'Timesheet management.', 'Payroll integration.', 'Alignment with compliance requirements.'],
      impact: 'Connected workforce time management with payroll and compliance processes.' },
    ar: { title: 'إدارة الحضور وسجلات ساعات العمل', cat: 'الأتمتة المؤسسية',
      overview: 'تطوير وتخصيص أنظمة متقدمة لتتبع الحضور وسجلات ساعات العمل، مرتبطة بهياكل الرواتب المؤسسية.',
      contrib: ['تتبع الحضور.', 'إدارة سجلات ساعات العمل.', 'التكامل مع الرواتب.', 'التوافق مع متطلبات الامتثال.'],
      impact: 'ربط إدارة أوقات العمل بإجراءات الرواتب والامتثال.' }
  },
  {
    id: 'school', n: '04', org: 'maten', tags: ['education', 'erp'],
    en: { title: 'Integrated School Management Platform', cat: 'Education Technology',
      overview: 'Design and deployment of a comprehensive school management platform connecting key educational stakeholders through unified digital workflows.',
      contrib: ['Integrated student management.', 'Parent, teacher, and administrator connectivity.', 'Unified operational workflows.', 'Data-driven dashboards.'],
      impact: 'A connected educational management environment supporting students, parents, teachers, and administrators.' },
    ar: { title: 'منصة متكاملة لإدارة المدارس', cat: 'تقنيات التعليم',
      overview: 'تصميم وإطلاق منصة شاملة لإدارة المدارس تربط الأطراف التعليمية الرئيسية عبر إجراءات رقمية موحّدة.',
      contrib: ['إدارة متكاملة لشؤون الطلاب.', 'ربط أولياء الأمور والمعلمين والإداريين.', 'إجراءات تشغيلية موحّدة.', 'لوحات معلومات قائمة على البيانات.'],
      impact: 'بيئة مترابطة لإدارة التعليم تخدم الطلاب وأولياء الأمور والمعلمين والإداريين.' }
  },
  {
    id: 'legal', n: '05', org: 'citylaw', tags: ['legal'],
    en: { title: 'Legal Case & Document Management Platform', cat: 'Legal Technology',
      overview: 'Development of a comprehensive digital legal platform supporting litigation, legal consultations, and regulatory documentation.',
      contrib: ['Legal case management.', 'Document management.', 'Legal consultation workflows.', 'Secure client access.', 'Digitization of legal processes.'],
      impact: 'Enabled clients to securely access their legal cases and consultations digitally.' },
    ar: { title: 'منصة إدارة القضايا والمستندات القانونية', cat: 'التقنيات القانونية',
      overview: 'تطوير منصة قانونية رقمية شاملة تدعم التقاضي والاستشارات القانونية والتوثيق النظامي.',
      contrib: ['إدارة القضايا القانونية.', 'إدارة المستندات.', 'إجراءات الاستشارات القانونية.', 'وصول آمن للعملاء.', 'رقمنة الإجراءات القانونية.'],
      impact: 'تمكين العملاء من الوصول الرقمي الآمن إلى قضاياهم واستشاراتهم القانونية.' }
  },
  {
    id: 'compliance', n: '06', org: 'citylaw', tags: ['legal'],
    en: { title: 'Corporate Compliance & Document Tracking', cat: 'Enterprise Governance',
      overview: 'Development of corporate compliance and document-tracking modules supporting internal governance and legal operations.',
      contrib: ['Corporate compliance workflows.', 'Document tracking.', 'Process traceability.', 'Internal governance support.'],
      impact: 'Streamlined internal governance and improved traceability of legal processes.' },
    ar: { title: 'الامتثال المؤسسي وتتبع المستندات', cat: 'الحوكمة المؤسسية',
      overview: 'تطوير وحدات للامتثال المؤسسي وتتبع المستندات تدعم الحوكمة الداخلية والعمليات القانونية.',
      contrib: ['إجراءات الامتثال المؤسسي.', 'تتبع المستندات.', 'إمكانية تتبع الإجراءات.', 'دعم الحوكمة الداخلية.'],
      impact: 'تبسيط الحوكمة الداخلية وتحسين إمكانية تتبع الإجراءات القانونية.' }
  },
  {
    id: 'telegram', n: '07', org: 'citylaw', tags: ['integration'],
    en: { title: 'Telegram API Integration', cat: 'Systems Integration',
      overview: 'Integration of enterprise systems with the Telegram API to support real-time communication and notifications.',
      contrib: ['Telegram API integration.', 'Automated task updates.', 'Client notifications.', 'Real-time communication workflows.'],
      impact: 'Improved communication speed and transparency.' },
    ar: { title: 'التكامل مع Telegram API', cat: 'تكامل الأنظمة',
      overview: 'ربط الأنظمة المؤسسية بواجهة Telegram API لدعم التواصل والإشعارات اللحظية.',
      contrib: ['التكامل مع Telegram API.', 'تحديثات آلية للمهام.', 'إشعارات العملاء.', 'إجراءات تواصل لحظية.'],
      impact: 'تحسين سرعة التواصل وشفافيته.' }
  },
  {
    id: 'reporting', n: '08', org: 'citylaw', tags: ['automation'],
    en: { title: 'Workflow Automation & Analytical Reporting', cat: 'Business Automation & Analytics',
      overview: 'Automation of internal business processes and development of dynamic analytical reports for legal and administrative teams.',
      contrib: ['Internal workflow automation.', 'Analytical reporting.', 'Operational data presentation.', 'Decision support.'],
      impact: 'Enhanced operational visibility and supported informed decision-making.' },
    ar: { title: 'أتمتة سير العمل والتقارير التحليلية', cat: 'أتمتة الأعمال والتحليلات',
      overview: 'أتمتة عمليات الأعمال الداخلية وتطوير تقارير تحليلية ديناميكية للفرق القانونية والإدارية.',
      contrib: ['أتمتة سير العمل الداخلي.', 'التقارير التحليلية.', 'عرض البيانات التشغيلية.', 'دعم اتخاذ القرار.'],
      impact: 'تعزيز وضوح العمليات التشغيلية ودعم اتخاذ قرارات مبنية على المعلومات.' }
  }
];

/* Technical expertise. kind: 'practice' = professional experience, 'study' = current academic focus. */
export const skills = [
  { id: 'programming', kind: 'practice', en: { t: 'Programming', i: ['Python', 'JavaScript', 'SQL', 'XML'] }, ar: { t: 'البرمجة', i: ['Python', 'JavaScript', 'SQL', 'XML'] } },
  { id: 'databases', kind: 'practice', en: { t: 'Databases', i: ['PostgreSQL'] }, ar: { t: 'قواعد البيانات', i: ['PostgreSQL'] } },
  { id: 'enterprise', kind: 'practice', en: { t: 'Enterprise Systems', i: ['Odoo ERP — Versions 15–19', 'ERP Architecture', 'Enterprise Software Development', 'Document Management'] },
    ar: { t: 'الأنظمة المؤسسية', i: ['Odoo ERP — الإصدارات ١٥–١٩', 'معمارية أنظمة ERP', 'تطوير البرمجيات المؤسسية', 'إدارة المستندات'] } },
  { id: 'architecture', kind: 'practice', en: { t: 'Architecture & Integration', i: ['Systems Architecture', 'API Integration', 'System Integration', 'Workflow Automation'] },
    ar: { t: 'المعمارية والتكامل', i: ['معمارية الأنظمة', 'تكامل واجهات API', 'تكامل الأنظمة', 'أتمتة سير العمل'] } },
  { id: 'analytics', kind: 'practice', en: { t: 'Analytics', i: ['Dashboard Development', 'Analytical Reporting'] }, ar: { t: 'التحليلات', i: ['تطوير لوحات المعلومات', 'التقارير التحليلية'] } },
  { id: 'professional', kind: 'practice', en: { t: 'Professional Skills', i: ['Technical Leadership', 'Technical Project Management', 'Requirements Analysis'] },
    ar: { t: 'المهارات المهنية', i: ['القيادة التقنية', 'إدارة المشاريع التقنية', 'تحليل المتطلبات'] } },
  { id: 'academic', kind: 'study', en: { t: 'Current Academic Focus', i: ['Data Science', 'Artificial Intelligence', 'Machine Learning', 'Data Analytics'] },
    ar: { t: 'التركيز الأكاديمي الحالي', i: ['علوم البيانات', 'الذكاء الاصطناعي', 'تعلم الآلة', 'تحليل البيانات'] } }
];

export const education = {
  en: { school: 'Nanyang Technological University (NTU)', degree: 'Master of Science in Data Science', loc: 'Singapore', period: '2026 — Present', status: 'In progress',
    dirTitle: 'Academic direction', dir: 'Expanding expertise in data science, artificial intelligence, machine learning, and data analytics.' },
  ar: { school: 'جامعة نانيانغ التقنية (NTU)', degree: 'ماجستير العلوم في علوم البيانات', loc: 'سنغافورة', period: '٢٠٢٦ — حتى الآن', status: 'قيد الدراسة',
    dirTitle: 'التوجه الأكاديمي', dir: 'توسيع الخبرة في علوم البيانات والذكاء الاصطناعي وتعلم الآلة وتحليل البيانات.' }
};

/* Leadership. The three stages arrange the listed responsibilities from leadership to engineering to delivery. */
export const leadership = {
  en: { title: 'Connecting Business Requirements with Engineering Delivery',
    text: 'My leadership experience focuses on translating complex business requirements into structured technical solutions and leading development initiatives across multiple business domains.',
    coreTitle: 'Core responsibilities',
    stages: [
      { t: 'Lead', i: ['Development Team Leadership', 'Technical Project Management', 'Requirements Analysis'] },
      { t: 'Engineer', i: ['Enterprise Solution Architecture', 'Cross-Department System Integration'] },
      { t: 'Deliver', i: ['Business Workflow Automation', 'Dashboard Development'] }
    ] },
  ar: { title: 'ربط متطلبات الأعمال بالتنفيذ الهندسي',
    text: 'تتركز خبرتي القيادية في تحويل متطلبات الأعمال المعقدة إلى حلول تقنية منظمة، وقيادة مبادرات التطوير عبر مجالات أعمال متعددة.',
    coreTitle: 'المسؤوليات الأساسية',
    stages: [
      { t: 'القيادة', i: ['قيادة فرق التطوير', 'إدارة المشاريع التقنية', 'تحليل المتطلبات'] },
      { t: 'الهندسة', i: ['معمارية الحلول المؤسسية', 'تكامل الأنظمة بين الإدارات'] },
      { t: 'التنفيذ', i: ['أتمتة سير عمل الأعمال', 'تطوير لوحات المعلومات'] }
    ] }
};

export const contact = {
  en: { title: "Let's Connect", text: 'Open to professional connections, technical collaboration, and meaningful conversations in software engineering, enterprise systems, and data science.', loc: 'Saudi Arabia' },
  ar: { title: 'لنتواصل', text: 'أرحّب بالتواصل المهني والتعاون التقني والحوارات الهادفة في هندسة البرمجيات والأنظمة المؤسسية وعلوم البيانات.', loc: 'المملكة العربية السعودية' }
};
