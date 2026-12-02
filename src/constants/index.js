import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project5 from "../assets/projects/project-5.jpg";

const alatBeratModules = import.meta.glob(
  "../assets/projects/mobile_pupr/alat_berat/*.png",
  { eager: true, import: "default" }
);

const MOBILE_PRIORITY = [
  "Onboard",
  "Login",
  "Admin - Dashboard",
  "Dashboard - Operator (Sudah ada pengugasan)",
  "Admin - Alat Berat",
  "Admin - Pekerjaan",
];

const formatMobileScreenLabel = (rawName) => {
  const parenMatch = rawName.match(/\(([^)]+)\)/);
  const base = rawName.replace(/\s*\([^)]*\)/g, "").trim();
  const shortText = parenMatch ? parenMatch[1].trim() : base;
  if (shortText.length <= 20) return shortText;
  return `${shortText.slice(0, 18).trim()}…`;
};

const ALAT_BERAT_GALLERY = Object.entries(alatBeratModules)
  .map(([filePath, image]) => {
    const fileName =
      filePath.split("/").pop()?.replace(/\.png$/i, "") || "Mobile Screen";
    return {
      image,
      rawName: fileName,
      text: formatMobileScreenLabel(fileName),
      description: fileName,
      alt: `PUPR Alat Berat Mobile UI - ${fileName}`,
    };
  })
  .sort((a, b) => {
    const ia = MOBILE_PRIORITY.indexOf(a.rawName);
    const ib = MOBILE_PRIORITY.indexOf(b.rawName);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.rawName.localeCompare(b.rawName);
  });

