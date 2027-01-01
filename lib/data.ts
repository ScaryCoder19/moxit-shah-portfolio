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

export type Project = {
  slug: string;
  name: string;
  kind: "Data analytics" | "Web development";
  summary: string;
  highlights: string[];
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
  summary: string;
  highlights?: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

/**
 * The single source of truth for the site.
 * Replace the TODO fields with your real details before publishing.
 */
export const site: Site = {
  name: "Moxit Shah",
  initials: "MS",
  role: "Web Developer & Data Analyst",
  tagline: "I build the interface. I read the numbers.",
  description:
    "Portfolio of Moxit Shah — web development and data analytics projects, experience, and skills.",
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
  { href: "#overview", label: "Overview" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const highlights = [
  { value: "50+", label: "people led during Prakarsh 2026 outreach" },
  { value: "3", label: "shipped projects across web and analytics" },
  { value: "Open", label: "to internships and full-time roles" },
];

export const projects: Project[] = [
  {
    slug: "olist-command-center",
    name: "Olist Command Center",
    kind: "Data analytics",
    summary:
      "A three-page Power BI report built on the public Olist e-commerce dataset, connecting business performance, delivery and reviews, and seller and customer analysis.",
    highlights: [
      "Business overview, delivery and reviews, and sellers and customers pages",
      "Interactive KPIs and breakdowns for exploring the full order lifecycle",
    ],
    stack: ["Power BI", "DAX", "Data visualisation"],
    source: `${site.github}/PowerBI`,
    // TODO: Add a screenshot to public/olist.png and set image: "/olist.png" / imageAlt.
  },
  {
    slug: "expense-ledger",
    name: "Expense Ledger",
    kind: "Web development",
    summary:
      "A browser-based cash book with category and activity charts, period filters, and Excel and PDF export.",
    highlights: [
      "Income, expense, and balance summaries with daily-to-all-time filters",
      "Category pie chart and yearly activity chart",
      "One-click Excel and PDF balance-sheet export",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Excel / PDF export"],
    image: "/ledger.png",
    imageAlt: "Expense Ledger dashboard showing income, expenses, category chart, and export controls",
    source: `${site.github}/Expense-Ledger`,
  },
  {
    slug: "local-music-player",
    name: "Local Music Player",
    kind: "Web development",
    summary:
      "A browser music player for local audio files and folders — no uploads, accounts, or server storage.",
    highlights: [
      "Add local files or folders, or drop tracks onto the playlist",
      "Play, skip, shuffle, repeat, and volume controls",
      "Everything stays on the user's device",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Browser file APIs"],
    image: "/player.png",
    imageAlt: "Local Music Player interface with vinyl artwork, playback controls, and an empty tracklist",
    source: `${site.github}/SAM-AI-TECH-TASK-Local-Music-Player`,
  },
];

export const roles: Role[] = [
  {
    role: "Web Development Intern",
    organisation: "SAM AI Technologies",
    summary: "Built and delivered two browser-based tools as internship projects.",
    highlights: [
      "Expense Ledger — charts, filters, and Excel/PDF export",
      "Local Music Player — local file and folder playback with no uploads",
    ],
  },
  {
    role: "Promotion Zonal Head",
    organisation: "Prakarsh 2026",
    period: "2026",
    summary: "Led campus outreach for the annual festival.",
    highlights: ["Managed a promotion team of more than 50 people"],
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
    summary: "Engineering undergraduate in Vasad, Gujarat.",
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Analytics", items: ["Power BI", "DAX", "Data visualisation"] },
  { title: "Web", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Workflow", items: ["Git", "GitHub"] },
];
