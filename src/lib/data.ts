export const site = {
  name: "Shah Hussain",
  fullName: "Shah Hussain Hamdani",
  title: "Shah Hussain | Freelance web developer in Lahore",
  description:
    "I build modern, fast websites and web apps for businesses. Custom development, redesigns, landing pages and AI tools, from Lahore to anywhere.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is connected.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shahdeveloper.vercel.app",
  email: "shahussainbadshah786@gmail.com",
  phone: "+92 335 4383511",
  whatsapp: "923354383511",
  github: "https://github.com/SHAH7766",
  linkedin: "https://www.linkedin.com/in/shah-hussain-hamdani/",
  resume: "/Shah-Hussain-Resume.pdf",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type Category = "Business websites" | "Food and shops" | "Apps and AI";

export type Project = {
  id: string;
  title: string;
  category: Category;
  text: string;
  tech: string[];
  live?: string;
  code?: string;
  /** A design made for show, not commissioned work. */
  concept?: boolean;
};

const gh = (repo: string) => `https://github.com/SHAH7766/${repo}`;

export const projects: Project[] = [
  {
    id: "momina",
    title: "Dr Momina Dental",
    category: "Business websites",
    text: "A calm, modern website for a dental clinic, with services, a gallery, common questions and appointment booking.",
    tech: ["React", "Vite"],
    live: "https://dental-website-zbpl.vercel.app",
    code: gh("Dental_Website"),
    concept: true,
  },
  {
    id: "proconnect",
    title: "ProConnect",
    category: "Apps and AI",
    text: "A marketplace where people find and book plumbers, electricians and other local professionals. Includes the customer app, the API and an admin dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://proconnect-snowy.vercel.app",
    code: gh("ProConnect_Deployed_Branch"),
  },
  {
    id: "navelle",
    title: "Navelle Salon",
    category: "Business websites",
    text: "A website for a women's beauty salon in Lahore, with bridal packages, a gallery and WhatsApp booking.",
    tech: ["Next.js", "TypeScript"],
    live: "/demo/navelle",
    concept: true,
  },
  {
    id: "lasani",
    title: "Lasani Burger & BBQ",
    category: "Food and shops",
    text: "A restaurant website for Shahdara, Lahore. Visitors search the menu, fill a cart and send the order on WhatsApp.",
    tech: ["React", "TypeScript", "Zustand"],
    live: "https://lasaniburger.vercel.app",
    code: gh("Lasani-burger"),
    concept: true,
  },
  {
    id: "hospital",
    title: "Hospital AI assistant",
    category: "Apps and AI",
    text: "A chat assistant that answers patient and staff questions using only the hospital's own documents.",
    tech: ["React", "n8n", "Qdrant", "Gemini", "Groq"],
    code: gh("Hospital_Management_System_RAG-based"),
  },
  {
    id: "zaribelle",
    title: "Zaribelle Bridal Salon",
    category: "Business websites",
    text: "A bridal salon website for Lahore, in English and Urdu, with packages, a gallery and WhatsApp booking.",
    tech: ["React", "Vite", "Tailwind CSS"],
    live: "/demo/zaribelle",
    concept: true,
  },
  {
    id: "yumpum",
    title: "YuM PuM",
    category: "Food and shops",
    text: "A fast food and BBQ website with a cart, a live open or closed badge, dark mode and an Urdu version.",
    tech: ["React", "GSAP", "Tailwind CSS"],
    live: "https://yumpum-bice.vercel.app",
    code: gh("yumpum"),
    concept: true,
  },
  {
    id: "summarizer",
    title: "Snapy Summarizer",
    category: "Apps and AI",
    text: "Upload a PDF and get an AI summary of it by email.",
    tech: ["React", "Vite", "AI"],
    live: "https://ai-document-pdf-summarizer.vercel.app",
    code: gh("AI_Document_PDF_Summarizer"),
  },
  {
    id: "ivorelle",
    title: "Ivorelle",
    category: "Business websites",
    text: "A beauty salon website in warm ivory and espresso, with a filterable service menu, a photo gallery and appointment requests.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    live: "/demo/ivorelle",
    concept: true,
  },
  {
    id: "feeder",
    title: "110 Baby Feeder",
    category: "Food and shops",
    text: "An online shop design for baby feeders, with quick product views, a cart and dark mode.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://110fabyfeeder.vercel.app",
    code: gh("110-Baby-Feeder"),
  },
  {
    id: "orderkaro",
    title: "OrderKaro",
    category: "Apps and AI",
    text: "A local delivery app interface, with shopping and checkout for customers and a separate area for drivers.",
    tech: ["Next.js", "Redux Toolkit"],
    live: "https://order-karo-black.vercel.app",
    code: gh("OrderKaro"),
  },
  {
    id: "storynex",
    title: "StoryNex",
    category: "Business websites",
    text: "A multi-page website for a video content studio, with a portfolio, services and pricing.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://storynex.vercel.app",
    code: gh("StoryNex"),
  },
  {
    id: "tavani",
    title: "Tavani",
    category: "Food and shops",
    text: "A restaurant website with a menu, table reservations and an order basket.",
    tech: ["React", "Tailwind CSS"],
    live: "https://tavani-umber.vercel.app",
    code: gh("Tavani"),
  },
  {
    id: "zenthic",
    title: "Zenthic",
    category: "Business websites",
    text: "A landing page for a marketing and AI automation agency, with a two-step trial sign-up form.",
    tech: ["React", "Tailwind CSS"],
    live: "https://main-website-ten-chi.vercel.app",
    code: gh("Main_Website"),
  },
];

/** The projects shown on the home page, in order. Every point was checked against the real site or its code. */
export const showcase: { id: string; points: string[] }[] = [
  {
    id: "momina",
    points: ["Before and after pictures you can slide to compare", "An appointment form, plus WhatsApp chat", "Common questions answered before the first visit"],
  },
  {
    id: "proconnect",
    points: ["AI suggests the right professional for the job", "Booking, chat and notifications in one place", "Online payment through Safepay, then a review", "A separate dashboard for admins"],
  },
  {
    id: "lasani",
    points: ["A menu sorted by category", "A cart with a running total", "The finished order opens in WhatsApp, ready to send"],
  },
  {
    id: "navelle",
    points: ["Booking in four steps: service, stylist, time, details", "Bridal packages with clear prices", "Ten pages you can click through"],
  },
];

/** Screens in the hero ring. The part before the dash is the project a click goes to. */
export const ringIds = [
  "momina", "proconnect", "lasani", "navelle", "momina-2", "proconnect-2", "lasani-2",
  "navelle-2", "momina-3", "lasani-3", "proconnect-3", "navelle-3", "momina-4", "lasani-4",
];

export const moreProjects: { title: string; text: string; href?: string }[] = [
  { title: "Clinic token API", text: "Patient queue numbers for doctors, built with Node.js and PostgreSQL", href: gh("token_management") },
  { title: "Employee management API", text: "Node.js and PostgreSQL backend made to work with Oracle APEX", href: gh("PLIC-project") },
  { title: "Student management API docs", text: "Interactive Swagger documentation", href: gh("student-management-api-docs") },
  { title: "Lectures with Hamdani", text: "Course website with an admin area, built with Next.js", href: gh("lectures_with_hamdani") },
  { title: "Daraz store tracker", text: "Stock, sales and profit tracker for an online seller", href: gh("Daraz_Store") },
  { title: "Website down alerter", text: "n8n workflow that emails you when a site goes offline", href: gh("Website_Down_Email_Alerter") },
  { title: "AI quiz generator", text: "Turns PDF study material into quizzes and emails them" },
  { title: "BuyNova", text: "Android shopping app screens in Kotlin", href: gh("Buy_Nova_Mobile_Dev") },
  { title: "Book store API", text: "Express and MongoDB backend with user accounts", href: gh("BookStore") },
];

export const services = [
  {
    title: "Custom website development",
    text: "Modern websites built from scratch, with responsive layouts, interactive features and clean code that can grow.",
  },
  {
    title: "Business website development",
    text: "Professional websites for businesses, startups and service providers that want a stronger presence online.",
  },
  {
    title: "Website redesign",
    text: "Outdated websites turned into modern, fast ones that work well on every phone.",
  },
  {
    title: "Landing page development",
    text: "Focused pages that explain what you offer and encourage visitors to take action.",
  },
];

export const steps = [
  { title: "Discovery", text: "We talk about your business, your customers and what the site needs to do." },
  { title: "Design", text: "I set the look and the structure, and you see it before I build." },
  { title: "Development", text: "I turn the approved design into a working website." },
  { title: "Testing and launch", text: "I check it on phones and computers, then put it online." },
  { title: "Support", text: "I help with fixes and changes within the scope we agree." },
];

export const experience = [
  {
    role: "Full stack developer",
    company: "Axiolink Systems",
    period: "Nov 2025 to Jun 2026",
    text: "Built and maintained web applications from data model to interface, supporting around 500 concurrent users. Owned testing, debugging and deployment for releases.",
  },
  {
    role: "Backend developer intern",
    company: "DevelopersHub Corporation",
    period: "Apr to May 2026, remote",
    text: "Developed and tested APIs with Node.js, Express and MongoDB, and connected third-party services.",
  },
];

export const education = [
  { title: "Bachelor in Computer Science", place: "University of Management and Technology, Lahore", year: "2026" },
  { title: "Full Stack Developer", place: "PNY Trainings", year: "2024" },
  { title: "Python in Data Science", place: "Coursera", year: "2024" },
  { title: "Introduction to Software Engineering", place: "Coursera", year: "2023" },
];

export const skills = [
  { title: "Websites", items: "React, Next.js, TypeScript, Tailwind CSS, Three.js, GSAP" },
  { title: "Backend", items: "Node.js, Express, Laravel, REST, GraphQL" },
  { title: "Databases", items: "MongoDB, PostgreSQL, MySQL, Oracle, Redis" },
  { title: "AI and automation", items: "n8n, OpenAI, Gemini, Groq, Qdrant, RAG" },
  { title: "Tools", items: "Git, Docker, Postman, Firebase, CI/CD" },
];
