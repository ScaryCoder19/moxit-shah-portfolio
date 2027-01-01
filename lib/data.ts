export type Site = {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  description: string;
  location: string;
  availability: string;
  email: string;
  github: string;
  linkedin?: string;
  resume?: string;
  photo?: string;
};

export type NavItem = {
  href: string;
  label: string;
};

export type CaseStudy = {
  /** Report pages shipped in the Power BI deliverable. */
  pages: string[];
  question?: string;
  data?: string;
  model?: string;
  findings?: string[];
  decisions?: string[];
};

export type Project = {
  slug: string;
  name: string;
  kind: "Data analytics" | "Web development";
  problem: string;
  features?: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  source?: string;
  live?: string;
};

export type Role = {
  role: string;
  organisation: string;
  period?: string;
  summary?: string;
  highlights?: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

/**
 * Single source of truth for the site.
 * Optional fields are omitted from the UI until real material is supplied.
 */
export const site: Site = {
  name: "Moxit Shah",
  initials: "MS",
  role: "Data Analyst / BI & Web Developer",
  tagline: "I build the interface. I read the numbers.",
  description:
    "Portfolio of Moxit Shah — Data Analyst / BI candidate with web development skills. Power BI, DAX, data visualisation, and browser-based tools.",
  location: "Vasad, Gujarat, India",
  availability: "Open to internships and full-time roles",
  // TODO: Use a name-based address for recruiter-facing contact.
  email: "scarycoder19@gmail.com",
  github: "https://github.com/ScaryCoder19",
  // TODO: Add your LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-handle".
  linkedin: undefined,
  // Copy of D:\Moxit_Shah_Resume.pdf — replace with your latest tailored résumé.
  resume: "/resume.pdf",
  // TODO: Add a headshot to public/photo.jpg and set photo: "/photo.jpg".
  photo: undefined,
};

/** Set NEXT_PUBLIC_SITE_URL (e.g. https://yourdomain.com) when deploying. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const navItems: NavItem[] = [
  { href: "/#overview", label: "Overview" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export const olistCaseStudy: CaseStudy = {
  pages: ["Business Overview", "Delivery & Reviews", "Sellers & Customers"],
  data: "Public Olist e-commerce dataset",
  // TODO: Add only material you can verify: question, model/DAX, findings, decisions.
};

export const featuredProject: Project = {
  slug: "olist-command-center",
  name: "Olist Command Center",
  kind: "Data analytics",
  problem:
    "The public Olist e-commerce dataset covers orders, delivery, reviews, sellers and customers separately, so the full picture is hard to read from raw tables.",
  stack: ["Power BI", "DAX", "Data visualisation"],
  source: `${site.github}/PowerBI`,
  // TODO: Add a screenshot to public/olist.png and set image: "/olist.png" / imageAlt.
};

export const projects: Project[] = [
  {
    slug: "expense-ledger",
    name: "Expense Ledger",
    kind: "Web development",
    problem:
      "A plain list of transactions makes it difficult to see how income and spending break down over time.",
    features: [
      "Income, expense and balance totals",
      "Category and yearly activity charts",
      "Daily-to-all-time period filters",
      "Excel and PDF balance-sheet export",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/ledger.png",
    imageAlt: "Expense Ledger dashboard showing income, expenses, category chart, and export controls",
    source: `${site.github}/Expense-Ledger`,
  },
  {
    slug: "local-music-player",
    name: "Local Music Player",
    kind: "Web development",
    problem:
      "Playing your own audio files usually means uploading them to a service or signing in to an account.",
    features: [
      "Reads local audio files and folders directly",
      "Playlist, play, skip, shuffle, repeat and volume controls",
      "No uploads or accounts",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/player.png",
    imageAlt: "Local Music Player interface with vinyl artwork, playback controls, and an empty tracklist",
    source: `${site.github}/SAM-AI-TECH-TASK-Local-Music-Player`,
  },
];

export const roles: Role[] = [
  {
    role: "Web Development Intern",
    organisation: "SAM AI Technologies",
    summary: "Built and delivered Expense Ledger and Local Music Player as internship projects.",
  },
  {
    role: "Promotion Zonal Head",
    organisation: "Prakarsh 2026",
    period: "2026",
    summary: "Led a promotion team of more than 50 people for campus outreach.",
  },
  {
    role: "Promotion Team Lead",
    organisation: "Prakarsh 2024",
    period: "2024",
    summary: "Led a campus promotion team for the annual festival.",
  },
];

export const education: Role[] = [
  {
    role: "Bachelor of Engineering",
    organisation: "SVIT Vasad · Gujarat Technological University",
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Analytics & BI", items: ["Power BI", "DAX", "Data visualisation"] },
  { title: "Web", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Tools", items: ["Git", "GitHub"] },
];

export const highlights = [
  { value: "50+", label: "people led during Prakarsh 2026 outreach" },
  { value: String(projects.length + 1), label: "selected projects across web and analytics" },
];
