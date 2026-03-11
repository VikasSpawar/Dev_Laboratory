// ----------------------------------------------------
// TYPE DEFINITIONS (The Blueprint)
// ----------------------------------------------------

export interface Identity {
  name: string;
  titles: string[];
  region: string;
  biography: string[];
  avatars: string[];
  resumeUrl: string;
}

export interface Metric {
  value: string | number;
  label: string;
}

export interface OperationalHistory {
  period: string;
  role: string;
  type: string;
  organization: string;
  log: string;
}

export interface Equipment {
  name: string;
  category: 'Language' | 'Framework' | 'Tool' | 'Database';
  efficiency: number; // 0 to 100 based on your "Basic", "Intermediate", "Advanced"
  description: string;
  iconPath: string;
}

export interface Experiment {
  id: string;
  name: string;
  tech: string[];
  image: string;
  liveLink: string;
  repoLink: string;
  log: string; // The short description
  // The "Lab" specific deep dive data
  details: {
    problem: string;
    hypothesis: string;
    results: string;
  };
}

export interface ResearchNote {
  title: string;
  image: string;
  publishedAt: string;
  tags: string[];
  abstract: string;
}

export interface TransmissionNode {
  platform: string;
  value: string;
  href: string;
}

export interface ServiceModule {
  title: string;
  description: string;
  capabilities: string[];
}

// ----------------------------------------------------
// THE DATA CORE (Your Information)
// ----------------------------------------------------

export const LEAD_ENGINEER: Identity = {
  name: "Vikas Pawar",
  titles: ["Frontend Developer", "Full-Stack Developer"],
  region: "India",
  biography: [
    "I create stunning websites for your business, with intermediate experience in web design and development.",
    "Hello everyone! I am Vikas Pawar, a frontend application and website developer. I am constantly learning something new to be able to invent digital applications that can help humans in the future. Capable of operating autonomously or within a squad."
  ],
  avatars: ["/Vikas.jpg" ,"/Pic.png"],
  resumeUrl: "/pdf/CV 2.pdf",
};

export const SYSTEM_METRICS: Metric[] = [
  { value: 2, label: "Years Of Experience" },
  { value: 10, label: "Successed Projects" }, // Updated based on your array length
  { value: 24, label: "Technologies Mastered" },
];

// export const OPERATIONAL_LOGS: OperationalHistory[] = [
//   {
//     period: "2025 - 2026",
//     role: "Web Developer Intern",
//     type: "Full Time | Work From Home",
//     organization: "Labmentix Pvt Ltd",
//     log: "Completed a professional web development internship at Labmentix where I contributed to real-world applications, implemented responsive designs, and collaborated with development teams to deliver efficient solutions."
//   },
//   {
//     period: "2021 - Present",
//     role: "Full Stack Web Development",
//     type: "Education",
//     organization: "Masai School India",
//     log: "Completed intensive training in modern web development."
//   }
// ];

// Mapped your levels to efficiency scores: Advanced (95), Proficient (85), Intermediate (75), Basic (50)
export const LABORATORY_EQUIPMENT: Equipment[] = [
  { name: "JavaScript", category: "Language", efficiency: 95, description: "Dynamic and interactive content creation.", iconPath: "/assets/svg/javascript.svg" },
  { name: "ReactJS", category: "Framework", efficiency: 75, description: "Component-based UI library.", iconPath: "/assets/svg/react.svg" },
  { name: "Next JS", category: "Framework", efficiency: 75, description: "React framework for production.", iconPath: "/assets/svg/next js.svg" },
  { name: "NodeJS", category: "Language", efficiency: 50, description: "Asynchronous backend runtime.", iconPath: "/assets/svg/node js.svg" },
  { name: "Express", category: "Framework", efficiency: 95, description: "Robust routing and API framework.", iconPath: "/assets/svg/express.svg" },
  { name: "MongoDB", category: "Database", efficiency: 75, description: "NoSQL document database.", iconPath: "/assets/svg/mongodb.svg" },
  { name: "Tailwind CSS", category: "Framework", efficiency: 75, description: "Utility-first styling.", iconPath: "/assets/svg/tailwind.svg" },
  { name: "TypeScript", category: "Language", efficiency: 75, description: "Strict syntactical superset of JS.", iconPath: "/assets/svg/typescript.svg" },
  { name: "Redux", category: "Tool", efficiency: 75, description: "Predictable state management.", iconPath: "/assets/svg/redux.svg" },
  { name: "Supabase", category: "Database", efficiency: 75, description: "Open-source Firebase alternative.", iconPath: "/assets/svg/supabase.svg" },
  { name: "Framer Motion", category: "Tool", efficiency: 75, description: "Declarative UI animations.", iconPath: "/assets/svg/framermotion.svg" },
  { name: "Git & GitHub", category: "Tool", efficiency: 50, description: "Version control and collaboration.", iconPath: "/assets/svg/github.svg" },
];

