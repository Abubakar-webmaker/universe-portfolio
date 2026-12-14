/**
 * SOLAR SYSTEM PROJECTS PORTFOLIO
 * 
 * Each project is assigned to a planet based on its category.
 * Projects are displayed as orbiting satellites around their assigned planet.
 */

export interface ProjectLink {
  label: string;
  url: string;
  type: "github" | "live" | "demo" | "docs";
}

export interface ProjectScreenshot {
  url: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  name: string;
  planet: "mercury" | "venus" | "earth" | "mars" | "jupiter" | "saturn" | "uranus" | "neptune";
  category: string;
  status: "completed" | "in-progress" | "archived";
  
  // Identity
  description: string;
  
  // Overview
  problem?: string;
  objective?: string;
  features?: string[];
  
  // Technology
  technologies?: string[];
  languages?: string[];
  frameworks?: string[];
  libraries?: string[];
  databases?: string[];
  infrastructure?: string[];
  
  // Role
  teamSize?: number;
  role?: string;
  responsibilities?: string[];
  
  // Engineering
  architecture?: string;
  implementation?: string;
  challenges?: string[];
  solutions?: string[];
  achievements?: string[];
  
  // Media
  screenshots?: ProjectScreenshot[];
  videos?: Array<{
    url: string;
    title: string;
  }>;
  
  // Links
  links?: ProjectLink[];
  
