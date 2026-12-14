/**
 * BEYOND THE EVENT HORIZON - DATA MODELS
 * Professional portfolio integrated into a unified Black Hole experience
 */

// ==================== CAREER DATA ====================

export interface CareerMilestone {
  id: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate?: string;
  isPresent?: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export const careerMilestones: CareerMilestone[] = [
  {
    id: "revolix-internship",
    company: "Revolix Tech / Revolix Technologies",
    position: "Internship",
    startDate: "2024-06",
    duration: "3+ months",
    description: "Early career exposure to full-stack development in a professional environment",
    responsibilities: [
      "Assisted in full-stack development projects",
      "Participated in code reviews and team meetings",
      "Contributed to documentation and technical improvements",
    ],
    technologies: ["React", "TypeScript", "Node.js"],
    achievements: [
      "Completed internship projects",
      "Learned production development practices",
      "Collaborated with senior developers",
    ],
  },
  {
    id: "revolix-full-stack",
    company: "Revolix Tech / Revolix Technologies",
    position: "Full Stack Developer",
    startDate: "2024-09",
    isPresent: true,
    duration: "Current",
    description: "Full-stack development role building web applications and backend systems",
    responsibilities: [
      "Design and implement full-stack web applications",
      "Develop backend services and APIs",
      "Optimize performance and scalability",
      "Collaborate with cross-functional teams",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Three.js",
      "GSAP",
    ],
    achievements: [
      "Built production-ready applications",
      "Implemented complex 3D visualizations",
      "Optimized application performance",
    ],
  },
];

// ==================== BLOG/ARTICLES DATA ====================

export interface BlogArticle {
  id: string;
  title: string;
  description: string;
  category: "frontend" | "backend" | "react" | "typescript" | "go" | "ai" | "architecture" | "experience";
  content: string;
  publishedDate: string;
  readingTime: number;
  tags: string[];
  featured?: boolean;
}

export const blogArticles: BlogArticle[] = [
  // Placeholder: Articles will be added as content is created
  // For now, showing empty state which is handled in the component
];

export const articleCategories = [
  { id: "frontend", label: "Frontend Engineering", color: "#69caff" },
  { id: "backend", label: "Backend Engineering", color: "#ff6b4a" },
  { id: "react", label: "React & Next.js", color: "#64e0c0" },
  { id: "typescript", label: "TypeScript", color: "#c88b3a" },
  { id: "go", label: "Go & Systems", color: "#f09fc9" },
  { id: "ai", label: "AI & Automation", color: "#a9c9ff" },
  { id: "architecture", label: "Software Architecture", color: "#e8bd80" },
  { id: "experience", label: "Development Experiences", color: "#ffc47c" },
];

// ==================== CONTACT DATA ====================

export interface ContactDestination {
  id: string;
  label: string;
  type: "email" | "linkedin" | "github" | "social" | "location";
  value: string;
  displayValue?: string;
  icon?: string;
}

export const contactDestinations: ContactDestination[] = [
  {
    id: "email",
    label: "Email",
    type: "email",
    value: "contact@abubakar.dev", // Update with actual email
    displayValue: "contact@abubakar.dev",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    type: "linkedin",
    value: "https://linkedin.com/in/abubakar", // Update with actual LinkedIn
    displayValue: "linkedin.com/in/abubakar",
  },
  {
    id: "github",
    label: "GitHub",
    type: "github",
    value: "https://github.com/abubakar", // Update with actual GitHub
    displayValue: "github.com/abubakar",
  },
  {
    id: "location",
    label: "Location",
    type: "location",
    value: "Karachi, Pakistan",
    displayValue: "Karachi, Pakistan",
  },
];

// ==================== RESUME DATA ====================

export interface ResumePDF {
  fileName: string;
  url: string;
  lastUpdated: string;
}

export const resumePDF: ResumePDF = {
  fileName: "Abubakar_Resume.pdf",
  url: "/resume/Abubakar_Resume.pdf", // Update with actual resume path
  lastUpdated: "2024-12-01",
};

export interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  location: string;
  summary: string;
  skills: {
    category: string;
    items: string[];
  }[];
  experience: {
    company: string;
    position: string;
    duration: string;
    description: string;
  }[];
  education: {
    school: string;
    degree: string;
    field: string;
    year: string;
  }[];
}

export const resumeData: ResumeData = {
  fullName: "Abu Bakar",
  title: "Full Stack Developer",
  email: "contact@abubakar.dev",
  location: "Karachi, Pakistan",
  summary:
    "Full Stack Developer with expertise in modern web technologies, 3D visualization, and backend systems engineering.",
  skills: [
    {
      category: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Three.js",
        "GSAP",
        "Tailwind CSS",
        "Framer Motion",
      ],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "FastAPI", "Go", "MongoDB", "PostgreSQL"],
    },
    {
      category: "Systems",
      items: [
        "Distributed Systems",
        "Networking",
        "Performance Optimization",
        "DevOps",
      ],
    },
    {
      category: "Tools",
      items: ["Git", "Docker", "TypeScript", "Webpack", "Turborepo"],
    },
  ],
  experience: [
    {
      company: "Revolix Tech",
      position: "Full Stack Developer",
      duration: "Sep 2024 - Present",
      description: "Building web applications and backend systems",
    },
    {
      company: "Revolix Tech",
      position: "Internship",
      duration: "Jun 2024 - Aug 2024",
      description: "Full-stack development exposure and learning",
    },
  ],
  education: [
    {
      school: "TBD",
      degree: "Bachelor",
      field: "Computer Science / Software Engineering",
      year: "2024-2027",
    },
  ],
};

// ==================== SCENE CONFIGURATION ====================

export const blackHoleConfig = {
  eventHorizonRadius: 1,
  accretionDiskInnerRadius: 1.5,
  accretionDiskOuterRadius: 4,
  accretionDiskThickness: 0.3,
  photonRingRadius: 1.3,
  photonRingThickness: 0.05,
  rotationSpeed: 0.3,
  colorScheme: {
    eventHorizon: "#000000",
    disk: ["#ff4500", "#ffa500", "#ffff00", "#ffffff", "#e0f7ff"],
    photonRing: "#ffff00",
    stars: "#ffffff",
  },
};

// ==================== DIMENSION CONFIGURATION ====================

export const dimensionConfig = {
  "1d": {
    name: "Career Orbit",
    label: "1D CAREER ORBIT",
    description: "Professional Experience",
    color: "#ff6b4a",
  },
  "2d": {
    name: "Knowledge Signals",
    label: "2D KNOWLEDGE SIGNALS",
    description: "Blog & Technical Articles",
    color: "#69caff",
  },
  "3d": {
    name: "Communication Beacon",
    label: "3D COMMUNICATION BEACON",
    description: "Contact & Connection",
    color: "#64e0c0",
  },
  "4d": {
    name: "Identity Archive",
    label: "4D IDENTITY ARCHIVE",
    description: "Professional Resume & Identity",
    color: "#a9c9ff",
  },
};
