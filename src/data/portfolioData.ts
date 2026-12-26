export interface HighlightMetric {
  value: string;
  label: string;
}

export interface ExpertiseItem {
  index: string;
  title: string;
  description: string;
  icon: 'mousePointerClick' | 'trendingUp' | 'barChart3' | 'penLine' | 'shoppingBag' | 'heartHandshake';
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  accent?: boolean;
  progress?: {
    basePercent: number;
    liftPercent: number;
  };
}

export interface EvidenceScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  numberLabel: string;
  roleLabel: string;
  title: string;
  summary: string;
  primaryBadge?: boolean;
  keyResults?: CaseStudyMetric[];
  evidence?: {
    kicker: string;
    heading: string;
    description: string;
    matchedMetrics: { value: string; label: string; accent?: boolean }[];
    screenshots: EvidenceScreenshot[];
  };
  responsibilities: string[];
  defaultOpen?: boolean;
}

export interface ExperienceRole {
  status: string;
  isCurrent?: boolean;
  period: string;
  title: string;
  company: string;
  responsibilities: string[];
}

export interface ToolCategory {
  title: string;
  icon: 'megaphone' | 'lineChart' | 'store' | 'layers' | 'sparkles';
  tools: string[];
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Jarif Khan',
  roleLine: 'Jarif Khan — Performance Marketer | Meta Ads & Growth Marketing',
  kicker: 'Performance Marketer · Meta Ads & Growth',
  heroHeadline: 'I Turn Meta Ad Spend Into Measurable E-commerce Growth.',
  heroBio:
    "I'm Jarif Khan, a performance marketer specializing in Meta Ads, campaign optimization, and conversion tracking. I combine data-driven media buying, creative testing, and analytics to help e-commerce brands acquire customers and improve marketing performance.",
  consultantLabel: 'Jarif Khan — Meta Ads & Growth',
  location: 'Dhaka, Bangladesh',
  email: 'jarifbinwali@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/jarifbinwali',
  linkedinDisplay: 'linkedin.com/in/jarifbinwali',
  whatsappNumber: '01804195060',
  whatsappTel: '+8801804195060',
  whatsappUrl: 'https://wa.me/8801804195060',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCd5-9WSVIFpxA0uTz82LFs7abZsc3zdUbTba9BgbJ--8DqR7ffBnV9AoKlUIr4YdW1UwSceLvTWcW0gWRu4UlG2pPFhpMk7OOjWsmjGy5UeG1ARPKW15w_a-IWuDtJmoL_NxglL8IFOftOKAhURbKdDYSMH401pdlwtnVofSnC4Ait8YmxZ5Wi8wc7_GYkvidYE-avNe21kQHkEpCztFDMaDbQlcwnEHfUtb3teSsAVrzvXQJxtD7u_w',
};