export const EXPERIMENTS: Experiment[] = [
  {
    id: "001",
    name: "AudioTex",
    tech: ["ReactJS", "Tailwind CSS", "Supabase", "NodeJS"],
    image: "/assets/images/audiotex.webp",
    liveLink: "https://audiotex-kappa.vercel.app/",
    repoLink: "https://github.com/VikasSpawar/audiotex",
    log: "A real-time platform that converts live speech and audio files into text using AI.",
    details: {
      problem: "Manual transcription is time-consuming and inefficient.",
      hypothesis: "Integrating AI speech-to-text APIs will automate and accelerate transcription.",
      results: "Successfully built a real-time transcription engine."
    }
  },
  {
    id: "002",
    name: "Razer Ecommerce",
    tech: ["MongoDB", "Express", "ReactJS", "NodeJS"],
    image: "/assets/images/Razer-clone-homepage.webp",
    liveLink: "https://razer-clone-beta.vercel.app/",
    repoLink: "https://github.com/VikasSpawar/razer-clone",
    log: "Full-stack MERN clone of Razer.com.",
    details: {
      problem: "Building a complex, stateful e-commerce shopping experience from scratch.",
      hypothesis: "Utilizing the MERN stack will allow for seamless data flow from cart to database.",
      results: "Implemented product listings, authentication, and cart functionalities."
    }
  },
  {
    id: "003",
    name: "En10 (Hotstar Clone)",
    tech: ["NextJS", "ReactJS", "Tailwind CSS", "SwiperJS"],
    image: "/assets/images/En10-homepage.webp",
    liveLink: "https://en10-five.vercel.app/",
    repoLink: "",
    log: "Modern streaming platform inspired by Hotstar.",
    details: {
      problem: "Handling large visual assets and smooth carousel interactions for a media platform.",
      hypothesis: "Next.js image optimization paired with SwiperJS will yield a high-performance UI.",
      results: "Created a fast, responsive, and visually appealing media application."
    }
  },
  {
    id: "004",
    name: "Pro Tasker",
    tech: ["ReactJS", "Tailwind CSS"],
    image: "/assets/images/pro-tasker.webp",
    liveLink: "https://pro-tasker-psi.vercel.app/",
    repoLink: "https://github.com/VikasSpawar/Pro_Tasker",
    log: "Task management application with CRUD functionality.",
    details: {
      problem: "Users need a lightweight way to track daily operational tasks.",
      hypothesis: "A React-based state management system will provide instant UI feedback for task updates.",
      results: "Built a robust Kanban-style tracking system."
    }
  },
  {
    id: "005",
    name: "Urban Company Clone",
    tech: ["ReactJS", "NodeJS", "Express", "MongoDB"],
    image: "/assets/images/Urban-company-clone-homepage.webp",
    liveLink: "https://quack-spoon-1626.vercel.app/",
    repoLink: "https://github.com/VikasSpawar/urban-service",
    log: "On-demand service marketplace architecture.",
    details: {
      problem: "Connecting service providers with users requires complex relational data.",
      hypothesis: "A customized Express backend will securely handle booking logic and user authentication.",
      results: "Deployed a functional service browsing and booking system."
    }
  }
];

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    title: "List of JavaScript Array Methods",
    image: "/assets/images/article-3.jpg",
    publishedAt: "02 January 2022",
    tags: ["Tips & Trick", "JavaScript"],
    abstract: "In JavaScript, an array is a data structure that contains list of elements. The strength of JS arrays lies in the array methods."
  },
  {
    title: "CSS Cheat Sheet - A Basic Guide to CSS",
    image: "/assets/images/article-2.jpg",
    publishedAt: "30 December 2022",
    tags: ["Cheat Sheet", "CSS"],
    abstract: "CSS enhances the look and feel of the webpage by describing how elements should be rendered on screen."
  }
];

export const TRANSMISSION_NODES: TransmissionNode[] = [
  { platform: "Telephone", value: "+91 7066750126", href: "tel:+917066750126" },
  { platform: "Email", value: "pawarvikas534@gmail.com", href: "mailto:pawarvikas534@gmail.com" },
  { platform: "WhatsApp", value: "+91 7066750126", href: "https://wa.me/917066750126" },
  { platform: "GitHub", value: "VikasSpawar", href: "https://github.com/VikasSpawar" }
];

export const OPERATIONAL_LOGS: OperationalHistory[] = [
  {
    period: "2025 - 2026",
    role: "Web Developer Intern",
    type: "Full Time | Work From Home",
    organization: "Labmentix Pvt Ltd",
    log: "Completed a professional web development internship at Labmentix where I contributed to real-world applications, implemented responsive designs, and collaborated with development teams to deliver efficient solutions."
  },
  {
    period: "2023 - 2024",
    role: "Full Stack Web Development",
    type: "Education",
    organization: "Masai School India",
    log: "I have completed my bachelor's degree in Web Development from Masai School India, mastering the MERN stack."
  },
  {
    period: "2018 - 2021",
    role: "Bachelor's in Arts",
    type: "Education",
    organization: "Kisan Arts, Science and Commerce College",
    log: "Completed undergraduate degree program."
  },
  {
    period: "2016 - 2018",
    role: "Junior Highschool",
    type: "Education",
    organization: "Rani Laxmibai Highschool",
    log: "Higher secondary education."
  }
];

export const SYSTEM_CAPABILITIES: ServiceModule[] = [
  {
    title: "Web Engineering & Development",
    description: "Designing, building, supporting, and evolving scalable web-based software architectures.",
    capabilities: [
      "Web application development", 
      "Web Testing & QA", 
      "System Maintenance", 
      "Data Management", 
      "Bug Fixing & Patching", 
      "Interface (UI) Architecture", 
      "Experience (UX) Engineering"
    ]
  }
];