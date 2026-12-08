import {
  BadgePercent,
  Briefcase,
  DollarSign,
  GraduationCap,
  Heart,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface SaveOption {
  id: string;
  icon: LucideIcon;
  title: string;
  stat: string;
  statLabel: string;
  summary: string;
  details: string[];
  qualifier?: string;
}

export const WAYS_TO_SAVE: SaveOption[] = [
  {
    id: "fafsa",
    icon: Shield,
    title: "Federal Financial Aid & Grants",
    stat: "94%",
    statLabel: "receive aid",
    summary: "Grants and low-interest loans — most students qualify",
    details: [
      "File the FAFSA (~30 min) to unlock Pell Grants up to $7,395/year — no repayment required.",
      "31% of UAGC undergrads receive Pell Grants; 36% use federal loans at low fixed rates.",
      "Grants and scholarships are always applied before loans.",
    ],
    qualifier: "2023–2024 IPEDS Student Financial Aid Survey",
  },
  {
    id: "military",
    icon: GraduationCap,
    title: "Military & Veteran Benefits",
    stat: "$250",
    statLabel: "/credit",
    summary: "Reduced tuition and waived fees for service members",
    details: [
      "Liberty Grant: $250/credit undergrad, $350/credit master's — plus waived tech, materials, and graduation fees.",
      "Patriot Grant: $450/credit for veterans, spouses, and dependents.",
      "Accepts GI Bill, Tuition Assistance, MyCAA, and Yellow Ribbon benefits.",
    ],
  },
  {
    id: "employer",
    icon: Briefcase,
    title: "Employer Tuition Programs",
    stat: "1,500+",
    statLabel: "partners",
    summary:
      "Many employers will pay part or all of your tuition — we'll help you find out.",
    details: [
      "Partners include T-Mobile, Walgreens, USPS, Edward Jones, J.B. Hunt, and more",
      "Many partners offer full tuition reimbursement — some students pay $0 out of pocket",
      "Ask HR or a UAGC advisor if your employer participates, even if not listed.",
      "Community organizations and workforce boards can also connect their participants to these benefits",
    ],
  },
  {
    id: "scholarships",
    icon: BadgePercent,
    title: "UAGC Scholarships",
    stat: "$0",
    statLabel: "to repay",
    summary: "Free money you never pay back",
    details: [
      "Every UAGC student gets access to a platform matching you with external scholarship opportunities.",
      "Search databases like StudentAid.gov, Fastweb, and Scholarship America — thousands of awards.",
      "Legitimate scholarships never charge an application fee or guarantee awards.",
    ],
  },
  {
    id: "transfer",
    icon: DollarSign,
    title: "Transfer Credits Save Money",
    stat: "41.5",
    statLabel: "avg credits",
    summary: "Bring credits you've already earned",
    details: [
      "No cap on approved bachelor's transfer credits from any regionally accredited institution.",
      "Academic partnerships (Maricopa, Dallas College, Phi Theta Kappa) offer up to $4,950/year in savings.",
      "Request a free unofficial pre-evaluation before you enroll.",
    ],
  },
  {
    id: "zero-start",
    icon: Heart,
    title: "$0 to Get Started",
    stat: "$0",
    statLabel: "application fee",
    summary:
      "No application fee, no entrance exams, no surprise costs upfront.",
    details: [
      "$0 application fee — explore your options without financial risk",
      "No SAT, ACT, GRE, or GMAT required",
      "Flexible payment plans available for any out-of-pocket costs",
    ],
  },
];

export const WAYS_TO_SAVE_LEAD_STAT = {
  value: "86%",
  headline: "of UAGC students receive financial aid",
  qualifier: "2023–2024 IPEDS Student Financial Aid Survey",
} as const;