export const PROFILE = {
  brand: "RISAM.DEV",
  name: "Muhamad Risa Ma'arif",
  shortName: "Risa Ma'arif",
  role: "Fullstack Web Developer",
  availability: "Available for Opportunities / Freelance & Full-time",
  location: "Cirebon, ID & Remote Global",
  department: "Informatics & Fullstack",
  cardId: "#2026-DEV-01",
  verifiedLabel: "VERIFIED 2025-2026",
  badgeBrand: "RISAM / PORTFOLIO",
  email: "risamaarif@gmail.com",
  phoneDisplay: "+62 896-5498-6070",
  phoneHref: "https://wa.me/6289654986070",
  address: "Cirebon, Jawa Barat, Indonesia",
  socials: {
    github: "https://github.com/RisamStudy",
    linkedin: "https://www.linkedin.com/in/muhamadrisamaarif/",
    instagram: "https://www.instagram.com/mrisa.ma",
  },
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "organization", label: "Organization" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const HERO_CONTENT = `Dedicated Fullstack Developer crafting modern, secure, and user-friendly web applications. With a background in Informatics Engineering, I specialize in React, Next.js, TypeScript, PHP, Kotlin, Python and MySQL to solve real-world problems through clean, scalable code.`;

export const ABOUT_METRICS = [
  {
    icon: "history_toggle_off",
    value: "3+",
    label: "Years Active Experience",
    description:
      "Building responsive web platforms, laboratory mentoring, and delivering fullstack client solutions.",
    accent: "text-primary",
    iconBg: "bg-primary/10 text-primary",
  },
  {
    icon: "rocket_launch",
    value: "10+",
    label: "Web Apps & Modules",
    description:
      "From modern school landing pages to integrated booking portals and inventory systems.",
    accent: "text-secondary",
    iconBg: "bg-secondary/10 text-secondary",
  },
  {
    icon: "verified_user",
    value: "Top 100",
    label: "Jabar Digital Academy",
    description:
      "Selected among 100 top participants out of 7,500+ applicants in West Java's intensive tech program.",
    accent: "text-on-surface",
    iconBg: "bg-primary/10 text-primary",
  },
  {
    icon: "groups",
    value: "100%",
    label: "Clean Code Standard",
    description:
      "Committed to modular architecture, responsive UI craft, and continuous collaborative learning.",
    accent: "text-secondary-fixed-dim",
    iconBg: "bg-secondary-fixed-dim/20 text-secondary",
  },
];

export const CORE_PHILOSOPHIES = [
  {
    icon: "clean_hands",
    title: "Clean Code",
    description:
      "Readable, modular, maintainable logic designed for scalability and long-term clarity.",
  },
  {
    icon: "palette",
    title: "Design-Driven",
    description:
      "Translating thoughtful visual layouts into responsive, accessible user experiences.",
  },
  {
    icon: "speed",
    title: "Performance First",
    description:
      "Fast page loads, optimized database queries, and lightweight modern frontend bundles.",
  },
  {
    icon: "cloud_done",
    title: "User-Centric",
    description:
      "Engineering centered on intuitive workflows, clarity, and real-world problem solving.",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "FRONTEND ARCHITECTURE",
    icon: "web",
    iconColor: "text-primary",
    description:
      "Interactive, accessible, and responsive user interfaces built with modern component architectures.",
    colSpan: "",
    skills: [
      { name: "JavaScript (ESNext)", highlighted: false },
      { name: "TypeScript", highlighted: true, variant: "primary" },
      { name: "React.js", highlighted: true, variant: "primary" },
      { name: "Next.js", highlighted: false },
      { name: "Tailwind CSS", highlighted: false },
      { name: "HTML5 / CSS3 / Bootstrap", highlighted: false },
    ],
  },
  {
    title: "BACKEND & APIS",
    icon: "dns",
    iconColor: "text-primary",
    description:
      "Secure server-side logic, relational data workflows, and structured RESTful integrations.",
    colSpan: "",
    skills: [
      { name: "PHP", highlighted: true, variant: "primary" },
      { name: "Node.js", highlighted: false },
      { name: "Python", highlighted: false },
      { name: "RESTful APIs", highlighted: false },
      { name: "Next.js App Router", highlighted: false },
      { name: "Authentication", highlighted: false },
    ],
  },
  {
    title: "DATABASE & CLOUD",
    icon: "database",
    iconColor: "text-primary",
    description:
      "Normalized schema design, serverless PostgreSQL instances, and reliable BaaS integration.",
    colSpan: "",
    skills: [
      { name: "MySQL", highlighted: true, variant: "primary" },
      { name: "PostgreSQL", highlighted: false },
      { name: "Supabase", highlighted: false },
      { name: "Neon", highlighted: false },
      { name: "Database Admin", highlighted: false },
    ],
  },
  {
    title: "MOBILE DEVELOPMENT",
    icon: "phone_iphone",
    iconColor: "text-secondary",
    description:
      "Cross-platform mobile fundamentals and practical application programming.",
    colSpan: "",
    skills: [
      { name: "Kotlin", highlighted: true, variant: "secondary" },
      { name: "Dart", highlighted: false },
      { name: "Mobile App Prog", highlighted: false },
      { name: "UI/UX Craft", highlighted: false },
    ],
  },
  {
    title: "MACHINE LEARNING ENGINEER",
    icon: "psychology",
    iconColor: "text-secondary",
    description:
      "Asah Dicoding Bootcamp (Machine Learning Role) — building predictive models, deep neural networks, and end-to-end MLOps pipelines.",
    colSpan: "",
    skills: [
      { name: "Python", highlighted: true, variant: "secondary" },
      { name: "Scikit-Learn", highlighted: false },
      { name: "TensorFlow", highlighted: true, variant: "secondary" },
      { name: "Keras", highlighted: false },
      { name: "MLOps", highlighted: false },
    ],
  },
  {
    title: "STATE, TOOLING & MENTORING",
    icon: "deployed_code",
    iconColor: "text-primary",
    description:
      "Predictable state management, version control workflows, and collaborative technical mentoring.",
    colSpan: "",
    skills: [
      { name: "Redux", highlighted: false },
      { name: "Git & GitHub", highlighted: false },
      { name: "Vite", highlighted: false },
      { name: "Data Structures", highlighted: false },
      { name: "Lab Mentoring", highlighted: false },
      { name: "Problem Solving", highlighted: false },
    ],
  },
];

export const EXPERIENCES = [
  {
    year: "June 2026 — November 2026",
    role: "Mobile Apps Engineer",
    company: "PT Dartblue Inovasi Indonesia",
    description:
      "Engineered a native Android mobile application in Kotlin for Dinas PUPR operations, integrated with a Laravel backend via RESTful APIs and Bearer Token authentication. Implemented on-device ML Face Detection alongside Camera Occlusion/Obstruction Detection to verify operator attendance and prevent covered-camera spoofing.",
    technologies: [
      "Kotlin",
      "Laravel API",
      "Bearer Auth",
      "ML Face Detection",
      "Camera Occlusion Detection",
    ],
    active: true,
  },
  {
    year: "July 2024 — November 2026",
    role: "Laboratory Assistant",
    company: "STIKOM POLTEK CIREBON",
    description:
      "Assisted in laboratory sessions for courses such as Database Administration, Data Structures, and Mobile Application Programming. Guided students through practical exercises, prepared learning materials, provided technical support, and maintained a productive and disciplined laboratory environment.",
    technologies: ["MySQL", "React.js", "Python", "Dart"],
    active: true,
  },
  {
    year: "2024",
    role: "Fullstack Developer Participant",
    company: "Jabar Istimewa Digital Academy",
    description:
      "Selected among the top 100 participants out of 7,500+ applicants in the West Java provincial government intensive digital training program. Collaborated with industry mentors on real-world web engineering projects using modern fullstack architectures.",
    technologies: ["Supabase", "Redux", "Next.js", "Neon", "Tailwind CSS"],
    active: false,
  },
  {
    year: "2023 — Present",
    role: "Freelance Fullstack Web Developer",
    company: "Independent Projects",
    description:
      "Designed and engineered bespoke web applications ranging from institutional school landing pages and digital wedding invitations to tour & travel booking systems and real-time inventory management platforms.",
    technologies: ["Next.js", "TypeScript", "PHP", "MySQL", "Tailwind CSS"],
    active: false,
  },
];

export const EDUCATION = {
  badge: "INFORMATICS ENGINEERING",
  degree: "Informatics Engineering",
  institution: "STIKOM POLTEK CIREBON",
  statusLabel: "Active",
  statusSub: "Campus & Lab",
  description:
    "Focused on full-stack Developer, relational database administration, data structures, and mobile application development while serving as a Laboratory Assistant.",
  focusTags: [
    "Database Administration",
    "Data Structures",
    "Fullstack Developer",
    "Mobile Programming",
  ],
};

export const ORGANIZATIONS = [
  {
    role: "Chairman",
    period: "Campus Era",
    organization: "HIMAKOM (Himpunan Mahasiswa Komputer)",
    description:
      "Actively participated in HIMAKOM organizational programs, gaining hands-on insights into team dynamics, collaborative event execution, and student leadership.",
  },
  {
    role: "Computer Laboratory Assistant",
    period: "July 2024 — November 2026",
    organization: "STIKOM POLTEK CIREBON Lab Team",
    description:
      "Coordinated practical lab modules, mentored fellow students in debugging database & programming assignments, and supported academic technical readiness.",
  },
];

export const PROJECTS = [
  {
    id: 1,
    category: "frontend",
    tag: "EDUCATION WEB",
    badge: "Frontend",
    icon: "school",
    title: "Website Landing Page School",
    image: project1,
    description:
      "A clean and responsive landing page designed for a modern educational institution. Includes hero, about, programs, testimonials, and contact sections with strong accessibility across devices.",
    technologies: ["HTML", "Tailwind CSS"],
    github: "https://github.com/RisamStudy",
    demo: "https://contohlandingpagesekolah.netlify.app/",
  },
  {
    id: 2,
    category: "Fullstack",
    tag: "BOOKING & TRAVEL",
    badge: "Fullstack",
    icon: "flight_takeoff",
    title: "Tour & Travel Web App",
    image: project2,
    description:
      "A responsive tour and travel platform enabling users to browse packages, inspect detailed itineraries, make bookings, and submit reviews with an integrated PHP & MySQL backend.",
    technologies: ["React", "Tailwind CSS", "PHP", "MySQL", "HTML"],
    github: "https://github.com/RisamStudy",
    demo: "https://project-pemweb-kelompok2.vercel.app/",
  },
  {
    id: 3,
    category: "frontend",
    tag: "DIGITAL INVITATION",
    badge: "Frontend",
    icon: "celebration",
    title: "Wedding Invitation Website",
    image: project3,
    description:
      "An interactive digital wedding invitation featuring event timelines, embedded location maps, RSVP forms, photo galleries, and live countdown timers for guests.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    github: "https://github.com/RisamStudy",
    demo: "https://undanganpernikahanirvannintan.netlify.app/",
  },
  {
    id: 4,
    category: "frontend",
    tag: "TOURISM & CULTURE",
    badge: "Frontend",
    icon: "explore",
    title: "Pesona Cirebon — Tourism & Culture",
    image: project5,
    description:
      "A cultural and tourism web portal showcasing Cirebon City—highlighting Batik Cirebon heritage, historic palaces and tourist destinations, local traditions, and culinary culture.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    github: "https://github.com/RisamStudy",
    demo: "https://pesona-cirebon.vercel.app/",
  },
  {
    id: 5,
    category: "mobile",
    tag: "MOBILE APP · PUPR",
    badge: "Mobile",
    icon: "phone_android",
    title: "PUPR Alat Berat — Mobile App",
    image: ALAT_BERAT_GALLERY[0]?.image,
    description:
      "Mobile operational app UI for PUPR heavy equipment management—covering operator attendance, assignment tracking, fuel usage analytics, and admin fleet monitoring.",
    technologies: ["Mobile UI/UX", "Dart / Flutter", "Kotlin", "REST API"],
    github: "https://github.com/RisamStudy",
    demo: "#projects",
    gallery: ALAT_BERAT_GALLERY,
  },
];

export const CONTACT = {
  address: "Cirebon, Jawa Barat, Indonesia",
  phoneNo: "+62 896-5498-6070",
  email: "risamaarif@gmail.com",
};
