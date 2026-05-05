import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  nodejs,
  mongodb,
  carrent,
  jobit,
  tripguide,
  threejs,
  next,
  dart,
  flutter,
  sql,
  c_plusplus,
  rubrixCode,
  java,
  gynesysIcon,
  infiniteEcommerce,
  astronumerology,
  steth,
  aiClothingDetection,
  football,
  farmHome,
  drsami,
  wearism,
  olli,
  daad,
  cryptify,
  proto,
  enthsys,
  angular,
  aws,
  kubernetes,
  make,
  n8n,
  pycharm,
  pytorch,
  yolo,
  redux,
  tailwind,
  figma,
  expressjs,
  c_hash,
  solidity,
  git,
  docker,
  pair_programing_agent
} from "../assets";
// import football from "../assets/football.png";

export const navLinks = [
  {
    id: "about",
    title: "About"
  },
  {
    id: "awards",
    title: "Awards"
  },
  {
    id: "work",
    title: "Work"
  },
  {
    id: "resume",
    title: "Resume"
  },
  {
    id: "contact",
    title: "Contact"
  }
];

const services = [
  {
    title: "AI Engineer",
    icon: creator
  },
  {
    title: "Full Stack Developer",
    icon: backend
  },
  {
    title: "Mobile App Developer",
    icon: mobile
  },
  {
    title: "Web Developer",
    icon: web
  }
];

const frontendTechnologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Next JS", icon: next },
  { name: "Angular", icon: angular },
  { name: "Redux", icon: redux },
  { name: "Tailwind", icon: tailwind },
  { name: "Three JS", icon: threejs },
  { name: "Figma", icon: figma },
];

const backendTechnologies = [
  { name: "Node JS", icon: nodejs },
  { name: "Express", icon: expressjs },
  { name: "MongoDB", icon: mongodb },
  { name: "SQL", icon: sql },
  { name: "Solidity", icon: solidity },
  { name: "AWS", icon: aws },
];

const aiTechnologies = [
  { name: "PyTorch", icon: pytorch },
  { name: "YOLO", icon: yolo },
  { name: "n8n", icon: n8n },
  { name: "Make", icon: make },
  { name: "Pycharm", icon: pycharm },
];

const devopsTechnologies = [
  { name: "Git", icon: git },
  { name: "Docker", icon: docker },
  { name: "Kubernetes", icon: kubernetes },
];

const languageTechnologies = [
  { name: "C++", icon: c_plusplus },
  { name: "C#", icon: c_hash },
  { name: "Java", icon: java },
  { name: "Dart", icon: dart },
  { name: "Flutter", icon: flutter },
];

const experiences = [
  {
    title: "AI Automation & Integration Specialist",
    company_name: "Proto IT Consultants",
    icon: proto,
    iconBg: "#E6DEDD",
    date: "Mar 2026 – Present",
    company_link: "https://www.linkedin.com/company/proto-it-consultants/posts/?feedView=all",
    points: [
      "Developed end-to-end automation workflows using n8n, Make.io, and Zapier, streamlining business operations.",
      "Engineered integrated solutions using Softr and Airtable to build dynamic, data-driven client portals.",
      "Managed project requirements to compose automated pipelines, significantly cutting operational costs."
    ]
  },
  {
    title: "AI Full Stack Developer",
    company_name: "Rubrix Code",
    icon: rubrixCode,
    iconBg: "#091720",
    date: "June 2024 – Feb 2026",
    company_link: "https://www.linkedin.com/company/proto-it-consultants/posts/",
    points: [
      "Delivered 9+ end-to-end projects, boosting development efficiency and cutting turnaround time by 30%.",
      "Developed full-stack features (MERN & MEAN), significantly improving product performance and user experience.",
      "Collaborated with cross-functional teams and led architecture planning, increasing project delivery speed by 25%."
    ]
  },
  {
    title: "Software Engineer Intern",
    company_name: "Enthsys",
    icon: enthsys,
    iconBg: "#383E56",
    date: "June 2025 – Aug 2025",
    company_link: "https://www.linkedin.com/company/enthsys/posts/?feedView=all",
    points: [
      "Designed and implemented workflow automation using n8n, reducing manual effort across multiple operations.",
      "Integrated APIs and third-party services within automated pipelines, improving system efficiency and data flow reliability."
    ]
  },
  {
    title: "Web & Mobile Developer",
    company_name: "Gynesys Lab",
    icon: gynesysIcon,
    iconBg: "#383E56",
    date: "Sept 2024 - Dec 2024",
    company_link: "https://www.linkedin.com/company/genesysai/posts/?feedView=all",
    points: [
      "Developed responsive web and mobile applications using React.js and Flutter.",
      "Integrated RESTful APIs and optimized performance for cross-browser compatibility."
    ]
  }
];