export const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#expertise', id: 'expertise', label: 'Expertise' },
  { href: '#case-studies', id: 'case-studies', label: 'Case Studies' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const;

export const PERFORMANCE_HIGHLIGHTS: HighlightMetric[] = [
  { value: 'BDT 5.6L+', label: 'Meta Ads Spend Managed' },
  { value: '480+', label: 'Meta-Attributed Purchases' },
  { value: '4.8x–5.6x', label: 'Best-Performing Campaign ROAS' },
  { value: '18% → 34%', label: 'Repeat Purchase Rate Improvement' },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    index: '01',
    title: 'Meta Ads & Media Buying',
    description:
      'Campaign planning, ABO/CBO structures, audience targeting, budget allocation, retargeting, catalog ads, and creative testing.',
    icon: 'mousePointerClick',
  },
  {
    index: '02',
    title: 'Growth Marketing',
    description:
      'Customer acquisition, growth opportunities, funnel optimization, and sustainable marketing strategies.',
    icon: 'trendingUp',
  },
  {
    index: '03',
    title: 'Conversion Tracking & Analytics',
    description:
      'Meta Pixel, Conversions API, server-side tracking, Google Tag Manager, GA4, and event tracking.',
    icon: 'barChart3',
  },
  {
    index: '04',
    title: 'Creative Strategy',
    description:
      'ICP-based audience research, content planning, ad copywriting, creative briefs, and video scripting.',
    icon: 'penLine',
  },
  {
    index: '05',
    title: 'E-commerce Optimization',
    description:
      'WooCommerce, Elementor, SEO-friendly product naming, conversion-focused product descriptions, and customer journey optimization.',
    icon: 'shoppingBag',
  },
  {
    index: '06',
    title: 'Customer Retention',
    description:
      'Customer segmentation, WhatsApp Business, SMS, telesales, and repeat-purchase strategies.',
    icon: 'heartHandshake',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'luxury-bedding',
    numberLabel: 'CASE STUDY 01',
    roleLabel: 'Digital Marketing Executive',
    title: 'Luxury Bedding & Home Textile',
    summary:
      'End-to-end Meta Ads acquisition, conversion tracking, and WooCommerce product page optimization driving consistent daily e-commerce revenue.',
    primaryBadge: true,
    defaultOpen: true,
    keyResults: [
      { value: 'BDT 5.6L+', label: 'Meta Ads spend managed' },
      { value: '480', label: 'Meta-attributed purchases' },
      { value: '4.8x–5.6x', label: 'Best-performing campaign ROAS', accent: true },
      { value: 'BDT 70K–100K', label: 'Daily confirmed sales contribution' },
    ],
    evidence: {
      kicker: 'Meta-Attributed Results',
      heading: 'Campaign Performance Evidence',
      description:
        'Selected Meta Ads Manager screenshots demonstrating actual campaign performance and purchase results.',
      matchedMetrics: [
        { value: '41', label: 'Website Purchases' },
        { value: 'BDT 253,392', label: 'Purchase Conversion Value' },
        { value: '5.50x', label: 'Results ROAS', accent: true },
        { value: 'BDT 1,124.27', label: 'Cost Per Purchase' },
        { value: 'BDT 46,095.04', label: 'Amount Spent' },
      ],
      screenshots: [
        {
          src: '/assets/aistudio/Untitled_Design_aabfad05.jpg',
          alt: 'Meta Ads Manager campaign performance breakdown showing 41 website purchases, BDT 253,392.00 results value, 5.50 ROAS, BDT 1,124.27 cost per result, and BDT 46,095.04 amount spent',
          title: 'Campaign Performance Breakdown',
          caption:
            'Meta-attributed purchase results, purchase conversion value, ROAS, cost per purchase, and advertising spend.',
        },
        {
          src: '/assets/aistudio/1.1_78cf5753.jpg',
          alt: 'Meta Ads Manager performance overview showing 41 website purchases, BDT 1,124.27 per purchase, and BDT 46,095.04 amount spent',
          title: 'Purchase Performance Overview',
          caption:
            '41 website purchases, BDT 1,124.27 cost per purchase, and BDT 46,095.04 in advertising spend.',
        },
      ],
    },
    responsibilities: [
      'Meta Ads campaign planning and optimization.',
      'ABO/CBO campaign structures.',
      'Audience targeting and retargeting.',
      'Creative testing and budget allocation.',
      'Conversion tracking implementation.',
      'E-commerce product page optimization.',
      'SEO-friendly product naming and sales-focused copywriting.',
    ],
  },
  {
    id: 'organic-food',
    numberLabel: 'CASE STUDY 02',
    roleLabel: 'Growth Marketing Executive',
    title: 'Organic Food & FMCG',
    summary:
      'Locality-targeted Meta Ads paired with WhatsApp Business segmentation to turn initial messaging inquiries into repeat household orders.',
    primaryBadge: true,
    defaultOpen: false,
    keyResults: [
      { value: '300,000+', label: 'People reached through Meta Ads' },
      { value: '3,600+', label: 'Messaging conversations generated' },
      {
        value: '18% → 34%',
        label: 'Repeat purchase rate lift',
        accent: true,
        progress: { basePercent: 18, liftPercent: 16 },
      },
    ],
    responsibilities: [
      'Meta Ads management.',
      'Multi-channel customer retention program.',
      'WhatsApp Business marketing.',
      'Customer segmentation.',
      'Locality-based targeting dashboard.',
      'Ad copy and content planning.',
    ],
  },
  {
    id: 'clothing-education',
    numberLabel: 'CASE STUDY 03',
    roleLabel: 'Freelance Marketing',
    title: 'Clothing & Education',
    summary:
      'Foundational paid social setup, audience research, and structured content planning for small clothing brands and coaching centers.',
    primaryBadge: false,
    defaultOpen: false,
    responsibilities: [
      'Meta Ads setup.',
      'Audience research.',
      'Campaign support.',
      'Social media content planning.',
    ],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    status: 'Current Role',
    isCurrent: true,
    period: 'Present',
    title: 'Digital Marketing Executive',
    company: 'Luxury Bedding & Home Textile Brand',
    responsibilities: [
      'Paid advertising campaign management.',
      'E-commerce growth and optimization.',
      'Content strategy and copywriting.',
      'Product page optimization.',
      'Conversion tracking and analytics.',
      'Meta Pixel, CAPI, GTM, and GA4 implementation.',
    ],
  },
  {
    status: 'Previous Role',
    isCurrent: false,
    period: 'July 2026 – September 2026',
    title: 'Growth Marketing Executive',
    company: 'Organic Food Brand',
    responsibilities: [
      'Meta Ads campaign management.',
      'Customer retention strategy.',
      'WhatsApp Business marketing.',
      'Local targeting and customer segmentation.',
      'Content and campaign planning.',
    ],
  },
  {
    status: 'Earlier Experience',
    isCurrent: false,
    period: 'Before July 2026',
    title: 'Freelance Marketing',
    company: 'Small Businesses — Clothing & Coaching Centers',
    responsibilities: ['Meta Ads setup.', 'Audience research.', 'Content support.'],
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    title: 'Paid Media',
    icon: 'megaphone',
    tools: ['Meta Ads Manager', 'Meta Business Suite'],
  },
  {
    title: 'Analytics & Tracking',
    icon: 'lineChart',
    tools: ['Google Tag Manager', 'Google Analytics 4', 'Meta Pixel', 'Conversions API'],
  },
  {
    title: 'E-commerce',
    icon: 'store',
    tools: ['WooCommerce', 'Elementor'],
  },
  {
    title: 'Productivity & Creative',
    icon: 'layers',
    tools: ['Google Sheets', 'Google Docs', 'Canva'],
  },
  {
    title: 'AI-Assisted Workflow',
    icon: 'sparkles',
    tools: ['ChatGPT', 'Claude', 'Google Stitch', 'Google Antigravity'],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: 'STEP 01',
    title: 'Research & Understand',
    description:
      'Understand the business, audience, product, customer behavior, and market positioning.',
  },
  {
    step: 'STEP 02',
    title: 'Strategize & Build',
    description:
      'Develop campaign structures, audience strategies, creative directions, and tracking systems.',
  },
  {
    step: 'STEP 03',
    title: 'Launch & Optimize',
    description:
      'Monitor campaign performance, test creatives, manage budgets, and optimize based on data.',
  },
  {
    step: 'STEP 04',
    title: 'Analyze & Improve',
    description:
      'Evaluate ROAS, CPA, CTR, conversion performance, and customer retention opportunities.',
  },
];

export function generateCvSummaryText(): string {
  const lines = [
    'JARIF KHAN',
    'Performance Marketer | Meta Ads & Growth Marketing',
    `Location: ${PORTFOLIO_PROFILE.location}`,
    `Email: ${PORTFOLIO_PROFILE.email}`,
    `LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl}`,
    `WhatsApp / Phone: ${PORTFOLIO_PROFILE.whatsappTel}`,
    '',
    'PROFILE',
    PORTFOLIO_PROFILE.heroBio,
    '',
    'KEY HIGHLIGHTS',
    ...PERFORMANCE_HIGHLIGHTS.map((h) => `- ${h.value} ${h.label}`),
    '',
    'CORE EXPERTISE',
    ...EXPERTISE_ITEMS.map((e) => `- ${e.title}: ${e.description}`),
    '',
    'EXPERIENCE',
    ...EXPERIENCE_ROLES.flatMap((role) => [
      `${role.title} — ${role.company} (${role.period})`,
      ...role.responsibilities.map((r) => `  * ${r}`),
      '',
    ]),
    'TOOLS & STACK',
    ...TOOL_CATEGORIES.map((cat) => `- ${cat.title}: ${cat.tools.join(', ')}`),
  ];
  return lines.join('\n');
}
