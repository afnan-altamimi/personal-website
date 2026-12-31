/* Structural data for the case studies: diagrams, colours, scope lists, technology. Text lives in content.mjs. */
export const caseData = [
 {
  "slug": "workforce-payroll",
  "hue": "#A88BFF",
  "motif": "grid",
  "domain": "hr",
  "org": "Maten Investment Company",
  "years": "2023 —",
  "aliases": [
   "workforce-payroll",
   "attendance",
   "biometric-integration"
  ],
  "stack": [
   "Python",
   "Odoo ORM",
   "Odoo HR & Payroll",
   "PostgreSQL",
   "REST API",
   "XML / QWeb"
  ],
  "diagram": [
   [
    {
     "en": "Biometric devices",
     "ar": "أجهزة البصمة"
    },
    {
     "en": "Employee requests",
     "ar": "طلبات الموظفين"
    }
   ],
   [
    {
     "en": "Attendance and exceptions",
     "ar": "الحضور والاستثناءات"
    }
   ],
   [
    {
     "en": "Work entries by schedule",
     "ar": "سجلات العمل حسب الجدول"
    }
   ],
   [
    {
     "en": "Payroll adjustments",
     "ar": "تعديلات الرواتب"
    },
    {
     "en": "Approvals",
     "ar": "الاعتمادات"
    }
   ],
   [
    {
     "en": "Payslips and reports",
     "ar": "مسيرات الرواتب والتقارير"
    }
   ]
  ],
  "layers": [
   {
    "en": "Sources",
    "ar": "المصادر"
   },
   {
    "en": "Validation",
    "ar": "التحقق"
   },
   {
    "en": "Schedule engine",
    "ar": "محرك الجداول"
   },
   {
    "en": "Rules and approvals",
    "ar": "القواعد والاعتمادات"
   },
   {
    "en": "Outputs",
    "ar": "المخرجات"
   }
  ],
  "tagsAr": ["واجهة BioStar 2", "مزامنة مجدولة", "قيود الموقع وعنوان IP", "مسار الاعتماد"],
  "tags": [
   "BioStar 2 API",
   "Scheduled sync",
   "Location and IP rules",
   "Approval workflow"
  ],
  "pattern": "grid",
  "short": {
   "en": "Workforce & payroll",
   "ar": "القوى العاملة والرواتب"
  },
  "scope": {
   "en": [
    "Attendance, lateness, absence, corrections, exemptions and leave",
    "Normal, flexible and multi-period schedules; shifts, breaks, overtime and work trips",
    "Location and IP-based attendance restrictions",
    "Contracts, probation, debts, violations and penalties",
    "Payroll deductions, payslip approval and clearance",
    "Biometric device integration with BioStar 2",
    "Payroll reports and spreadsheet exports"
   ],
   "ar": [
    "الحضور والتأخر والغياب والتصحيح والإعفاءات والإجازات",
    "الجداول العادية والمرنة ومتعددة الفترات، والمناوبات والاستراحات والعمل الإضافي والمهمات",
    "قيود الحضور حسب الموقع وعنوان IP",
    "العقود وفترة التجربة والمديونيات والمخالفات والجزاءات",
    "خصومات الرواتب واعتماد المسيرات والمخالصات",
    "التكامل مع أجهزة البصمة عبر BioStar 2",
    "تقارير الرواتب والتصدير إلى الجداول"
   ]
  }
 },
 {
  "slug": "school-platform",
  "hue": "#5CC8E8",
  "motif": "timetable",
  "domain": "education",
  "org": "Maten Investment Company",
  "years": "2023 —",
  "aliases": [
   "school-management",
   "school",
   "academic-scheduling",
   "enrichment-enrollment"
  ],
  "stack": [
   "Python",
   "Odoo ORM",
   "PostgreSQL",
   "OWL",
   "QWeb",
   "JavaScript",
   "Web portals"
  ],
  "diagram": [
   [
    {
     "en": "Admission and enrollment",
     "ar": "القبول والتسجيل"
    }
   ],
   [
    {
     "en": "Academic core",
     "ar": "النواة الأكاديمية"
    },
    {
     "en": "Attendance and behavior",
     "ar": "الحضور والسلوك"
    },
    {
     "en": "Fees and contracts",
     "ar": "الرسوم والعقود"
    }
   ],
   [
    {
     "en": "Role-based portals",
     "ar": "بوابات حسب الدور"
    },
    {
     "en": "Dashboards and reports",
     "ar": "لوحات المعلومات والتقارير"
    }
   ]
  ],
  "layers": [
   {
    "en": "Intake",
    "ar": "الاستقبال"
   },
   {
    "en": "Core records",
    "ar": "السجلات الأساسية"
   },
   {
    "en": "Services",
    "ar": "الخدمات"
   }
  ],
  "tagsAr": ["التسجيل بالهوية الوطنية", "الدخول برمز التحقق", "جدول حصص تفاعلي", "تقارير QWeb"],
  "tags": [
   "National ID sign-up",
   "OTP sign-in",
   "OWL timetable grid",
   "QWeb reports"
  ],
  "pattern": "timetable",
  "short": {
   "en": "School platform",
   "ar": "منصة المدارس"
  },
  "scope": {
   "en": [
    "Schools, stages, tracks, sections, classes, academic years, terms and vacations",
    "Online admission, enrollment and registration",
    "Subjects, exams, grades, assignments, weekly plans and virtual classes",
    "Attendance, absence, behavior, permissions and student points",
    "Counseling cases and programs, student councils and parent visits",
    "Qiyas results and academic comparisons",
    "Tuition, contracts, discounts, invoicing and promissory notes",
    "Portals for students, guardians, teachers, counselors, observers and drivers",
    "Timetable planning and enrichment-program enrollment"
   ],
   "ar": [
    "المدارس والمراحل والمسارات والأقسام والفصول والسنوات والفصول الدراسية والإجازات",
    "القبول والتسجيل الإلكتروني",
    "المواد والاختبارات والدرجات والواجبات والخطط الأسبوعية والفصول الافتراضية",
    "الحضور والغياب والسلوك والاستئذان ونقاط الطلاب",
    "حالات وبرامج الإرشاد والمجالس الطلابية وزيارات أولياء الأمور",
    "نتائج قياس والمقارنات الأكاديمية",
    "الرسوم والعقود والخصومات والفواتير والسندات لأمر",
    "بوابات للطلاب وأولياء الأمور والمعلمين والمرشدين والمراقبين والسائقين",
    "تخطيط الجداول والتسجيل في البرامج الإثرائية"
   ]
  }
 },
 {
  "slug": "legal-operations",
  "hue": "#E9B872",
  "motif": "pipeline",
  "domain": "legal",
  "org": "The City Law Firm",
  "years": "2021 — 2023",
  "aliases": [
   "legal-operations",
   "legal",
   "messaging-automation",
   "telegram",
   "reporting"
  ],
  "stack": [
   "Python",
   "Odoo ORM",
   "PostgreSQL",
   "QWeb",
   "Web portals",
   "Telegram API"
  ],
  "diagram": [
   [
    {
     "en": "Client requests",
     "ar": "طلبات العملاء"
    }
   ],
   [
    {
     "en": "Cases and litigation",
     "ar": "القضايا والتقاضي"
    },
    {
     "en": "Consultations and services",
     "ar": "الاستشارات والخدمات"
    }
   ],
   [
    {
     "en": "Documents",
     "ar": "المستندات"
    },
    {
     "en": "Tasks and service stages",
     "ar": "المهام ومراحل الخدمة"
    }
   ],
   [
    {
     "en": "Client portal",
     "ar": "بوابة العملاء"
    },
    {
     "en": "Telegram updates",
     "ar": "تحديثات Telegram"
    },
    {
     "en": "Reports",
     "ar": "التقارير"
    }
   ]
  ],
  "layers": [
   {
    "en": "Intake",
    "ar": "الاستقبال"
   },
   {
    "en": "Matters",
    "ar": "الملفات"
   },
   {
    "en": "Work",
    "ar": "التنفيذ"
   },
   {
    "en": "Channels",
    "ar": "قنوات التواصل"
   }
  ],
  "tagsAr": ["Telegram API", "بوابة العملاء", "مراحل الخدمة", "تتبع المستندات"],
  "tags": [
   "Telegram API",
   "Client portal",
   "Service stages",
   "Document tracking"
  ],
  "pattern": "pipeline",
  "short": {
   "en": "Legal operations",
   "ar": "العمليات القانونية"
  },
  "scope": {
   "en": [
    "Case and litigation management with classifications and legal tasks",
    "Consultation and contract-service requests",
    "Client-facing legal service portal",
    "Helpdesk and service-delivery stages",
    "Attachment and document workflows",
    "Workload, weekly tasks, quality and SLA-related reporting",
    "Telegram API notifications"
   ],
   "ar": [
    "إدارة القضايا والتقاضي مع التصنيفات والمهام القانونية",
    "طلبات الاستشارات وخدمات العقود",
    "بوابة العملاء للخدمات القانونية",
    "التذاكر ومراحل تقديم الخدمة",
    "إجراءات المرفقات والمستندات",
    "تقارير أعباء العمل والمهام الأسبوعية والجودة ومستويات الخدمة",
    "إشعارات Telegram API"
   ]
  }
 },
 {
  "slug": "financial-custody",
  "hue": "#6ED6A6",
  "motif": "ledger",
  "domain": "finance",
  "org": null,
  "years": null,
  "aliases": [
   "financial-custody"
  ],
  "stack": [
   "Python",
   "Odoo ORM",
   "Odoo Accounting",
   "PostgreSQL",
   "QWeb reports"
  ],
  "diagram": [
   [
    {
     "en": "Expense and purchase requests",
     "ar": "طلبات المصروفات والشراء"
    },
    {
     "en": "Custody requests",
     "ar": "طلبات العهد"
    }
   ],
   [
    {
     "en": "Multi-level approvals",
     "ar": "اعتمادات متعددة المستويات"
    }
   ],
   [
    {
     "en": "Settlement and payment",
     "ar": "التسوية والصرف"
    }
   ],
   [
    {
     "en": "Accounting entries",
     "ar": "القيود المحاسبية"
    },
    {
     "en": "Budgets and reports",
     "ar": "الموازنات والتقارير"
    }
   ]
  ],
  "layers": [
   {
    "en": "Requests",
    "ar": "الطلبات"
   },
   {
    "en": "Control",
    "ar": "الرقابة"
   },
   {
    "en": "Settlement",
    "ar": "التسوية"
   },
   {
    "en": "Accounting",
    "ar": "المحاسبة"
   }
  ],
  "tagsAr": ["اعتمادات متعددة المستويات", "تتبع العهد", "قيود محاسبية", "تقارير الميزانية"],
  "tags": [
   "Multi-level approvals",
   "Custody tracking",
   "Accounting entries",
   "Budget reports"
  ],
  "pattern": "ledger",
  "short": {
   "en": "Finance & custody",
   "ar": "المالية والعهد"
  },
  "scope": {
   "en": [
    "Expense and purchase-request management",
    "Allowance, bonus and commission requests",
    "Administrative, HR and accounting approvals",
    "Temporary and permanent cash custody",
    "Asset custody and handover",
    "Settlement and payment workflow",
    "Accounting, tax, journal, asset and analytic-budget extensions",
    "Sales order, customer classification, fiscal year and report customizations"
   ],
   "ar": [
    "إدارة المصروفات وطلبات الشراء",
    "طلبات البدلات والمكافآت والعمولات",
    "الاعتمادات الإدارية والمالية والموارد البشرية",
    "العهد المالية المؤقتة والمستديمة",
    "العهد العينية وتسليم الأصول",
    "التسويات وإجراءات الصرف",
    "تخصيص المحاسبة والضرائب والقيود والأصول والموازنات التحليلية",
    "تخصيص أوامر البيع وتصنيفات العملاء والسنة المالية والتقارير"
   ]
  }
 },
 {
  "slug": "governance-compliance",
  "hue": "#EE8FBF",
  "motif": "vote",
  "domain": "legal",
  "org": "The City Law Firm",
  "years": "2021 — 2023",
  "aliases": [
   "compliance-governance",
   "compliance"
  ],
  "stack": [
   "Python",
   "Odoo ORM",
   "PostgreSQL",
   "QWeb reports"
  ],
  "diagram": [
   [
    {
     "en": "Organizations and activities",
     "ar": "المنشآت والأنشطة"
    }
   ],
   [
    {
     "en": "Compliance requirements",
     "ar": "متطلبات الامتثال"
    },
    {
     "en": "Boards and assemblies",
     "ar": "المجالس والجمعيات"
    }
   ],
   [
    {
     "en": "Obligations and violations",
     "ar": "الالتزامات والمخالفات"
    },
    {
     "en": "Meetings, votes and decisions",
     "ar": "الاجتماعات والتصويت والقرارات"
    }
   ],
   [
    {
     "en": "Compliance reports",
     "ar": "تقارير الامتثال"
    },
    {
     "en": "Minutes and signatures",
     "ar": "المحاضر والتوقيعات"
    }
   ]
  ],
  "layers": [
   {
    "en": "Entities",
    "ar": "الجهات"
   },
   {
    "en": "Requirements",
    "ar": "المتطلبات"
   },
   {
    "en": "Follow-up",
    "ar": "المتابعة"
   },
   {
    "en": "Records",
    "ar": "السجلات"
   }
  ],
  "tagsAr": ["متابعة الالتزامات", "التصويت", "المحاضر", "التوقيع الرقمي"],
  "tags": [
   "Obligation tracking",
   "Voting",
   "Minutes",
   "Digital signatures"
  ],
  "pattern": "vote",
  "short": {
   "en": "Governance",
   "ar": "الحوكمة"
  },
  "scope": {
   "en": [
    "Classification of organizations, systems, types and activities",
    "Configurable compliance questions and requirements",
    "Obligations, violations and penalties where defined",
    "Compliance reports",
    "Assemblies, partners, boards and committees",
    "Invitations, attendance, agenda items, discussions, votes and decisions",
    "Minutes, signatures and objections"
   ],
   "ar": [
    "تصنيف المنشآت والأنظمة والأنواع والأنشطة",
    "أسئلة ومتطلبات امتثال قابلة للتهيئة",
    "الالتزامات والمخالفات والجزاءات حيث تكون معرّفة",
    "تقارير الامتثال",
    "الجمعيات والشركاء ومجالس الإدارة واللجان",
    "الدعوات والحضور وبنود الجدول والمناقشات والتصويت والقرارات",
    "المحاضر والتوقيعات والاعتراضات"
   ]
  }
 },
 {
  "slug": "legal-document-automation",
  "hue": "#8FA9FF",
  "motif": "doc",
  "domain": "legal",
  "org": null,
  "years": null,
  "aliases": [
   "legal-document-automation"
  ],
  "stack": [
   "Python",
   "Odoo ORM",
   "PostgreSQL",
   "QWeb",
   "Bilingual templates"
  ],
  "diagram": [
   [
    {
     "en": "Templates and clauses",
     "ar": "القوالب والبنود"
    }
   ],
   [
    {
     "en": "Variables and options",
     "ar": "المتغيرات والخيارات"
    },
    {
     "en": "Parties and terms",
     "ar": "الأطراف والشروط"
    }
   ],
   [
    {
     "en": "Draft and review",
     "ar": "المسودة والمراجعة"
    }
   ],
   [
    {
     "en": "Generated document",
     "ar": "المستند النهائي"
    }
   ]
  ],
  "layers": [
   {
    "en": "Templates",
    "ar": "القوالب"
   },
   {
    "en": "Inputs",
    "ar": "المدخلات"
   },
   {
    "en": "Review",
    "ar": "المراجعة"
   },
   {
    "en": "Output",
    "ar": "المخرج"
   }
  ],
  "tagsAr": ["بنود قابلة لإعادة الاستخدام", "متغيرات", "أقسام شرطية", "مستندات مولّدة"],
  "tags": [
   "Reusable clauses",
   "Variables",
   "Conditional sections",
   "Generated documents"
  ],
  "pattern": "doc",
  "short": {
   "en": "Legal documents",
   "ar": "المستندات القانونية"
  },
  "scope": {
   "en": [
    "Dynamic contract and form templates",
    "Clauses, options, replacement variables and selections",
    "Related parties, tables and payment terms",
    "Bilingual document content",
    "Labor regulation sections and violation categories",
    "Drafting, submission, review and generation",
    "Legal notification templates, recipients and request tracking"
   ],
   "ar": [
    "قوالب ديناميكية للعقود والنماذج",
    "البنود والخيارات والمتغيرات وحقول الاختيار",
    "الأطراف والجداول وشروط الدفع",
    "محتوى المستندات باللغتين",
    "أقسام لوائح تنظيم العمل وتصنيفات المخالفات",
    "المسودة والتقديم والمراجعة والتوليد",
    "قوالب الإشعارات القانونية والمستلمون ومتابعة الطلبات"
   ]
  }
 }
];
export const archiveData = [
 {
  "id": "employee-services",
  "domain": "hr",
  "related": "workforce-payroll"
 },
 {
  "id": "performance-gamification",
  "domain": "hr",
  "related": "workforce-payroll"
 },
 {
  "id": "messaging-automation",
  "domain": "platform",
  "related": "legal-operations"
 },
 {
  "id": "erp-platform-engineering",
  "domain": "platform",
  "related": null
 }
];
export const domains = {
 "hr": {
  "en": "HR and payroll",
  "ar": "الموارد البشرية والرواتب"
 },
 "education": {
  "en": "Education",
  "ar": "التعليم"
 },
 "finance": {
  "en": "Finance",
  "ar": "المالية"
 },
 "legal": {
  "en": "Legal and governance",
  "ar": "القانون والحوكمة"
 },
 "platform": {
  "en": "Platform and integration",
  "ar": "المنصة والتكامل"
 }
};