const projects = [
  {
    name: "AI Clothing Detection" ,
    description:
      "Advanced AI model leveraging YOLO for real-time detection and color classification of garments in live video feeds.",
    tags: [
      {
        name: "ComputerVision",
        color: "blue-text-gradient"
      },
      {
        name: "DeepLearning",
        color: "green-text-gradient"
      },
      {
        name: "YOLOv8",
        color: "pink-text-gradient"
      }
    ],
    image: aiClothingDetection,
    source_code_link: "https://github.com/zarnabali/AI-Clothing-Detection-",
    category: ["ai"]
  },
  {
    name: "Football Analysis AI Model" ,
    description:
      "Real-time sports analytics system tracking players, ball possession, and tactical insights using computer vision.",
    tags: [
      {
        name: "OpenCV",
        color: "blue-text-gradient"
      },
      {
        name: "ObjectTracking",
        color: "green-text-gradient"
      },
      {
        name: "SportsAnalytics",
        color: "pink-text-gradient"
      }
    ],
    image: football, // Temporarily using aiClothingDetection instead of football
    source_code_link: "https://github.com/zarnabali/Football-Analysis-AI-Model",
    category: ["ai"]
  },
  {
    name: "STETH",
    description:
      "Scalable medical eCommerce ecosystem with integrated admin dashboards, order tracking, and secure payment processing.",
    tags: [
      {
        name: "MERNStack",
        color: "blue-text-gradient"
      },
      {
        name: "ReduxToolkit",
        color: "green-text-gradient"
      },
      {
        name: "Cloudinary",
        color: "pink-text-gradient"
      }
    ],
    image: steth,
    github_links: [
      { name: "Full Stack", link: "https://github.com/zarnabali/STETH_FULL_STACK" }
    ],
    deploy_link: "http://stethset.com/",
    category: ["fullstack"]
  },
  {
    name: "Astronumerology",
    description:
      "Engaging 3D web experience combining celestial aesthetics with interactive models and responsive design.",
    tags: [
      {
        name: "Three.js",
        color: "blue-text-gradient"
      },
      {
        name: "WebGL",
        color: "green-text-gradient"
      },
      {
        name: "3DDesign",
        color: "pink-text-gradient"
      }
    ],
    image: astronumerology,
    deploy_link: "https://astro-numberology.vercel.app/",
    category: ["fullstack"]
  },
  {
    name: "Infinite E-Commerce",
    description:
      "Modern fashion storefront featuring dynamic product management and a premium user interface with smooth animations.",
          tags: [
      {
        name: "JWTAuth",
        color: "blue-text-gradient"
      },
      {
        name: "StripeAPI",
        color: "green-text-gradient"
      },
      {
        name: "ECommerce",
        color: "pink-text-gradient"
      }
    ],
    image: infiniteEcommerce,
    source_code_link: "https://github.com/zarnabali/Infinite",
    category: ["fullstack"]
  },
  {
    name: "Farm Home",
    description:
      "Comprehensive agricultural management suite with AI-driven breeding insights and real-time incident monitoring.",
    tags: [
      {
        name: "Next.js14",
        color: "blue-text-gradient"
      },
      {
        name: "Socket.io",
        color: "green-text-gradient"
      },
      {
        name: "AgTech",
        color: "pink-text-gradient"
      }
    ],
    image: farmHome,
    source_code_link: "https://github.com/zarnabali/FarmHouse",
    category: ["fullstack"]
  },
  {
    name: "Daad E-commerce",
    description:
      "Multi-module enterprise solution for e-commerce, streamlining operations across vendors, delivery, and administration.",
    tags: [
      {
        name: "MEANStack",
        color: "blue-text-gradient",
      },
      {
        name: "RxJS",
        color: "green-text-gradient",
      },
      {
        name: "Enterprise",
        color: "pink-text-gradient",
      },
    ],
    image: daad,
    github_links: [
      { name: "E-comm", link: "https://github.com/zarnabali/daad-e-commerce" }
    ],
    deploy_link: "https://daadfashion.com/",
    category: ["fullstack"]
  },
  {
    name: "Wearism App",
    description:
      "AI-powered mobile lifestyle platform integrating social commerce and wardrobe management.",
    tags: [
      {
        name: "VectorDB",
        color: "blue-text-gradient",
      },
      {
        name: "Embeddings",
        color: "green-text-gradient",
      },
      {
        name: "AIPipelines",
        color: "pink-text-gradient",
      },
      {
        name: "ReactNative",
        color: "orange-text-gradient",
      },
    ],
    image: wearism,
    deploy_link: "https://wearism.vercel.app/",
    category: ["ai", "fullstack"]
  },
  {
    name: "Dental Sami",
    description:
      "Patient-centric web platform for dental clinics, optimizing appointment workflows and digital presence.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "TailwindCSS",
        color: "green-text-gradient",
      },
      {
        name: "HealthcareUI",
        color: "pink-text-gradient",
      },
    ],
    image: drsami,
    github_links: [
      { name: "Backend", link: "https://github.com/zarnabali/Dental_Website_Backend" },
      { name: "Admin", link: "https://github.com/zarnabali/Dental_Website_Dashboard" },
      { name: "Repos", link: "https://github.com/zarnabali?tab=repositories" }
    ],
    deploy_link: "https://dentistsami.com/",
    category: ["fullstack"]
  },
  {
    name: "Toolvio",
    description:
      "Schema-driven mobile platform for dynamic entity management and offline-first data synchronization.",
    tags: [
      {
        name: "OfflineFirst",
        color: "blue-text-gradient",
      },
      {
        name: "JSONSchema",
        color: "green-text-gradient",
      },
      {
        name: "DynamicUI",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    github_links: [
      { name: "Frontend", link: "https://github.com/zarnabali/Toolvio-Frontend" },
      { name: "Backend", link: "https://github.com/zarnabali/Toolvio-Backend" }
    ],
    category: ["fullstack"]
  },
  {
    name: "Olli Insure",
    description:
      "Robust insurance compliance engine architected for high-performance data handling and regulatory tracking.",
    tags: [
      {
        name: "T3Stack",
        color: "blue-text-gradient",
      },
      {
        name: "DrizzleORM",
        color: "green-text-gradient",
      },
      {
        name: "TypeScript",
        color: "pink-text-gradient",
      },
    ],
    image: olli,
    deploy_link: "https://website.olli.insure/",
    category: ["ai", "fullstack"]
  },
  {
    name: "Cryptify",
    description:
      "Next-generation 3D crypto token landing page featuring immersive GSAP animations and multi-language support.",
    tags: [
      {
        name: "Web3UI",
        color: "blue-text-gradient",
      },
      {
        name: "GSAPAnimation",
        color: "green-text-gradient",
      },
      {
        name: "Next.js",
        color: "pink-text-gradient",
      },
    ],
    image: cryptify,
    source_code_link: "https://github.com/zarnabali?tab=repositories",
    deploy_link: "https://criptify-main.vercel.app/",
    category: ["fullstack"]
  },
  {
    name: "Pair Programming Agent",
    description:
      "Advanced Agentic AI assistant providing real-time code analysis, intelligent debugging, and interactive learning for modern developers.",
    tags: [
      {
        name: "AgenticAI",
        color: "blue-text-gradient",
      },
      {
        name: "LangChain",
        color: "green-text-gradient",
      },
      {
        name: "LLMOps",
        color: "pink-text-gradient",
      },
    ],
    image: pair_programing_agent,
    source_code_link: "https://github.com/zarnabali/Pair-Progming-Agent",
    category: ["ai"]
  }
];

const awards = [
  {
    title: "2× UI/UX Champion",
    icon: "🏆",
    date: "2024 - 2025",
    points: [
      "1st Place at Deen Fest ’24 (FAST Islamabad) - Won the UI/UX Competition with Tamim Rizvi in Nov 2024.",
      "1st Place at SOVENTURE ’25 - Successfully defended the title in Nov 2025 with Tamim Rizvi & Usairam Saeed.",
      "Recognized for excellence in user-centric design, prototyping, and visual storytelling across two consecutive years."
    ]
  },
  {
    title: "ICPC Asia Topi Finalist",
    icon: "💻",
    date: "2024",
    points: [
      "Ranked 45th nationally in the first round of ICPC Asia Topi 2024, securing a spot among the top 60 teams in Pakistan.",
      "Represented the team in the ICPC Asia Topi Finals at GIKI, competing against the country's most talented competitive programmers.",
      "Walked away with a clear vision and intense motivation to return stronger, targeting a top 10 spot in the next competition."
    ]
  }
];

export { services, frontendTechnologies, backendTechnologies, aiTechnologies, devopsTechnologies, languageTechnologies, experiences, projects, awards };