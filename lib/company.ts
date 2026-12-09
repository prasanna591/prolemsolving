export interface Service {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  capabilities: string[];
  focus: string[];
}

export interface Step {
  n: string;
  title: string;
  desc: string;
}

export interface Audience {
  eyebrow: string;
  title: string;
  desc: string;
}

export interface EngagementModel {
  title: string;
  summary: string;
}

export interface Company {
  name: string;
  full: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  about: {
    title: string;
    eyebrow: string;
    paragraphs: string[];
  };
  services: Service[];
  approach: Step[];
  techStack: { category: string; items: string[] }[];
  audiences: Audience[];
  engagementModels: EngagementModel[];
  why: string[];
  philosophy: {
    title: string;
    statements: string[];
  };
  innovation: {
    title: string;
    summary: string;
    direction: string[];
  };
  vision: string;
  mission: string;
  contact: {
    title: string;
    lines: string[];
    closing: string;
    name: string;
    slogan: string;
  };
}

export const company: Company = {
  name: "PSM Innovations Private Limited",
  full: "PSM Innovations Private Limited",
  tagline: "Building Products. Solving Problems.",
  summary:
    "PSM Innovations Private Limited is a technology company focused on solving real-world problems through software, artificial intelligence, automation, hardware, robotics and product engineering.",
  location: "Pondicherry, Tamil Nadu, India",
  email: "hello@problemsolvingmind.com",
  phone: "+91 93602 07861",
  about: {
    title: "About Us",
    eyebrow: "Technology With a Purpose",
    paragraphs: [
      "At PSM Innovations, we believe technology is most valuable when it solves a meaningful problem.",
      "We don't begin with a technology and search for a use case.",
      "We begin with the problem.",
      "We understand how people work, where processes fail, what consumes time, where businesses lose efficiency and what opportunities are being missed.",
      "Then we design and build technology around those realities.",
      "Our work spans software, AI, automation, hardware, intelligent systems and product engineering.",
      "From improving an existing business process to exploring technologies that could transform an entire industry, our goal remains the same:",
      "Build something useful. Make it practical. Make it better.",
    ],
  },
  services: [
    {
      id: "software-business-technology",
      eyebrow: "Software & Business Technology",
      title: "Software & Business Technology",
      summary:
        "We build custom software designed around the way organizations actually operate.",
      capabilities: [
        "Enterprise software",
        "Business management systems",
        "ERP solutions",
        "CRM platforms",
        "Internal applications",
        "Web applications",
        "Mobile applications",
        "Workflow management systems",
        "API development",
        "System integration",
        "Data-driven applications",
        "Custom business platforms",
      ],
      focus: [
        "We don't believe every business should adapt itself to generic software.",
        "Sometimes the technology needs to adapt to the business.",
      ],
    },
    {
      id: "artificial-intelligence",
      eyebrow: "Artificial Intelligence",
      title: "Intelligence That Works in the Real World",
      summary:
        "AI is becoming part of every industry, but meaningful AI requires more than a model or chatbot.",
      capabilities: [
        "Generative AI",
        "AI assistants",
        "Intelligent automation",
        "Computer vision",
        "Machine learning",
        "Predictive systems",
        "Recommendation systems",
        "Document intelligence",
        "Data analysis",
        "AI-powered applications",
        "Intelligent decision-support systems",
      ],
      focus: ["Use AI where it creates measurable value."],
    },
    {
      id: "automation",
      eyebrow: "Automation",
      title: "Replace Repetition With Intelligence",
      summary:
        "Many organizations spend valuable time performing repetitive tasks that technology can handle.",
      capabilities: [
        "Workflow automation",
        "Intelligent autonomous processes",
      ],
      focus: [
        "We identify those processes and design systems that reduce manual effort, improve consistency and increase operational efficiency.",
        "We build technology that helps people spend more time on work that actually requires human thinking.",
      ],
    },
    {
      id: "employee-as-a-service",
      eyebrow: "Employee-as-a-Service",
      title: "EaaS — Extend Your Technology Team With PSM",
      summary:
        "Building a strong technology team takes time.",
      capabilities: [
        "Software engineering",
        "Full-stack development",
        "Backend development",
        "Frontend development",
        "Mobile development",
        "AI and machine learning",
        "Data engineering",
        "DevOps",
        "Cloud engineering",
        "UI/UX",
        "Quality assurance",
        "Product engineering",
        "Hardware and IoT",
        "Technical project execution",
      ],
      focus: [
        "Our professionals can work alongside your existing teams, processes and leadership.",
        "Whether you need a few specialized engineers or a larger technology team, the engagement can grow with your requirements.",
      ],
    },
    {
      id: "product-engineering",
      eyebrow: "Product Engineering",
      title: "From Ideas to Working Technology",
      summary:
        "A good idea is only the beginning.",
      capabilities: [
        "Product discovery",
        "Technical feasibility",
        "UX/UI design",
        "Prototyping",
        "Software engineering",
        "AI integration",
        "Hardware integration",
        "Embedded systems",
        "Testing",
        "Deployment",
        "Product optimization",
      ],
      focus: ["Idea → Research → Design → Prototype → Engineering → Validation → Deployment → Improvement"],
    },
    {
      id: "autonomous-technology",
      eyebrow: "Autonomous Technology",
      title: "Building What Comes Next",
      summary:
        "Some of the world's biggest opportunities exist where software meets the physical world.",
      capabilities: [
        "Autonomous systems",
        "Intelligent machines",
        "Robotics",
        "Computer vision",
        "Advanced automation",
      ],
      focus: [
        "The goal is not technology for technology's sake.",
        "The goal is to make difficult, repetitive and complex processes more intelligent.",
      ],
    },
    {
      id: "fashion-technology",
      eyebrow: "Fashion Technology",
      title: "Reimagining How Fashion Is Designed and Made",
      summary:
        "The fashion and garment industry contains enormous opportunities for automation and intelligent technology.",
      capabilities: [
        "Intelligent fashion design",
        "Digital garment workflows",
        "Pattern technology",
        "Computer vision",
        "Fabric understanding",
        "Automated cutting",
        "Robotic stitching",
        "Production automation",
        "Quality inspection",
        "Intelligent manufacturing",
      ],
      focus: ["From digital imagination to physical creation."],
    },
    {
      id: "hardware-iot",
      eyebrow: "Hardware & IoT",
      title: "Software That Can Touch the Real World",
      summary:
        "Some problems cannot be solved through software alone.",
      capabilities: [
        "IoT systems",
        "Embedded software",
        "Connected devices",
        "Sensors",
        "Hardware prototypes",
        "Device monitoring",
        "Machine communication",
        "Automation systems",
        "Hardware-software integration",
      ],
      focus: [
        "The next generation of technology will not exist only on screens.",
        "It will interact with the world around us.",
      ],
    },
    {
      id: "research-development",
      eyebrow: "Research & Development",
      title: "Exploring What Is Possible",
      summary:
        "Innovation requires experimentation.",
      capabilities: [
        "Artificial intelligence",
        "Autonomous systems",
        "Robotics",
        "Computer vision",
        "Intelligent automation",
        "Smart manufacturing",
        "IoT",
        "Embedded systems",
        "Advanced software systems",
        "Human-machine interaction",
        "Emerging product technologies",
      ],
      focus: [
        "Some ideas become products.",
        "Some become technologies.",
        "Some simply teach us something important.",
      ],
    },
    {
      id: "enterprise-technology",
      eyebrow: "Enterprise Technology",
      title: "Technology Built Around Your Business",
      summary:
        "Every organization has its own processes, people, systems and challenges.",
      capabilities: [
        "Digital transformation",
        "Business process automation",
        "Enterprise applications",
        "Custom software",
        "Legacy system modernization",
        "System integration",
        "AI adoption",
        "Internal technology platforms",
        "Data systems",
        "Technology modernization",
        "Product development",
      ],
      focus: [
        "Our objective is not to add another piece of software.",
        "It is to create a better way of working.",
      ],
    },
  ],
  approach: [
    { n: "Understand", title: "Understand", desc: "We study the problem, users, processes and environment before deciding on technology." },
    { n: "Define", title: "Define", desc: "We identify the actual challenge and determine what success should look like." },
    { n: "Design", title: "Design", desc: "We create the product experience, technical architecture and solution strategy." },
    { n: "Build", title: "Build", desc: "We bring the solution to life through software, AI, hardware and engineering." },
    { n: "Validate", title: "Validate", desc: "We test the solution in real-world conditions and learn from actual users." },
    { n: "Deploy", title: "Deploy", desc: "We move the solution from development into practical use." },
    { n: "Improve", title: "Improve", desc: "We continuously refine the technology based on data, feedback and changing requirements." },
  ],
  techStack: [
    {
      category: "Software",
      items: ["Web", "mobile", "backend", "APIs", "cloud", "enterprise applications"],
    },
    {
      category: "AI",
      items: ["Machine learning", "generative AI", "computer vision", "intelligent systems"],
    },
    {
      category: "Automation",
      items: ["Workflow automation", "intelligent processes", "autonomous operations"],
    },
    {
      category: "Hardware",
      items: ["Embedded systems", "electronics", "sensors", "connected devices"],
    },
    {
      category: "Robotics",
      items: ["Machine control", "intelligent physical systems", "robotic automation"],
    },
    {
      category: "Data",
      items: ["Data processing", "analytics", "business intelligence", "intelligent decision systems"],
    },
  ],
  audiences: [
    {
      eyebrow: "Growing Businesses",
      title: "Growing Businesses",
      desc: "Improve operations, automate processes and build better internal systems.",
    },
    {
      eyebrow: "Mid-Sized Companies",
      title: "Mid-Sized Companies",
      desc: "Modernize technology, integrate systems and build new digital capabilities.",
    },
    {
      eyebrow: "Large Enterprises",
      title: "Large Enterprises",
      desc: "Extend technology teams, accelerate innovation and execute complex technology initiatives.",
    },
    {
      eyebrow: "Startups",
      title: "Startups",
      desc: "Transform ideas into prototypes, MVPs and scalable products.",
    },
    {
      eyebrow: "Industry Innovators",
      title: "Industry Innovators",
      desc: "Explore new technologies and develop solutions for problems that existing systems cannot solve.",
    },
  ],
  engagementModels: [
    {
      title: "Custom Technology Solutions",
      summary: "We understand your requirement and build a solution specifically for your organization.",
    },
    {
      title: "Product Engineering",
      summary: "We work with you to transform an idea into a working technology product.",
    },
    {
      title: "Employee-as-a-Service",
      summary: "Extend your technology team with dedicated PSM professionals.",
    },
    {
      title: "Technology Partnership",
      summary: "Work with PSM as a long-term technology partner for continuous development and innovation.",
    },
    {
      title: "Research & Development",
      summary: "Explore new technologies and develop solutions for emerging opportunities.",
    },
  ],
  why: [
    "We build systems.",
    "We build products.",
    "We build intelligent automation.",
    "We build technology teams.",
    "We build hardware-integrated solutions.",
    "And we explore technologies that may not exist yet.",
  ],
  philosophy: {
    title: "Real Problems. Intelligent Solutions.",
    statements: [
      "Practicality over hype.",
      "Impact over complexity.",
      "Problem-solving over technology trends.",
      "Continuous improvement over one-time delivery.",
    ],
  },
  innovation: {
    title: "We Are Building for What Comes Next",
    summary:
      "Our current work represents only part of what PSM is exploring.",
    direction: [
      "More intelligent.",
      "More autonomous.",
      "More connected.",
      "More practical.",
    ],
  },
  vision:
    "Build Technology That Makes Difficult Things Possible.",
  mission:
    "Solve Meaningful Problems Through Technology.",
  contact: {
    title: "Let's Build Something That Matters",
    lines: [
      "Have a business problem?",
      "Need to modernize an existing system?",
      "Looking to build a technology product?",
      "Need to extend your technology team?",
      "Exploring AI, automation or robotics?",
      "Or working on a problem that existing technology cannot solve?",
    ],
    closing: "Let's talk.",
    name: "PSM Innovations Private Limited",
    slogan: "Building Products. Solving Problems.",
  },
};
