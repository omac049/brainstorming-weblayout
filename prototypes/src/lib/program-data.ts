export type DegreeLevel =
  "Associate's" | "Bachelor's" | "Master's" | "Doctoral";

export interface ProgramDetail {
  name: string;
  level: DegreeLevel;
  area: string;
  description: string;
  focusAreas?: string[];
  href: string;
  credits: number;
  duration: string;
  format: string;
  careerPaths: { title: string; salaryRange: string }[];
  sampleCourses: string[];
  accreditations?: string[];
  certPrep?: string;
}

/** Paid Program Explorer catalog for Request Info and Degree Programs. Synced to the live optimized pages on November 25, 2026. */
export const ENRICHED_PROGRAMS: ProgramDetail[] = [
  // ── Business ──────────────────────────────────────────────
  {
    name: "AA in Business",
    level: "Associate's",
    area: "business",
    description:
      "Launch a career in today's fast-paced business world with foundational coursework in management, marketing, and operations.",
    focusAreas: ["Management", "Marketing", "Operations"],
    href: "/online-degrees/associate/business",
    credits: 60,
    duration: "Approximately 26 months",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "General and Operations Managers",
        salaryRange: "$53K–$252K | Median salary: $109k/yr",
      },
      {
        title: "Administrative Services Managers",
        salaryRange: "$71K–$206K | Median salary: $115k/yr",
      },
      {
        title: "Facilities Managers",
        salaryRange: "$67K–$179K | Median salary: $109k/yr",
      },
    ],
    sampleCourses: [
      "Principles of Marketing",
      "Business Communications",
      "Information Literacy",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "AA in Organizational Management",
    level: "Associate's",
    area: "business",
    description:
      "Build the fundamentals of organizational management and develop competencies for team leadership roles.",
    focusAreas: ["Team Leadership", "Organizational Behavior"],
    href: "/online-degrees/associate/organizational-management",
    credits: 60,
    duration: "Approximately 26 months",
    format: "100% Online · 5-week courses",
    careerPaths: [],
    sampleCourses: [
      "Principles of Supervision",
      "Introduction to Organizational Dynamics",
      "Human Resource Management",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Accounting",
    level: "Bachelor's",
    area: "business",
    description:
      "Explore relevant, rigorous, and real-world accounting curriculum covering auditing, taxation, and financial reporting.",
    focusAreas: ["Auditing", "Taxation", "Financial Reporting"],
    href: "/online-degrees/bachelors/accounting",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Accountants and Auditors",
        salaryRange: "$54K–$156K | Median salary: $84k/yr",
      },
      {
        title: "Credit Analysts",
        salaryRange: "$56K–$169K | Median salary: $84k/yr",
      },
      {
        title: "Financial Examiners",
        salaryRange: "$56K–$174K | Median salary: $95k/yr",
      },
    ],
    sampleCourses: [
      "Intermediate Accounting",
      "Introduction to Environmental Sustainability",
      "Informal Logic",
      "Statistics for Managers",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Accounting is IACBE Accredited",
    ],
  },
  {
    name: "BA in Business Administration",
    level: "Bachelor's",
    area: "business",
    description:
      "Prepare for a variety of careers with core business fundamentals — finance, operations, marketing, and logistics management.",
    focusAreas: ["Finance", "Operations", "Logistics"],
    href: "/online-degrees/bachelors/business-administration",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Personal Financial Advisors",
        salaryRange: "$46K–$375K | Median salary: $108k/yr",
      },
      {
        title: "Logisticians",
        salaryRange: "$50K–$134K | Median salary: $82k/yr",
      },
      {
        title: "Sales Managers",
        salaryRange: "$72K–$291K | Median salary: $148k/yr",
      },
    ],
    sampleCourses: [
      "Strategic Management and Business Policy",
      "Principles of Finance",
      "Business Law",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Business Administration is IACBE Accredited",
    ],
  },
  {
    name: "BA in Business Economics",
    level: "Bachelor's",
    area: "business",
    description:
      "Build skills in data analytics, economic reasoning, and business strategy for in-demand analytical roles.",
    focusAreas: ["Economics", "Data Analytics", "Strategy"],
    href: "/online-degrees/bachelors/business-economics",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Management Analyst",
        salaryRange: "$59K–$174K | Median salary: $102k/yr",
      },
    ],
    sampleCourses: [
      "Business Cycles and Growth",
      "Principles of Macroeconomics",
      "Business Law",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Business Economics is IACBE Accredited",
    ],
  },
  {
    name: "BA in Business Information Systems",
    level: "Bachelor's",
    area: "business",
    description:
      "Build skills at the intersection of business and modern technology platforms, including systems analysis and data management.",
    focusAreas: ["Systems Analysis", "Data Management"],
    href: "/online-degrees/bachelors/business-information-systems",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Business Intelligence Analysts",
        salaryRange: "$66K–$201K | Median salary: $120k/yr",
      },
      {
        title: "Project Management Specialists",
        salaryRange: "$61K–$170K | Median salary: $103k/yr",
      },
      {
        title: "Database Architects",
        salaryRange: "$85K–$204K | Median salary: $139k/yr",
      },
    ],
    sampleCourses: [
      "Business Systems Analysis",
      "Database Management Systems",
      "Business Law",
      "IS Principles",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Business Information Systems is IACBE Accredited",
    ],
  },
  {
    name: "BA in Leadership",
    level: "Bachelor's",
    area: "business",
    description:
      "Develop your gift for guiding others and inspire teams to excel through evidence-based leadership practices.",
    focusAreas: ["Leadership", "Change Management"],
    href: "/online-degrees/bachelors/business-leadership",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Management Analysts",
        salaryRange: "$54K–$221K | Median salary: $103k/yr",
      },
      {
        title: "Compliance Managers",
        salaryRange: "$54K–$237K | Median salary: $108k/yr",
      },
      {
        title: "Human Resources Managers",
        salaryRange: "$90K–$258K | Median salary: $149k/yr",
      },
    ],
    sampleCourses: [
      "Leadership Priorities and Practice",
      "Management for Organizations",
      "Business Communications",
      "Communication and Conflict",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Finance",
    level: "Bachelor's",
    area: "business",
    description:
      "Invest in your career with courses in markets, investments, risk management, and micro- and macroeconomics.",
    focusAreas: ["Investments", "Risk Management", "Economics"],
    href: "/online-degrees/bachelors/finance",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Financial and Investment Analysts",
        salaryRange: "$62K–$187K | Median salary: $103k/yr",
      },
      {
        title: "Loan Officers",
        salaryRange: "$39K–$156K | Median salary: $77k/yr",
      },
      {
        title: "Financial Risk Specialists",
        salaryRange: "$64K–$199K | Median salary: $118k/yr",
      },
    ],
    sampleCourses: [
      "International Finance",
      "Principles of Investments",
      "Financial Institutions and Markets",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Finance is IACBE Accredited",
    ],
  },
  {
    name: "BA in Human Resources Management",
    level: "Bachelor's",
    area: "business",
    description:
      "Learn about labor law, employee relations, compensation strategy, and organizational development.",
    focusAreas: ["Recruitment", "Employee Relations", "Compensation"],
    href: "/online-degrees/bachelors/human-resources-management",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Training and Development Specialists",
        salaryRange: "$39K–$125K | Median salary: $70k/yr",
      },
      {
        title: "Human Resources Specialists",
        salaryRange: "$47K–$131K | Median salary: $76k/yr",
      },
    ],
    sampleCourses: [
      "Organizational Behavior",
      "Business Law",
      "Employee Training",
      "Strategic Human Resources Planning",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Human Resources Management is IACBE Accredited",
    ],
  },
  {
    name: "BA in Marketing",
    level: "Bachelor's",
    area: "business",
    description:
      "Master digital marketing, consumer behavior, brand strategy, and market research to drive business growth.",
    focusAreas: ["Digital Marketing", "Advertising", "Research"],
    href: "/online-degrees/bachelors/marketing",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title:
          "Sales Representatives, Wholesale and Manufacturing, Except Technical and Scientific Products",
        salaryRange: "$38K–$141K | Median salary: $72k/yr",
      },
      {
        title: "Market Research Analysts and Marketing Specialists",
        salaryRange: "$42K–$161K | Median salary: $78k/yr",
      },
    ],
    sampleCourses: [
      "Digital Marketing Essentials",
      "Consumer Behavior",
      "Marketing Research",
      "Business Communications",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Marketing is IACBE Accredited",
    ],
  },
  {
    name: "BA in Operations Management and Analysis",
    level: "Bachelor's",
    area: "business",
    description:
      "Improve systems and diagnose organizational problems with skills in manufacturing, production control, distribution, and more.",
    focusAreas: [
      "Production Control",
      "Quality Management",
      "Decision Modeling",
    ],
    href: "/online-degrees/bachelors/operations-management-analysis",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Industrial Engineers",
        salaryRange: "$74K–$161K | Median salary: $103k/yr",
      },
      {
        title: "Purchasing Managers",
        salaryRange: "$90K–$224K | Median salary: $146k/yr",
      },
      {
        title: "Marketing Managers",
        salaryRange: "$86K–$290K | Median salary: $161k/yr",
      },
    ],
    sampleCourses: [
      "Statistics for Managers",
      "Integrated Cost and Schedule Control",
      "Business Systems Analysis",
      "Leadership and Motivation",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Organizational Management",
    level: "Bachelor's",
    area: "business",
    description:
      "Learn how to lead change in your organization through essential skills in strategic planning, leadership, sociology, and HR management.",
    focusAreas: ["Strategic Planning", "Leadership", "Sociology"],
    href: "/online-degrees/bachelors/organizational-management",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Management Analysts",
        salaryRange: "$54K–$221K | Median salary: $102k/yr",
      },
      {
        title: "Human Resources Managers",
        salaryRange: "$87K–$269K | Median salary: $149k/yr",
      },
      {
        title: "General and Operations Managers",
        salaryRange: "$50K–$253K | Median salary: $106k/yr",
      },
    ],
    sampleCourses: [
      "Corporate and Social Responsibility",
      "Leadership for Organizations",
      "Organizational Development",
      "Business Law",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Project Management",
    level: "Bachelor's",
    area: "business",
    description:
      "Develop the planning, communication, and leadership skills needed to deliver complex projects on time and within scope.",
    focusAreas: ["Team Development", "Budgeting", "Risk Management"],
    href: "/online-degrees/bachelors/project-management",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Project Management Specialists",
        salaryRange: "$61K–$170K | Median salary: $103k/yr",
      },
    ],
    sampleCourses: [
      "Human Resource Management",
      "Principles of Finance",
      "Project Risk Management",
      "Organizational Change",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "BA in Project Management is PMI Accredited",
    ],
    certPrep: "Aligned with PMI CAPM/PMP frameworks",
  },
  {
    name: "BA in Supply Chain Management",
    level: "Bachelor's",
    area: "business",
    description:
      "Gain the tools to meet the evolving demands of supply chain management with advanced study in logistics, operations, and global supply systems.",
    focusAreas: ["Logistics", "Operations", "Supply Systems"],
    href: "/online-degrees/bachelors/supply-chain-management",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Supply Chain Managers",
        salaryRange: "$64K–$194K | Median salary: $106k/yr",
      },
      {
        title: "Logistics Analysts",
        salaryRange: "$50K–$134K | Median salary: $82k/yr",
      },
      {
        title: "Logisticians",
        salaryRange: "$50K–$134K | Median salary: $82k/yr",
      },
    ],
    sampleCourses: [
      "Principles of Accounting",
      "IS Principles",
      "Technologies in Modern Supply Chain Management",
      "Quality Management for Organizational Excellence",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BA in Supply Chain Management is IACBE Accredited",
    ],
  },
  {
    name: "MA in Organizational Management",
    level: "Master's",
    area: "business",
    description:
      "Deepen your management expertise with advanced study in organizational change, strategic planning, and innovation.",
    focusAreas: ["Organizational Change", "Strategic Planning"],
    href: "/online-degrees/masters/organizational-management",
    credits: 33,
    duration: "Approximately 17 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "General and Operations Managers",
        salaryRange: "$50K–$253K | Median salary: $106k/yr",
      },
      {
        title: "Human Resources Managers",
        salaryRange: "$87K–$269K | Median salary: $149k/yr",
      },
      {
        title: "Training and Development Managers",
        salaryRange: "$79K–$235K | Median salary: $133k/yr",
      },
    ],
    sampleCourses: [
      "Organizational Behavior",
      "Leading Organizational Change",
      "Legal Environment",
      "Financial Decision-Making",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "Master of Accountancy",
    level: "Master's",
    area: "business",
    description:
      "Advance your accounting expertise with graduate-level study in advanced managerial accounting, auditing standards, and regulatory compliance.",
    focusAreas: ["Accounting", "Compliance", "Auditing"],
    href: "/online-degrees/masters/accounting-v2",
    credits: 48,
    duration: "Approximately 2 years",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Accountants and Auditors",
        salaryRange: "$54K–$156K | Median salary: $84k/yr",
      },
      {
        title: "Financial Examiners",
        salaryRange: "$56K–$174K | Median salary: $95k/yr",
      },
      {
        title: "Tax Preparers",
        salaryRange: "$29K–$134K | Median salary: $55k/yr",
      },
    ],
    sampleCourses: [
      "Financial Accounting and Analysis",
      "Auditing and Fraud Detection",
      "Data and Decision Analytics",
      "Accounting Information Systems",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The Master of Accountancy is IACBE Accredited",
    ],
  },
  {
    name: "Master of Business Administration (MBA)",
    level: "Master's",
    area: "business",
    description:
      "Move forward in your career with graduate-level coursework in organizational leadership, data-driven decision-making, and strategy.",
    focusAreas: ["Strategy", "Analytics", "Leadership"],
    href: "/online-degrees/masters/mba",
    credits: 39,
    duration: "Approximately 20 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Social and Community Service Managers",
        salaryRange: "$52K–$135K | Median salary: $80k/yr",
      },
      {
        title: "Management Analysts",
        salaryRange: "$54K–$221K | Median salary: $102k/yr",
      },
      {
        title: "Project Management Specialists",
        salaryRange: "$61K–$170K | Median salary: $103k/yr",
      },
    ],
    sampleCourses: [
      "Leadership and Teamwork",
      "Financial Business Overview",
      "Data and Decision Analytics",
      "Global Marketing",
    ],
    accreditations: ["UAGC is WSCUC Accredited", "The MBA is IACBE Accredited"],
  },
  {
    name: "Master of Human Resource Management",
    level: "Master's",
    area: "business",
    description:
      "Prepare to equip yourself with the problem-solving, data-driven decision-making, and strategic management skills to keep professional organizations competitive in a global marketplace.",
    focusAreas: ["Change Management", "Finance", "Data-driven Decisions"],
    href: "/online-degrees/masters/human-resource-management",
    credits: 39,
    duration: "Approximately 20 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Training and Development Managers",
        salaryRange: "$79K–$235K | Median salary: $133k/yr",
      },
      {
        title: "Human Resources Specialists",
        salaryRange: "$47K–$131K | Median salary: $76k/yr",
      },
      {
        title: "Human Resources Managers",
        salaryRange: "$87K–$269K | Median salary: $149k/yr",
      },
    ],
    sampleCourses: [
      "Human Resource Management",
      "Employment Law and Labor Relations",
      "Job Analysis and Design",
      "Leading Organizational Change",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The Master of Human Resource Management is IACBE Accredited",
    ],
  },
  {
    name: "Master of Professional Studies in Leadership",
    level: "Master's",
    area: "business",
    description:
      "Develop your leadership style, strengthen your executive presence, and build the skills to develop people and drive organizational transformation.",
    focusAreas: ["Leadership Theory", "Executive Presence"],
    href: "/online-degrees/masters/leadership",
    credits: 30,
    duration: "Approximately 16 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Fundraising Managers",
        salaryRange: "$75K–$223K | Median salary: $126k/yr",
      },
      {
        title: "Human Resources Managers",
        salaryRange: "$87K–$269K | Median salary: $149k/yr",
      },
      {
        title: "Compliance Managers",
        salaryRange: "$50K–$237K | Median salary: $107k/yr",
      },
    ],
    sampleCourses: [
      "Developing the Leader Within",
      "Finance for Leadership",
      "Strategic Frameworks",
      "Leading High-Performance Teams",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MS in Finance",
    level: "Master's",
    area: "business",
    description:
      "Advance your expertise in financial problem-solving and financial decision-making at the graduate level.",
    focusAreas: ["Investment", "Analysis", "Portfolio Management"],
    href: "/online-degrees/masters/finance",
    credits: 39,
    duration: "Approximately 20 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Financial and Investment Analysts",
        salaryRange: "$62K–$187K | Median salary: $103k/yr",
      },
    ],
    sampleCourses: [
      "Financial Economics",
      "Financial Accounting",
      "Strategic Cost Analysis",
      "International Finance",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The MS in Finance is IACBE Accredited",
    ],
  },
  {
    name: "Doctor of Professional Studies in Organizational Leadership",
    level: "Doctoral",
    area: "business",
    description:
      "Achieve the pinnacle of education and expertise with a doctoral degree focused on organizational transformation and research.",
    focusAreas: ["Research Organizational Change"],
    href: "/online-degrees/doctoral/organizational-leadership",
    credits: 60,
    duration: "Approximately 30 months",
    format: "100% Online · 6-week courses",
    careerPaths: [],
    sampleCourses: [
      "Psychology of Leadership",
      "Leading Organizational Change",
      "Applied Quantitative Research",
      "Project Outcomes",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  // ── Criminal Justice ──────────────────────────────────────
  {
    name: "BA in Homeland Security and Emergency Management",
    level: "Bachelor's",
    area: "criminal-justice",
    description:
      "Study emergency management, intelligence analysis, and national security policy in an increasingly connected world.",
    focusAreas: ["Emergency Management", "Intelligence", "Security Policy"],
    href: "/online-degrees/bachelors/homeland-security",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "First-Line Supervisors of Police and Detectives",
        salaryRange: "$63K–$165K | Median salary: $107k/yr",
      },
      {
        title: "Intelligence Analysts",
        salaryRange: "$55K–$161K | Median salary: $94k/yr",
      },
      {
        title: "Security Managers",
        salaryRange: "$64K–$177K | Median salary: $107k/yr",
      },
    ],
    sampleCourses: [
      "Homeland Security Law and Policy",
      "Emergency Planning and Response",
      "Hazard Mitigation and Disaster Recovery",
      "Humans and Disaster",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Social and Criminal Justice",
    level: "Bachelor's",
    area: "criminal-justice",
    description:
      "Develop skills in law enforcement, corrections, and the judiciary while studying the justice system.",
    focusAreas: ["Law Enforcement", "Corrections", "Judiciary"],
    href: "/online-degrees/bachelors/social-criminal-justice",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Police and Sheriff's Patrol Officers",
        salaryRange: "$47K–$116K | Median salary: $77k/yr",
      },
    ],
    sampleCourses: [
      "Introduction to Criminal Justice",
      "Crime and Society",
      "Juvenile Justice",
      "Psychology of Criminal Behavior",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BS in Cyber & Data Security Technology",
    level: "Bachelor's",
    area: "criminal-justice",
    description:
      "Explore digital forensics, cybersecurity fundamentals, and threat detection at the intersection of technology and justice.",
    focusAreas: ["Digital Forensics", "Cybersecurity Law", "Threat Detection"],
    href: "/online-degrees/bachelors/cyber-data-security-technology",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Security Management Specialists",
        salaryRange: "$47K–$153K | Median salary: $83k/yr",
      },
      {
        title: "Security Managers",
        salaryRange: "$64K–$177K | Median salary: $107k/yr",
      },
      {
        title: "Information Security Analysts",
        salaryRange: "$75K–$201K | Median salary: $129k/yr",
      },
    ],
    sampleCourses: [
      "Computer Forensics",
      "Defensive Network Reconnaissance",
      "Network Penetration Testing – Breaching Defenses",
      "Cryptography",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "BS in Cyber & Data Security Technology is ABET Accredited",
    ],
  },
  {
    name: "MS in Criminal Justice",
    level: "Master's",
    area: "criminal-justice",
    description:
      "Advance your expertise in criminology, public policy, and justice system leadership at the graduate level.",
    focusAreas: ["Criminology", "Policy", "Leadership"],
    href: "/online-degrees/masters/criminal-justice",
    credits: 39,
    duration: "Approximately 20 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Police and Sheriff's Patrol Officers",
        salaryRange: "$47K–$116K | Median salary: $77k/yr",
      },
    ],
    sampleCourses: [
      "Criminological Theory",
      "Criminal Justice Policy and Theory",
      "Research Methods",
      "Victimology",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  // ── Education ─────────────────────────────────────────────
  {
    name: "AA in Early Childhood Education",
    level: "Associate's",
    area: "education",
    description:
      "Prepare to work in childcare as you learn the foundations of childhood development and classroom management.",
    focusAreas: ["Child Development", "Classroom Management"],
    href: "/online-degrees/associate/early-childhood-education",
    credits: 60,
    duration: "Approximately 26 months",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Childcare Workers",
        salaryRange: "$19K–$52K | Median salary: $33k/yr",
      },
      { title: "Tutors", salaryRange: "$26K–$92K | Median salary: $44k/yr" },
    ],
    sampleCourses: [
      "Issues in Education",
      "Introduction to Child Development",
      "Ethics and Moral Reasoning",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Child Development",
    level: "Bachelor's",
    area: "education",
    description:
      "Become an advocate for children and their future development by studying family structure, culture influence communication, and child development theory.",
    focusAreas: ["Family Structure", "Culture Influence", "Development Theory"],
    href: "/online-degrees/bachelors/child-development",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Childcare Workers",
        salaryRange: "$19K–$52K | Median salary: $33k/yr",
      },
    ],
    sampleCourses: [
      "Introduction to Social Science",
      "Issues in Education",
      "Collaborating with Families and Communities",
      "Assessment and Intervention",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Early Childhood Development with Differentiated Instruction",
    level: "Bachelor's",
    area: "education",
    description:
      "Support learning and early development for diverse learners by learning how to leverage cultural diversity, contemporary issues, and ethical practice.",
    focusAreas: ["Cultural Diversity", "Contemporary Issues", "Ethics"],
    href: "/online-degrees/bachelors/early-childhood-development-differentiated-instruction",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Teaching Assistants, Special Education",
        salaryRange: "$27K–$51K | Median salary: $37k/yr",
      },
      {
        title: "Social and Human Service Assistant",
        salaryRange: "$34K–$64K | Median salary: $46k/yr",
      },
    ],
    sampleCourses: [
      "Informal Logic",
      "Introduction to Social Science",
      "Atypical Development",
      "Positive Learning Environments",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Early Childhood Education",
    level: "Bachelor's",
    area: "education",
    description:
      "Learn ways to support children by familiarizing yourself with the education industry, childhood development, and advanced instructional skills.",
    focusAreas: ["Education", "Development", "Instruction"],
    href: "/online-degrees/bachelors/early-childhood-education",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Childcare Workers",
        salaryRange: "$19K–$52K | Median salary: $33k/yr",
      },
      { title: "Tutors", salaryRange: "$26K–$92K | Median salary: $44k/yr" },
    ],
    sampleCourses: [
      "Ways of Knowing: Interdisciplinary Humanities",
      "Nutrition and Health of Children and Families",
      "Children’s Literature",
      "Exceptional Learning and Inclusion",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Early Childhood Education Administration",
    level: "Bachelor's",
    area: "education",
    description:
      "Prepare to guide the next generation with confidence by focusing on areas such as organizational behavior, childhood development, and curriculum design.",
    focusAreas: ["Behavior", "Development", "Curriculum Design"],
    href: "/online-degrees/bachelors/early-childhood-education-administration",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [],
    sampleCourses: [
      "Child Development",
      "Curriculum Planning and Design for Early Learners",
      "Phonics-Based Reading and Decoding",
      "Assessment and Intervention",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Education Studies",
    level: "Bachelor's",
    area: "education",
    description:
      "Amplify your impact on education by training in instructional methods, curriculum creation, and learning theory.",
    focusAreas: [
      "Instructional Methods",
      "Curriculum Creation",
      "Learning Theory",
    ],
    href: "/online-degrees/bachelors/education-studies",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Childcare Workers",
        salaryRange: "$19K–$52K | Median salary: $33k/yr",
      },
      { title: "Tutors", salaryRange: "$26K–$92K | Median salary: $44k/yr" },
    ],
    sampleCourses: [
      "Issues in Education",
      "Exceptional Learning and Inclusion",
      "Curriculum and Instructional Design",
      "Educational Psychology",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Instructional Design",
    level: "Bachelor's",
    area: "education",
    description:
      "Learn how to build, develop, and deliver instructional products and experiences for classrooms and workplaces while creating a positive impact.",
    focusAreas: ["Learning Theory", "Adult Learning", "Assessment"],
    href: "/online-degrees/bachelors/instructional-design",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Training and Development Specialists",
        salaryRange: "$39K–$125K | Median salary: $70k/yr",
      },
    ],
    sampleCourses: [
      "Learning and the Brain",
      "Instructional Design for E-Learning",
      "Adult Learning and Instruction",
      "Emerging Issues in Educational Technology",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MA in Early Childhood Education Leadership",
    level: "Master's",
    area: "education",
    description:
      "Move your career as an educator forward and continue supporting young children as they go through their most transformative phase.",
    focusAreas: [
      "Leadership",
      "Innovative Technology",
      "Research-Based Advocacy",
    ],
    href: "/online-degrees/masters/early-childhood-education-leadership",
    credits: 30,
    duration: "Approximately 16 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Education Administrators, Kindergarten through Secondary",
        salaryRange: "$76K–$168K | Median salary: $106k/yr",
      },
    ],
    sampleCourses: [
      "Leadership, Innovation, and Social Justice in Early Childhood Education",
      "Building Family and Community Partnerships",
      "Assessment to Support Young Children and Families",
      "Management and Administration of Early Childhood Programs",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MA in Education",
    level: "Master's",
    area: "education",
    description:
      "Deepen your expertise in educational leadership, assessment, and evidence-based teaching practice.",
    focusAreas: ["Education Leadership", "Assessment", "Curriculum Design"],
    href: "/online-degrees/masters/education",
    credits: 36,
    duration: "Approximately 18 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Social and Community Service Managers",
        salaryRange: "$52K–$135K | Median salary: $80k/yr",
      },
    ],
    sampleCourses: [
      "Educating Students with Exceptionalities",
      "Intentional Approaches to Intervention",
      "Student Services",
      "Families, Communities and Diversity",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MA in Special Education",
    level: "Master's",
    area: "education",
    description:
      "Develop the skills to create inclusive learning environments that support every student through curriculum design, collaboration, and accommodations.",
    focusAreas: ["Research", "Assessment", "Collaboration"],
    href: "/online-degrees/masters/special-education",
    credits: 30,
    duration: "Approximately 16 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Teaching Assistants, Special Education",
        salaryRange: "$27K–$51K | Median salary: $37k/yr",
      },
    ],
    sampleCourses: [
      "Educating Students with Exceptionalities",
      "Law and Ethics in Special Education",
      "Education-Based Collaborative Relationships",
      "Meeting Individual Student Needs with Technology",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MA in Teaching and Learning with Technology",
    level: "Master's",
    area: "education",
    description:
      "Stay at the forefront of educational innovation by developing digital literacy skills in educational technology, classroom integration, online learning, and artificial intelligence.",
    focusAreas: ["Technology", "Online Learning", "Digital Literacy"],
    href: "/online-degrees/masters/teaching-and-learning-with-technology",
    credits: 30,
    duration: "Approximately 18 months",
    format: "100% Online · 6-week courses",
    careerPaths: [],
    sampleCourses: [
      "Digital Content Creation",
      "Introduction to Online Teaching and Learning",
      "Developing Technology Enhanced Instruction",
      "Promoting Student Engagement in Online Environments",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MS in Instructional Design and Technology",
    level: "Master's",
    area: "education",
    description:
      "Prepare to serve teams in diverse educational contexts in the areas of effective learning analysis, design, development, implementation, and evaluation.",
    focusAreas: ["Analysis", "Design", "Research"],
    href: "/online-degrees/masters/instructional-design-technology",
    credits: 36,
    duration: "Approximately 18 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Instructional Coordinators",
        salaryRange: "$47K–$126K | Median salary: $78k/yr",
      },
    ],
    sampleCourses: [
      "Instructional Analysis",
      "Instructional Design and Technology",
      "ID Project Management",
      "Evaluation of Instructional Systems",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  // ── Health Care ───────────────────────────────────────────
  {
    name: "BA in Health and Wellness",
    level: "Bachelor's",
    area: "health-care",
    description:
      "Promote lifelong health and well-being through evidence-based practices while developing essential workforce skills to support communities and organizations.",
    focusAreas: ["Research Methods", "Patient Services", "Workplace Wellness"],
    href: "/online-degrees/bachelors/health-and-wellness",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [],
    sampleCourses: [
      "Introduction to Nutritional Concepts",
      "Health Psychology",
      "Counseling and Behavior Change",
      "Stress Management",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Health Care Administration",
    level: "Bachelor's",
    area: "health-care",
    description:
      "Prepare for leadership roles in health care organizations covering administration, policy, and patient services.",
    focusAreas: ["Administration", "Health Policy", "Patient Services"],
    href: "/online-degrees/bachelors/health-care-administration",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Medical and Health Services Managers",
        salaryRange: "$72K–$225K | Median salary: $123k/yr",
      },
      {
        title: "Health Information Technologists and Medical Registrars",
        salaryRange: "$38K–$125K | Median salary: $68k/yr",
      },
    ],
    sampleCourses: [
      "Human Resource Management",
      "Health Care Ethics and Medical Law",
      "Health Care Finance",
      "Community and Public Health",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BS in Health Information Management",
    level: "Bachelor's",
    area: "health-care",
    description:
      "Learn to manage electronic health records, ensure regulatory compliance, and reflect professional and ethical standards.",
    focusAreas: ["Health Data", "Compliance", "Leadership"],
    href: "/online-degrees/bachelors/health-information-management",
    credits: 120,
    duration: "Approximately 4 years",
    format: "5-week courses",
    careerPaths: [
      {
        title: "Medical Records Specialists",
        salaryRange: "$37K–$82K | Median salary: $52k/yr",
      },
      {
        title: "Clinical Data Managers",
        salaryRange: "$66K–$201K | Median salary: $120k/yr",
      },
    ],
    sampleCourses: [
      "Introduction to Health Information Management",
      "Medical Terminology",
      "Health Informatics Research Methods and Data Analysis",
      "Supervised Experiential Learning",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BS in Health Information Management is CAHIIM Accredited",
    ],
    certPrep: "Graduates eligible to sit for RHIA certification exam",
  },
  {
    name: "BS in Nursing (RN-to-BSN)",
    level: "Bachelor's",
    area: "health-care",
    description:
      "Move your nursing career forward with a CCNE-accredited BSN designed for working registered nurses.",
    focusAreas: ["Nursing", "Advocacy- Evidence-Based Practice"],
    href: "/online-degrees/bachelors/nursing-rn-bsn",
    credits: 120,
    duration: "Approximately 4 years",
    format: "5-week courses",
    careerPaths: [
      {
        title: "Registered Nurses",
        salaryRange: "$68K–$138K | Median salary: $98k/yr",
      },
    ],
    sampleCourses: [
      "Health Assessment",
      "Nursing Care & Management of Chronic Illness & Disability",
      "Community Health Nursing",
      "Family Health Nursing",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BS in Nursing is CCNE Accredited",
    ],
  },
  {
    name: "MA in Health Care Administration",
    level: "Master's",
    area: "health-care",
    description:
      "Learn health care theories and concepts across the domains of organized health care.",
    focusAreas: ["Health Policy", "Care Coordination", "Ethics"],
    href: "/online-degrees/masters/health-care-administration",
    credits: 36,
    duration: "Approximately 18 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Medical and Health Services Managers",
        salaryRange: "$72K–$225K | Median salary: $123k/yr",
      },
    ],
    sampleCourses: [
      "Health Care Ethics and Law",
      "Business Intelligence",
      "Health Economics",
      "Managed Care and Contractual Services",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MA in Human Services",
    level: "Master's",
    area: "health-care",
    description:
      "Become a leader and problem-solver in service organizations by developing skills in topics like grant writing, planning, and budget management.",
    focusAreas: ["Management", "Planning", "Leadership"],
    href: "/online-degrees/masters/human-services",
    credits: 33,
    duration: "Approximately 17 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Social and Community Service Managers",
        salaryRange: "$52K–$135K | Median salary: $80k/yr",
      },
    ],
    sampleCourses: [
      "Overview of Human Services",
      "Life Span Development",
      "Group Theories and Human Systems",
      "Research Designs and Methods",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "Master of Professional Studies in Community Health",
    level: "Master's",
    area: "health-care",
    description:
      "Gain advanced knowledge in medical and health services and community health.",
    focusAreas: ["Epidemiology", "Community Health", "Health Systems"],
    href: "/online-degrees/masters/public-health",
    credits: 42,
    duration: "Approximately 21 months",
    format: "6-week courses",
    careerPaths: [
      {
        title: "Community Health Workers",
        salaryRange: "$40K–$78K | Median salary: $53k/yr",
      },
      {
        title: "Medical and Health Services Managers",
        salaryRange: "$72K–$232K | Median salary: $122k/yr",
      },
    ],
    sampleCourses: [
      "Principles of Epidemiology",
      "Principles of Biostatistics",
      "Applied Behavioral Science",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MS in Health Informatics and Analytics",
    level: "Master's",
    area: "health-care",
    description:
      "Gain the knowledge to help health professionals provide optimal care with focuses on the structure and function of information, health information exchange, privacy, and security.",
    focusAreas: [
      "Clinical Practices",
      "Digital Literacy",
      "Information Governance",
    ],
    href: "/online-degrees/masters/health-informatics-analytics",
    credits: 39,
    duration: "Approximately 20 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Health Informatics Specialists",
        salaryRange: "$66K–$172K | Median salary: $106k/yr",
      },
      {
        title: "Medical and Health Services Managers",
        salaryRange: "$72K–$225K | Median salary: $123k/yr",
      },
      {
        title: "Clinical Data Managers",
        salaryRange: "$66K–$201K | Median salary: $120k/yr",
      },
    ],
    sampleCourses: [
      "Foundations in Health Informatics",
      "Management Topics in Information Governance",
      "Principles of Biostatistics",
      "Clinical Research and Grant Writing",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  // ── Information Technology ────────────────────────────────
  {
    name: "BS in Computer Software Technology",
    level: "Bachelor's",
    area: "information-technology",
    description:
      "Break into the software technology industry with sought-after skills in mathematics, programming, computing, and scientific methods.",
    focusAreas: [
      "Information Technology",
      "Software Engineering",
      "Computer Science",
    ],
    href: "/online-degrees/bachelors/computer-software-technology",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Software Developers",
        salaryRange: "$81K–$218K | Median salary: $136k/yr",
      },
      {
        title: "Business Intelligence Analysts",
        salaryRange: "$66K–$201K | Median salary: $120k/yr",
      },
    ],
    sampleCourses: [
      "Computer Organization and Architecture",
      "Operating Systems Theory and Design",
      "Fundamentals of Programming Languages",
      "Scrum Basics",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BS in Information Technology",
    level: "Bachelor's",
    area: "information-technology",
    description:
      "Learn the fundamentals of modern technology with a curriculum that blends business, organizational, technical, and interpersonal skills.",
    focusAreas: ["Networking", "Cybersecurity", "Data Management"],
    href: "/online-degrees/bachelors/information-technology",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Computer Systems Analysts",
        salaryRange: "$66K–$172K | Median salary: $106k/yr",
      },
      {
        title: "Software Developers",
        salaryRange: "$81K–$218K | Median salary: $136k/yr",
      },
      {
        title: "Information Security Analysts",
        salaryRange: "$75K–$201K | Median salary: $129k/yr",
      },
    ],
    sampleCourses: [
      "Computer Literacy",
      "Principles of Macroeconomics",
      "Scrum Basics",
      "Introduction to JavaScript Programming",
    ],
    accreditations: [
      "UAGC is WSCUC Accredited",
      "The BS in Information Technology is ABET Accredited",
    ],
  },
  {
    name: "Master of Information Systems Management (MISM)",
    level: "Master's",
    area: "information-technology",
    description:
      "Lead technology strategy with graduate-level training in information architecture and enterprise systems.",
    focusAreas: ["Enterprise Systems", "IT Strategy"],
    href: "/online-degrees/masters/information-systems",
    credits: 42,
    duration: "Approximately 21 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Computer and Information Systems Managers",
        salaryRange: "$107K–$298K | Median salary: $175k/yr",
      },
      {
        title: "Computer and Information Research Scientists",
        salaryRange: "$82K–$231K | Median salary: $141k/yr",
      },
      {
        title: "Business Intelligence Analysts",
        salaryRange: "$66K–$201K | Median salary: $120k/yr",
      },
    ],
    sampleCourses: [
      "Information Security and IT Governance",
      "Financial Decision-Making",
      "Legal and Ethical Issues in Technology",
      "Systems Analysis and Design",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MS in Technology Management",
    level: "Master's",
    area: "information-technology",
    description:
      "Lead with confidence in your field by building both your technological knowledge and your business skills.",
    focusAreas: ["Data Analytics", "Project Planning", "Leadership"],
    href: "/online-degrees/masters/technology-management",
    credits: 36,
    duration: "Approximately 18 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Information Technology Project Managers",
        salaryRange: "$54K–$192K | Median salary: $114k/yr",
      },
      {
        title: "Computer and Information Systems Managers",
        salaryRange: "$107K–$298K | Median salary: $175k/yr",
      },
      {
        title: "Management Analysts",
        salaryRange: "$54K–$221K | Median salary: $102k/yr",
      },
    ],
    sampleCourses: [
      "Management of Technology",
      "Technology Strategy and Governance",
      "Project Planning and Management",
      "Business Intelligence",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  // ── Liberal Arts ──────────────────────────────────────────
  {
    name: "AA in Military Studies",
    level: "Associate's",
    area: "liberal-arts",
    description:
      "Explore global security challenges, military affairs, and leadership principles for service members and veterans.",
    focusAreas: ["Military Affairs", "Global Security", "Leadership"],
    href: "/online-degrees/associate/military-studies",
    credits: 60,
    duration: "Approximately 25 months",
    format: "100% Online · 5-week courses",
    careerPaths: [],
    sampleCourses: [
      "Military Ethics",
      "Introduction to Military Studies",
      "Introduction to International Relations",
      "World Civilizations",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Communication Studies",
    level: "Bachelor's",
    area: "liberal-arts",
    description:
      "Study interpersonal, organizational, and mass communication to build skills for media, PR, and corporate settings.",
    focusAreas: ["Media", "Public Relations", "Organizational Communication"],
    href: "/online-degrees/bachelors/communication-studies",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      { title: "Web Content Writer", salaryRange: "" },
      { title: "Public Relations Specialist", salaryRange: "" },
      { title: "Public Relations Manager", salaryRange: "" },
    ],
    sampleCourses: [
      "Interpersonal Communication",
      "Foundations of Digital Presence",
      "Visual Communication",
      "e-Business",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Applied Liberal Arts",
    level: "Bachelor's",
    area: "liberal-arts",
    description:
      "Challenge the status quo and expand your thinking across humanities, social sciences, and communication.",
    focusAreas: ["Humanities", "Social Sciences", "Communication"],
    href: "/online-degrees/bachelors/liberal-arts",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Regulatory Affairs Managers",
        salaryRange: "$50K–$228K | Median salary: $100k/yr",
      },
    ],
    sampleCourses: [
      "Informal Logic",
      "Historical Contexts and Literature",
      "Science and Culture",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  // ── Social & Behavioral Science ───────────────────────────
  {
    name: "BA in Applied Behavioral Science",
    level: "Bachelor's",
    area: "social-behavioral",
    description:
      "Use your knowledge of human behavior to solve problems facing organizations and communities.",
    focusAreas: ["Behavioral Analysis", "Organizational Psychology"],
    href: "/online-degrees/bachelors/applied-behavioral-science",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Social and Community Service Managers",
        salaryRange: "$52K–$135K | Median salary: $80k/yr",
      },
      {
        title: "Social and Human Service Assistants",
        salaryRange: "$34K–$64K | Median salary: $46k/yr",
      },
      {
        title: "Human Resources Specialists",
        salaryRange: "$47K–$131K | Median salary: $76k/yr",
      },
    ],
    sampleCourses: [
      "Human Resource Management",
      "Lifespan Development",
      "Abnormal Psychology",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Health and Human Services",
    level: "Bachelor's",
    area: "social-behavioral",
    description:
      "Prepare to serve diverse populations with a focus on political, socioeconomic, psychosocial, and regulatory contexts.",
    focusAreas: ["Communication", "Technology", "Behavior"],
    href: "/online-degrees/bachelors/health-human-services",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Community Health Workers",
        salaryRange: "$39K–$79K | Median salary: $52k/yr",
      },
      {
        title: "Social and Human Service Assistant",
        salaryRange: "$34K–$64K | Median salary: $46k/yr",
      },
    ],
    sampleCourses: [
      "Introduction to Human Services",
      "Social Problems and Social Action",
      "Lifespan Development",
      "Community and Public Health",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Applied Psychology",
    level: "Bachelor's",
    area: "social-behavioral",
    description:
      "Study the science of mind and behavior with coursework in research methods, social justice, and human development.",
    focusAreas: ["Research Methods", "Social Justice", "Development"],
    href: "/online-degrees/bachelors/psychology",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [],
    sampleCourses: [
      "Abnormal Psychology",
      "Physiological Psychology",
      "Social Psychology",
      "Theories of Personality",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "BA in Applied Social Science",
    level: "Bachelor's",
    area: "social-behavioral",
    description:
      "Take an interdisciplinary approach to understanding human society through psychology, sociology, and political science.",
    focusAreas: ["Psychology", "Sociology", "Political Science"],
    href: "/online-degrees/bachelors/social-science",
    credits: 120,
    duration: "Approximately 4 years",
    format: "100% Online · 5-week courses",
    careerPaths: [
      {
        title: "Regulatory Affairs Managers",
        salaryRange: "$50K–$237K | Median salary: $107k/yr",
      },
      {
        title: "Compliance Managers",
        salaryRange: "$50K–$237K | Median salary: $107k/yr",
      },
    ],
    sampleCourses: [
      "Gender in the Social Sciences",
      "Intercultural Communication",
      "Introduction to Social Science",
      "Global Socioeconomic Perspectives",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
  {
    name: "MA in Psychology",
    level: "Master's",
    area: "social-behavioral",
    description:
      "Deepen your understanding of psychological theory and applied research at the graduate level.",
    focusAreas: ["Research Methods", "Ethical Principles"],
    href: "/online-degrees/masters/psychology",
    credits: 36,
    duration: "Approximately 18 months",
    format: "100% Online · 6-week courses",
    careerPaths: [
      {
        title: "Social and Community Service Managers",
        salaryRange: "$52K–$135K | Median salary: $80k/yr",
      },
      {
        title: "Psychology Teachers, Postsecondary",
        salaryRange: "$49K–$176K | Median salary: $85k/yr",
      },
    ],
    sampleCourses: [
      "Developmental Psychology",
      "Personality Theories",
      "Biological Bases of Behavior",
      "Psychopathology",
    ],
    accreditations: ["UAGC is WSCUC Accredited"],
  },
];
