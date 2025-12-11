import { Calculator, FileText, BarChart3, Scale, Briefcase, ShieldCheck } from 'lucide-react';
import { ServiceItem, TeamMember, Testimonial } from './types';

export const FIRM_NAME = "L M Sundesha And Associates";
export const ADDRESS = "123 Business Park, MG Road, Mumbai, Maharashtra 400001";
export const PHONE = "+91 98765 43210";
export const EMAIL = "contact@lmsundesha.com";

export const SERVICES: ServiceItem[] = [
  {
    id: "audit-assurance",
    title: "Audit & Assurance",
    description: "Statutory audits, internal audits, and tax audits ensuring compliance and financial accuracy for your business.",
    icon: ShieldCheck,
    fullDescription: "In an increasingly complex regulatory environment, our Audit & Assurance services provide the clarity and confidence your stakeholders need. We go beyond mere compliance to identify opportunities for improving business efficiency and controls. Our risk-based audit approach ensures that we focus on areas most critical to your financial health.",
    features: [
      {
        title: "Statutory Audit under Companies Act, 2013",
        description: "Comprehensive examination of financial records to ensure they present a true and fair view of the company's financial position in accordance with the Companies Act, 2013 and accounting standards."
      },
      {
        title: "Tax Audit under Income Tax Act, 1961",
        description: "Detailed verification of books of accounts for businesses and professionals to ensure compliance with Income Tax laws, certifying proper maintenance of records and accurate reporting of income."
      },
      {
        title: "Internal & Management Audits",
        description: "Systematic evaluation of internal controls, risk management, and governance processes to improve operational efficiency and mitigate financial risks."
      },
      {
        title: "Stock & Receivables Audit",
        description: "Physical verification and valuation of inventory and audit of receivables to ensure the accuracy of current assets reported in financial statements."
      },
      {
        title: "Bank Branch & Concurrent Audits",
        description: "Specialized audit services for banking institutions, covering branch operations, FOREX, and concurrent monitoring of transactions to ensure regulatory compliance."
      },
      {
        title: "Information Systems Audit (DISA)",
        description: "Review of IT infrastructure and data systems to ensure data integrity, security, and compliance with information technology standards and regulations."
      }
    ]
  },
  {
    id: "taxation",
    title: "Taxation Services",
    description: "Comprehensive direct and indirect tax planning, filing, and representation before tax authorities.",
    icon: Calculator,
    fullDescription: "We provide holistic tax advisory services aimed at optimizing your tax position while ensuring full compliance with the evolving tax laws. Our team of experts assists individuals and corporates in navigating the intricacies of direct taxation, from planning and filing to representation before tax authorities.",
    features: [
      {
        title: "Corporate & Personal Tax Planning",
        description: "Strategic tax planning services designed to minimize liability within the legal framework for both corporations and high-net-worth individuals."
      },
      {
        title: "Income Tax Return Filing & Compliance",
        description: "Timely preparation and filing of Income Tax Returns (ITR) for all types of assessees, ensuring accuracy and adherence to deadlines."
      },
      {
        title: "Transfer Pricing Studies & Documentation",
        description: "Analysis of cross-border transactions between related parties to ensure compliance with arm's length pricing principles and preparation of mandatory transfer pricing documentation."
      },
      {
        title: "Representation before Tax Authorities",
        description: "Expert representation in scrutiny assessments, appeals before CIT(Appeals), and Income Tax Appellate Tribunal (ITAT) to resolve tax disputes effectively."
      },
      {
        title: "International Taxation & DTAA Advisory",
        description: "Advisory services on cross-border taxation issues, withholding taxes, and claiming benefits under Double Taxation Avoidance Agreements (DTAA)."
      },
      {
        title: "TDS Compliance & Returns",
        description: "End-to-end management of Tax Deducted at Source (TDS) obligations, including calculation, payment, and filing of quarterly TDS returns."
      }
    ]
  },
  {
    id: "gst-compliance",
    title: "GST Compliance",
    description: "End-to-end GST registration, return filing, reconciliation, and advisory services.",
    icon: FileText,
    fullDescription: "The Goods and Services Tax (GST) regime requires precise compliance and timely filing. We offer end-to-end GST solutions to ensure your business remains compliant and avoids penalties. Our services cover everything from initial registration to handling complex litigation matters.",
    features: [
      {
        title: "GST Registration & Migration Services",
        description: "Assistance with obtaining new GST registration for businesses and managing migration from previous tax regimes."
      },
      {
        title: "Monthly/Quarterly GSTR Filing",
        description: "Preparation and filing of GSTR-1, GSTR-3B, and other periodic returns to ensure uninterrupted compliance and input tax credit flow."
      },
      {
        title: "Annual Return (GSTR-9) & Reconciliation (GSTR-9C)",
        description: "Compilation and filing of annual returns and reconciliation statements, certifying the correctness of turnover and tax paid."
      },
      {
        title: "GST Advisory on Rates & HSN Classifications",
        description: "Expert opinion on the applicability of tax rates, exemptions, and correct HSN/SAC classification for your specific goods and services."
      },
      {
        title: "GST Refund Assistance",
        description: "End-to-end support in filing and processing GST refund claims for exporters, inverted duty structures, and excess payments."
      },
      {
        title: "Litigation Support & Representation",
        description: "Handling GST notices, drafting replies, and representing clients before adjudicating authorities and appellate tribunals."
      }
    ]
  },
  {
    id: "corporate-law",
    title: "Corporate Law",
    description: "Company incorporation, ROC compliances, annual filing, and secretarial services.",
    icon: Scale,
    fullDescription: "We assist entrepreneurs and established businesses in navigating the legal framework of the Companies Act, 2013. Our corporate law services ensure that your entity is structured correctly and remains compliant with all Registrar of Companies (ROC) requirements throughout its lifecycle.",
    features: [
      {
        title: "Company (Pvt Ltd/Public Ltd) & LLP Incorporation",
        description: "Complete guidance and processing for incorporating various types of entities including Private Limited, Public Limited companies, One Person Companies (OPC), and LLPs."
      },
      {
        title: "Annual ROC Filing (AOC-4, MGT-7)",
        description: "Timely filing of financial statements (Form AOC-4) and annual returns (Form MGT-7) with the Registrar of Companies to maintain active status."
      },
      {
        title: "Maintenance of Statutory Registers & Minutes",
        description: "Drafting and updating of statutory registers, minutes of Board Meetings, and General Meetings as required under the Companies Act."
      },
      {
        title: "Director Identification Number (DIN) Services",
        description: "Assistance with application, allotment, and KYC compliance for Director Identification Numbers (DIN) and Digital Signature Certificates (DSC)."
      },
      {
        title: "Secretarial Services for Board Meetings",
        description: "Professional support in convening and conducting Board and General Meetings, including agenda preparation and drafting resolutions."
      },
      {
        title: "Winding Up & Strike Off Services",
        description: "Legal and procedural support for closing down companies or striking off names of defunct companies from the ROC register."
      }
    ]
  },
  {
    id: "financial-advisory",
    title: "Financial Advisory",
    description: "Strategic financial planning, project financing, and investment advisory for sustainable growth.",
    icon: BarChart3,
    fullDescription: "Our Financial Advisory practice helps you make informed decisions to drive growth and profitability. Whether you are looking for funding, planning an expansion, or need to restructure your finances, we provide data-driven insights and strategic guidance tailored to your goals.",
    features: [
      {
        title: "Project Financing & Loan Syndication",
        description: "Preparation of detailed project reports and assistance in syndicating term loans and working capital limits from banks and financial institutions."
      },
      {
        title: "Capital Structure Optimization",
        description: "Advisory on the optimal mix of debt and equity to minimize the cost of capital and maximize shareholder value."
      },
      {
        title: "Business Valuation Services",
        description: "Independent valuation of businesses, shares, and intangibles for mergers, acquisitions, regulatory compliance, or internal assessment."
      },
      {
        title: "Financial Due Diligence",
        description: "Comprehensive investigation of financial affairs for potential investors or acquirers to identify risks and validate assumptions."
      },
      {
        title: "Investment Planning & Wealth Management",
        description: "Personalized financial planning and investment strategies to help individuals and corporates grow and protect their wealth."
      },
      {
        title: "Cash Flow Management Strategies",
        description: "Analysis and optimization of working capital cycles and cash flow management to ensure liquidity and operational stability."
      }
    ]
  },
  {
    id: "business-consulting",
    title: "Business Consulting",
    description: "Startup registration, MSME consulting, and business process optimization strategies.",
    icon: Briefcase,
    fullDescription: "We partner with startups and MSMEs to build robust business foundations. From selecting the right entity type to optimizing operational processes, our consulting services are designed to foster sustainable business growth and efficiency.",
    features: [
      {
        title: "Startup India Registration & Benefits",
        description: "Guidance on registration under the Startup India scheme and assistance in availing tax exemptions and other associated benefits."
      },
      {
        title: "MSME / Udyam Registration",
        description: "Registration of enterprises under Udyam and advisory on various government schemes and subsidies available for MSMEs."
      },
      {
        title: "Business Process Re-engineering",
        description: "Analyzing existing business workflows and redesigning processes to improve productivity, reduce costs, and enhance quality."
      },
      {
        title: "Standard Operating Procedures (SOP) Development",
        description: "Development and documentation of Standard Operating Procedures to ensure consistency, compliance, and efficiency in business operations."
      },
      {
        title: "Strategic Business Planning",
        description: "Assistance in formulating long-term business strategies, setting goals, and developing roadmaps for sustainable growth."
      },
      {
        title: "Regulatory Approvals & Licenses",
        description: "Support in obtaining necessary trade licenses, shop & establishment registrations, and other regulatory approvals required for business operations."
      }
    ]
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "L M Sundesha",
    role: "Founder & Senior Partner",
    qualification: "FCA, DISA",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    name: "Rajesh Kumar",
    role: "Partner - Audit",
    qualification: "FCA, B.Com",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    name: "Priya Sharma",
    role: "Partner - Taxation",
    qualification: "ACA, LLB",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "L M Sundesha And Associates provided exceptional guidance during our company's restructuring. Their deep understanding of corporate law and taxation saved us significant resources.",
    author: "Vikram Mehta",
    company: "Mehta Exports Ltd."
  },
  {
    text: "We have been using their audit services for over 5 years. The team is professional, thorough, and always delivers on time. Highly recommended for their integrity.",
    author: "Sarah Jenkins",
    company: "Global Tech Solutions"
  },
  {
    text: "Their advice on GST compliance was invaluable for our startup. They simplified complex regulations and helped us focus on growing our business.",
    author: "Rahul Gupta",
    company: "Innovate Retail"
  }
];