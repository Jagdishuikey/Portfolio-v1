// ============================================================
// Portfolio Data — All content centralized here
// ============================================================

import type {
  NavItem,
  PersonalInfo,
  Skill,
  Project,
  TimelineItem,
  Achievement,
  SpecialtyCard,
} from "@/types";

// ---- Navigation ----
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// ---- Personal Info ----
export const PERSONAL_INFO: PersonalInfo = {
  name: "Jagdish Uikey",
  title: "Full Stack Developer",
  tagline: "Building digital experiences that matter",
  bio: `I'm a passionate Full Stack Developer who thrives on building modern, scalable web applications. With a strong foundation in both frontend and backend technologies, I create seamless digital experiences that combine beautiful design with robust architecture. I love exploring cutting-edge technologies and turning complex problems into elegant solutions.`,
  email: "juikey697@gmail.com",
  location: "India",
  resumeUrl: "https://drive.google.com/file/d/1yx9Ga0TNSt7H8a0RjIFc8TsmN6OU7o59/view?usp=sharing",
  profileImage: "/images/Portfolio.jpeg",
  aboutImage: "/images/about.jpg",
  socials: [
    { name: "GitHub", url: "https://github.com/Jagdishuikey", icon: "GitHub" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/jagdish-uikey/",
      icon: "LinkedIn",
    },
    { name: "Twitter", url: "https://twitter.com/jagdishuikey", icon: "Twitter" },
    { name: "Email", url: "mailto:juikey697@gmail.com", icon: "Mail" },
  ],
};

// ---- Technologies for rotating display ----
export const ROTATING_TECHNOLOGIES: string[] = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "TypeScript",
  "Socket.io",
  "Redis",
];

// ---- Specialty Cards ----
export const SPECIALTIES: SpecialtyCard[] = [
  {
    title: "Frontend",
    description:
      "Crafting pixel-perfect, responsive user interfaces with modern frameworks and smooth animations.",
    icon: "Monitor",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description:
      "Building robust APIs and server-side applications with scalable architectures.",
    icon: "Server",
    technologies: ["Node.js", "Express", "REST API", "Socket.io"],
  },
  {
    title: "Database",
    description:
      "Designing efficient database schemas and managing data with modern ORMs.",
    icon: "Database",
    technologies: ["MongoDB", "PostgreSQL", "Prisma", "Redis"],
  },
  {
    title: "DevOps",
    description:
      "Deploying and managing applications with modern tools and best practices.",
    icon: "Cloud",
    technologies: ["Docker", "Git", "GitHub", "Vercel"],
  },
];

// ---- Skills ----
export const SKILLS: Skill[] = [
  // Frontend
  { name: "React", icon: "⚛️", category: "Frontend", proficiency: 90 },
  { name: "Next.js", icon: "▲", category: "Frontend", proficiency: 85 },
  { name: "Tailwind CSS", icon: "🎨", category: "Frontend", proficiency: 92 },
  { name: "Three.js", icon: "🧊", category: "Frontend", proficiency: 65 },
  // Backend
  { name: "Node.js", icon: "🟢", category: "Backend", proficiency: 88 },
  { name: "Express", icon: "⚡", category: "Backend", proficiency: 85 },
  { name: "Socket.io", icon: "🔌", category: "Backend", proficiency: 78 },
  { name: "REST API", icon: "🔗", category: "Backend", proficiency: 90 },
  { name: "JWT", icon: "🔐", category: "Backend", proficiency: 82 },
  { name: "Stripe", icon: "💳", category: "Backend", proficiency: 72 },
  // Database
  { name: "MongoDB", icon: "🍃", category: "Database", proficiency: 85 },
  { name: "PostgreSQL", icon: "🐘", category: "Database", proficiency: 80 },
  { name: "Prisma", icon: "💎", category: "Database", proficiency: 78 },
  { name: "Redis", icon: "🔴", category: "Database", proficiency: 70 },
  // Languages
  { name: "JavaScript", icon: "📜", category: "Languages", proficiency: 92 },
  { name: "TypeScript", icon: "🔷", category: "Languages", proficiency: 85 },
  // Tools
  { name: "Git", icon: "📂", category: "Tools", proficiency: 88 },
  { name: "GitHub", icon: "🐙", category: "Tools", proficiency: 90 },
  { name: "Docker", icon: "🐳", category: "Tools", proficiency: 68 },
  { name: "Cloudinary", icon: "☁️", category: "Tools", proficiency: 75 },
  // Cloud
];

// ---- Skill Categories ----
export const SKILL_CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Languages",
  "Tools",
] as const;