  // Metadata
  startDate?: string;
  endDate?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  // ========================================
  // MERCURY: Web Applications & Frontend
  // ========================================
  {
    id: "universe-portfolio",
    name: "Universe Portfolio",
    planet: "mercury",
    category: "Web Applications & Frontend",
    status: "in-progress",
    description: "Cinematic, interactive 3D portfolio website built with Next.js, React Three Fiber, and GSAP.",
    problem: "Traditional portfolio websites fail to showcase creative engineering and immersive design capabilities.",
    objective: "Create a memorable, technically impressive portfolio experience that demonstrates full-stack development expertise through 3D visualization and scroll-driven cinematics.",
    features: [
      "3D Earth scene with scroll-triggered camera animations",
      "Interactive skill exploration with wormhole visualization",
      "About journey with career timeline",
      "Responsive design across all devices",
      "Cinematic loading sequences",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Three.js", "React Three Fiber", "@react-three/drei", "GSAP", "Tailwind CSS"],
    languages: ["TypeScript", "JavaScript"],
    frameworks: ["Next.js 16", "React 19"],
    libraries: ["Three.js", "React Three Fiber", "GSAP", "Framer Motion"],
    role: "Full Stack Developer",
    responsibilities: [
      "Architecture and design of the entire portfolio experience",
      "3D scene implementation with Three.js",
      "Animation system using GSAP ScrollTrigger",
      "Component structure and state management",
      "Performance optimization",
    ],
    architecture: "Next.js App Router with client-side 3D rendering via React Three Fiber. Scroll-driven animations coordinated through GSAP ScrollTrigger. Modular component architecture for reusability.",
    achievements: [
      "Seamless scroll-to-3D coordination",
      "Responsive design from mobile to desktop",
      "60fps animations with optimized rendering",
      "Lazy-loaded 3D assets",
    ],
    links: [
      {
        label: "Live Site",
        url: "https://abubakar.dev",
        type: "live",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/abubakar",
        type: "github",
      },
    ],
    featured: true,
  },

  // ========================================
  // VENUS: User Experience & Client Applications
  // ========================================
  {
    id: "ai-postman-agent",
    name: "Postman Collection AI Agent",
    planet: "venus",
    category: "User Experience & Client Applications",
    status: "completed",
    description: "AI-powered tool that generates Postman collections from natural language descriptions using LLM APIs.",
    problem: "Creating API documentation and Postman collections is time-consuming and error-prone.",
    objective: "Automate Postman collection generation through intelligent parsing of API requirements.",
    features: [
      "Natural language to Postman collection conversion",
      "Support for multiple LLM providers",
      "Real-time generation with streaming",
      "Export and import functionality",
    ],
    technologies: ["FastAPI", "LangGraph", "Groq API", "OpenAI API", "Python"],
    languages: ["Python"],
    frameworks: ["FastAPI"],
    libraries: ["LangGraph", "Pydantic"],
    role: "Full Stack Developer",
    responsibilities: [
      "LLM integration and prompt engineering",
      "Collection generation logic",
      "API endpoint design",
    ],
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  // ========================================
  // EARTH: Full-Stack Applications
  // ========================================
  {
    id: "real-time-chat",
    name: "Real-Time Chat Application",
    planet: "earth",
    category: "Full-Stack Applications",
    status: "completed",
    description: "Full-stack real-time chat application with authentication, message persistence, and WebSocket support.",
    problem: "Need for reliable, scalable real-time communication platform.",
    objective: "Build a production-ready chat application demonstrating full-stack development expertise.",
    features: [
      "Real-time messaging with WebSockets",
      "User authentication and authorization",
      "Chat rooms and direct messaging",
      "Message history and persistence",
      "User presence indicators",
    ],
    technologies: ["Node.js", "Express.js", "Socket.IO", "MongoDB", "React", "TypeScript"],
    languages: ["TypeScript", "JavaScript"],
    frameworks: ["Express.js", "React"],
    databases: ["MongoDB"],
    libraries: ["Socket.IO"],
    role: "Full Stack Developer",
    responsibilities: [
      "Backend architecture with Node.js and Express",
      "Real-time communication using Socket.IO",
      "Database schema and data modeling",
      "Frontend UI implementation",
    ],
    architecture: "Node.js/Express backend with Socket.IO for real-time events. MongoDB for data persistence. React frontend with TypeScript.",
    achievements: [
      "Sub-100ms message latency",
      "Horizontal scalability with socket.io-redis adapter",
      "Secure JWT-based authentication",
    ],
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  {
    id: "ai-project-manager",
    name: "AI Project Management Tool",
    planet: "earth",
    category: "Full-Stack Applications",
    status: "in-progress",
    description: "Intelligent project management platform with AI-powered task insights and automation.",
    features: [
      "Project and task management",
      "AI-powered task recommendations",
      "Team collaboration features",
      "Real-time updates",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "React", "TypeScript", "OpenAI API"],
    languages: ["TypeScript", "JavaScript"],
    frameworks: ["Express.js", "React"],
    databases: ["MongoDB"],
    role: "Full Stack Developer",
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  // ========================================
  // MARS: Backend & Networking
  // ========================================
  {
    id: "kafkaforge",
    name: "KafkaForge",
    planet: "mars",
    category: "Backend & Networking",
    status: "completed",
    description: "High-performance TCP server and binary protocol implementation for distributed system communication.",
    problem: "Need for efficient, low-level network protocol engineering.",
    objective: "Build a robust networking foundation with custom binary protocols for system-to-system communication.",
    features: [
      "Custom binary protocol implementation",
      "TCP server with connection pooling",
      "Message framing and serialization",
      "Error handling and recovery",
    ],
    technologies: ["Go", "TCP", "Binary Protocols"],
    languages: ["Go"],
    role: "Backend Developer",
    responsibilities: [
      "Protocol design and implementation",
      "TCP server architecture",
      "Performance optimization",
    ],
    architecture: "Go-based TCP server with custom binary message framing. Connection pooling and efficient message handling.",
    achievements: [
      "High-throughput message processing",
      "Memory-efficient byte handling",
      "Robust error recovery",
    ],
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
    featured: true,
  },

  {
    id: "gitforge",
    name: "GitForge",
    planet: "mars",
    category: "Backend & Networking",
    status: "completed",
    description: "Git version control utilities and workflow automation tools.",
    features: [
      "Custom git workflows",
      "Automated testing and CI",
      "Branch management",
      "Commit analysis",
    ],
    technologies: ["TypeScript", "Git", "Node.js"],
    languages: ["TypeScript", "JavaScript"],
    role: "Backend Developer",
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  // ========================================
  // JUPITER: Systems & Distributed Engineering
  // ========================================
  {
    id: "distributed-cache",
    name: "Distributed Cache System",
    planet: "jupiter",
    category: "Systems & Distributed Engineering",
    status: "in-progress",
    description: "High-performance distributed caching system for scalable applications.",
    features: [
      "In-memory caching with persistence",
      "Distributed node support",
      "TTL-based expiration",
      "Cache invalidation strategies",
    ],
    technologies: ["Go", "Redis", "Distributed Systems"],
    languages: ["Go"],
    role: "Systems Engineer",
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  // ========================================
  // SATURN: AI & Intelligent Automation
  // ========================================
  {
    id: "ai-chat-platform",
    name: "AI Chat Platform",
    planet: "saturn",
    category: "AI & Intelligent Automation",
    status: "completed",
    description: "Multi-provider AI chat platform with support for multiple LLM providers and streaming responses.",
    features: [
      "Multi-provider LLM support (OpenAI, Groq, Gemini)",
      "Streaming responses",
      "Chat history and context management",
      "Custom system prompts",
    ],
    technologies: ["FastAPI", "LangGraph", "OpenAI API", "Groq API", "Gemini API", "Python"],
    languages: ["Python"],
    frameworks: ["FastAPI"],
    libraries: ["LangGraph"],
    role: "AI Engineer",
    responsibilities: [
      "LLM API integration",
      "Prompt engineering",
      "Streaming implementation",
    ],
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
    featured: true,
  },

  // ========================================
  // URANUS: Developer Tools & Open Source
  // ========================================
  {
    id: "bittorrent-client",
    name: "BitTorrent Client",
    planet: "uranus",
    category: "Developer Tools & Open Source",
    status: "completed",
    description: "Fully functional BitTorrent client implementation in Go with magnet link support.",
    problem: "Understanding distributed systems and P2P protocols.",
    objective: "Implement a complete BitTorrent client to demonstrate systems programming expertise.",
    features: [
      "Torrent file parsing",
      "Magnet link support",
      "Peer discovery",
      "Multi-threaded downloading",
      "Progress tracking",
    ],
    technologies: ["Go", "Networking", "P2P Protocols"],
    languages: ["Go"],
    role: "Open Source Developer",
    responsibilities: [
      "Protocol implementation",
      "Peer management",
      "File assembly",
    ],
    architecture: "Go-based client with DHT peer discovery, BitTorrent protocol implementation, and efficient chunk-based downloading.",
    achievements: [
      "Full protocol compliance",
      "Efficient peer selection",
      "Reliable chunk verification",
    ],
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  // ========================================
  // NEPTUNE: Experimental & Research
  // ========================================
  {
    id: "web-scraper",
    name: "Advanced Web Scraper",
    planet: "neptune",
    category: "Experimental & Research",
    status: "in-progress",
    description: "Intelligent web scraping framework with JavaScript rendering and data extraction.",
    features: [
      "JavaScript rendering support",
      "Dynamic content extraction",
      "Rate limiting and politeness",
      "Data pipeline and transformation",
    ],
    technologies: ["Node.js", "Puppeteer", "TypeScript"],
    languages: ["TypeScript", "JavaScript"],
    frameworks: ["Node.js"],
    role: "Experimental Developer",
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },

  {
    id: "research-notes",
    name: "Research & Learning Project",
    planet: "neptune",
    category: "Experimental & Research",
    status: "in-progress",
    description: "Exploration into emerging technologies and experimental concepts.",
    features: [
      "Research documentation",
      "Experimental implementations",
      "Learning outcomes",
    ],
    technologies: ["Various"],
    role: "Researcher",
    links: [
      {
        label: "GitHub",
        url: "#",
        type: "github",
      },
    ],
  },
];

/**
 * Planet Mapping Configuration
 */
export const planets = [
  {
    id: "mercury",
    name: "Mercury",
    category: "Web Applications & Frontend",
    color: "#e8bd80",
    description: "Closest to Sun (0.39 AU) | Smallest terrestrial planet | 88-day orbit | Temperature: -173°C to 427°C | Interactive web applications and user-facing experiences",
  },
  {
    id: "venus",
    category: "User Experience & Client Applications",
    name: "Venus",
    color: "#ffc47c",
    description: "Similar size to Earth (95%) | Hottest planet (464°C) | Rotates backwards | 243-day orbit | Sulfuric acid clouds | Client applications and user experience design",
  },
  {
    id: "earth",
    name: "Earth",
    category: "Full-Stack Applications",
    color: "#64e0c0",
    description: "Our home (1 AU from Sun) | Only planet with life | 365-day orbit | 1 moon | 71% water | Complete end-to-end application development",
  },
  {
    id: "mars",
    name: "Mars",
    category: "Backend & Networking",
    color: "#ff6b4a",
    description: "Red planet (iron oxide) | 1.52 AU from Sun | 687-day orbit | 2 moons | Polar ice caps | Server-side systems and network engineering",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    category: "Systems & Distributed Engineering",
    color: "#c88b3a",
    description: "Gas giant (1097% Earth size) | 5.20 AU from Sun | 12-year orbit | 95+ moons | Great Red Spot storm | Large-scale systems and distributed computing",
  },
  {
    id: "saturn",
    name: "Saturn",
    category: "AI & Intelligent Automation",
    color: "#f09fc9",
    description: "Ringed ice giant (914% Earth size) | 9.54 AU from Sun | 29-year orbit | 146+ moons | Most spectacular rings | Artificial intelligence and automation systems",
  },
  {
    id: "uranus",
    name: "Uranus",
    category: "Developer Tools & Open Source",
    color: "#69caff",
    description: "Ice giant (398% Earth size) | 19.19 AU from Sun | 84-year orbit | Rotates on side (97.77° tilt) | Methane atmosphere | Tools, utilities, and open-source contributions",
  },
  {
    id: "neptune",
    name: "Neptune",
    category: "Experimental & Research",
    color: "#a9c9ff",
    description: "Farthest planet (30.07 AU) | Ice giant (386% Earth size) | 165-year orbit | Strongest winds (2,100 km/h) | Deep blue methane | Research, experimentation, and learning projects",
  },
] as const;

export type PlanetId = typeof planets[number]["id"];

export function getProjectsByPlanet(planetId: PlanetId): Project[] {
  return projects.filter((project) => project.planet === planetId);
}

export function getPlanetInfo(planetId: PlanetId) {
  return planets.find((p) => p.id === planetId);
}