// ---- Projects ----
export const PROJECTS: Project[] = [
  {
    id: "chat-app",
    title: "Real-Time Chat Application",
    description:
      "A feature-rich real-time messaging platform with end-to-end encryption, video calling, and push notifications.",
    longDescription:
      "Built a full-featured real-time chat application supporting one-on-one and group messaging with WebSocket-based communication. Implemented end-to-end AES encryption for message security, WebRTC for peer-to-peer video calls, and push notifications for message alerts.",
    challenges:
      "Solved complex WebSocket connection management, implemented efficient message queuing with Redis, and built a scalable architecture handling thousands of concurrent connections.",
    image: "/images/chat-app.jpeg",
    techStack: [
      { name: "Socket.io", color: "#010101" },
      { name: "WebRTC", color: "#333333" },
      { name: "JWT", color: "#000000" },
      { name: "MongoDB", color: "#47A248" },
      { name: "React", color: "#61DAFB" },
      { name: "Node.js", color: "#339933" },
      { name: "AES Encryption", color: "#8B5CF6" },
    ],
    liveUrl: "https://chat-app-frontend-two-omega.vercel.app/#",
    githubUrl: "https://github.com/Jagdishuikey/chat-app",
    featured: true,
  },
  {
    id: "food-delivery",
    title: "Food Delivery Platform",
    description:
      "A comprehensive food ordering and delivery platform with real-time tracking, admin dashboard, and Stripe payment integration.",
    longDescription:
      "Developed a MERN stack food delivery platform featuring restaurant browsing, cart management, order placement with Stripe payment processing, and a full admin dashboard for restaurant management. Implemented authentication with JWT and real-time order status updates.",
    challenges:
      "Integrated Stripe payment flow with proper error handling, built a responsive admin dashboard with analytics, and implemented real-time order tracking using Socket.io.",
    image: "/images/Screenshot 2026-06-26 092439.png",
    techStack: [
      { name: "React", color: "#61DAFB" },
      { name: "Node.js", color: "#339933" },
      { name: "Express", color: "#000000" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Stripe", color: "#635BFF" },
      { name: "JWT", color: "#000000" },
    ],
    liveUrl: "#https://tomato-1-six.vercel.app/",
    githubUrl: "https://github.com/Jagdishuikey/Tomato",
    featured: true,
  },
  {
    id: "Campus-Connect",
    title: "Campus-connect",
    description:
      "A full-stack social platform for college students to connect, collaborate, and thrive on campus.",
    longDescription:
      "Campus Connect is a comprehensive campus networking platform that brings together students from the same college or university. It combines social networking, event management, group collaboration, and real-time messaging — all in one place",
       challenges:
      "Designed effective AI prompts for quality itinerary generation, implemented Prisma ORM for efficient data management, and built a responsive UI with seamless authentication flow.",
    image: "/images/Campus-connect.png",
    techStack: [
      { name: "React", color: "#000000" },
      { name: "Socket.Io", color: "#2D3748" },
      { name: "Oauth", color: "#6C47FF" },
      { name: "Gemini API", color: "#4285F4" },
      { name: "Nodejs", color: "#3178C6" },
    ],
    liveUrl: "https://campus-connect-kohl.vercel.app/",
    githubUrl: "https://github.com/Jagdishuikey/campus-connect",
    featured: true,
  },
];

// ---- Experience Timeline ----
export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "internship-1",
    type: "internship",
    title: "Full Stack Developer Intern",
    organization: "TechCompany",
    date: "June(2026) — Present",
    description:
      "Working on full-stack web applications using React, Node.js, and MongoDB. Contributing to both frontend and backend development, implementing new features, fixing bugs, and collaborating with the development team.",
    icon: "Briefcase",
    skills: ["React", "Node.js", "MongoDB", "REST API, "],
  },
  {
    id: "education-1",
    type: "education",
    title: "Bachelor's in Information Technology",
    organization: "Dy Patil College of Engineering",
    date: "2023 — 2027",
    description:
      "Pursuing a degree in Information Technology and Engineering. Focused on software development, data structures, algorithms, and web technologies.",
    icon: "GraduationCap",
  },
  // {
  //   id: "cert-1",
  //   type: "certification",
  //   title: "Full Stack Web Development",
  //   organization: "Online Platform",
  //   date: "2023",
  //   description:
  //     "Completed comprehensive full-stack web development certification covering modern JavaScript, React, Node.js, databases, and deployment.",
  //   icon: "Award",
  // },
  // {
  //   id: "goal-1",
  //   type: "goal",
  //   title: "Future Goals",
  //   organization: "Personal Growth",
  //   date: "2025+",
  //   description:
  //     "Aiming to contribute to open-source projects, master cloud-native development, explore AI/ML integration in web apps, and grow as a lead developer building impactful products.",
  //   icon: "Rocket",
  // },
];

// ---- Achievements ----
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "problems-solved",
    label: "Problems Solved",
    value: 200,
    suffix: "+",
    icon: "Code2",
  },
  {
    id: "projects-built",
    label: "Projects Built",
    value: 10,
    suffix: "+",
    icon: "FolderGit2",
  },
  {
    id: "internship",
    label: "Internship",
    value: 1,
    suffix: "",
    icon: "Building2",
  },
  {
    id: "technologies",
    label: "Technologies Learned",
    value: 20,
    suffix: "+",
    icon: "Layers",
  },
];

// ---- About Counter Stats ----
export const ABOUT_STATS = [
  { label: "Projects", value: 10, suffix: "+" },
  { label: "Internship", value: 1, suffix: "" },
  { label: "Technologies", value: 20, suffix: "+" },
  { label: "GitHub Contributions", value: 200, suffix: "+" },
];
