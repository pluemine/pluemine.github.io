import {
  ExperienceItem,
  ProjectItem,
  CertificateItem,
  SkillGroup,
  SocialLink,
  EducationItem,
  AboutContent,
  HeroContent,
} from "@/types/content";

export const heroContent: HeroContent = {
  name: "Suchut Sapsathien",
  roles: [
    "Data Science and AI Engineer",
    "UX/UI Designer",
    "Full Stack Developer",
    "AI Researcher",
  ],
  tagline:
    "Silver Medalist in Super AI Engineer Season 4. Specialist in automation design, performance optimization, and aesthetic engineering.",
  resumeUrl:
    "https://drive.google.com/drive/folders/1ZGScBznNfxF8lIQE4h3MLOLLcOHPfo-B",
};

export const aboutContent: AboutContent = {
  location: "Bangkok, Thailand",
  role: "AI Engineer",
  specialization: "Data Science and AI",
  specializations: [
    {
      label: "AI & Data Systems",
      skills: [
        "Thai-TrOCR",
        "Data Engineering",
        "Model Evaluation",
        "Fine-tuning",
        "Agentic Automation",
      ],
    },
    {
      label: "Product Strategy",
      skills: [
        "UX/UI Design",
        "Interface Design",
        "Prototyping",
        "Design Systems",
        "Modular Systems",
      ],
    },
    {
      label: "Financial Planning",
      skills: [
        "Portfolio Optimization",
        "Tax Planning",
        "Financial Analysis",
        "Investment Strategy",
      ],
    },
  ],
  bio: [
    "I'm a Computer Engineering graduate from **Chulalongkorn University** and a **Silver Medalist** in **Super AI Engineer Season 4**. I'm passionate about automation design and performance optimization, translating complex AI research into precise, high-quality implementations.",
    "As a core contributor to **Thai-TrOCR**, I built an open-source Transformer-based OCR model for the Thai language, combining rigorous AI research with accessible, developer-ready tooling.",
    "At **Siametrics Consulting**, I build automated pipelines and modular components that connect and simplify complex workflows, spanning data tasks to full-scale production systems, so teams can adopt high-performance solutions with minimal effort.",
  ],
};

export const education: readonly EducationItem[] = [
  {
    school: "Chulalongkorn University",
    degree: "Bachelor of Engineering in Computer Engineering",
    honors: "Second Class Honors",
    start: "Aug 2017",
    end: "Aug 2021",
    type: "university",
  },
  {
    school: "Saint Gabriel's College",
    degree: "Mathematical Sciences",
    start: "May 2005",
    end: "May 2016",
    type: "highschool",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Python", "TypeScript", "SQL", "Java", "C++"],
  },
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HeroUI"],
  },
  {
    label: "Data & AI",
    skills: ["PyTorch", "Pandas", "Jupyter", "LangChain"],
  },
  {
    label: "Tools",
    skills: ["Excel", "Figma", "Canva", "Git"],
  },
];

export const experience: readonly ExperienceItem[] = [
  {
    company: "Siametrics Consulting",
    role: "Data Science & AI Engineer",
    type: "fulltime",
    start: "Oct 2024",
    end: "Present",
    bullets: [
      "Built responsive, production-grade web interfaces for chatbot systems, financial dashboards, and banking analytics platforms.",
      "Modernized frontend architecture using NextJS, React Server Components, and Tailwind CSS with reusable UI components.",
      "Collaborated on banking analytics dashboards with credit card teams, rolled out across internal branches nationwide.",
      "Developed advanced AI features using Gemini, OpenAI models, LangChain, and Langfuse for orchestration and evaluation.",
      "Built a financial AI platform with multi-stage search orchestrators, agentic QnA, and hybrid RAG over structured PSIMS data.",
      "Developed credit application AI agents for automated document classification and extraction to support lending assessments.",
      "Implemented natural-language to data query platforms for tourism analytics and real-time structured streaming event systems.",
    ],
  },
  {
    company: "OpenThaiGPT",
    role: "AI Engineer",
    type: "internship",
    start: "Aug 2024",
    end: "Sep 2024",
    bullets: [
      "Engineered a high-performance random text generation tool in Python, optimizing speed up to 4.58x faster than standard libraries.",
      "Designed a multithreaded image generation pipeline generating up to 40 million training images for Thai OCR.",
      "Fine-tuned OCR models using PyTorch Lightning with DistributedDataParallel on the LANTA Supercomputer (NVIDIA A100 GPUs).",
      "Established CER benchmarks, demonstrating that the lightweight model outperforms most fine-tuned open-source Thai OCR models.",
      "The model handles English and Thai within the same sentence, outperforming base TrOCR and other fine-tuned variants.",
    ],
    links: [
      { label: "Model", url: "https://huggingface.co/openthaigpt/thai-trocr" },
      {
        label: "Eval Dataset",
        url: "https://huggingface.co/datasets/openthaigpt/thai-ocr-evaluation",
      },
    ],
  },
  {
    company: "Playtorium Solutions",
    role: "UX/UI Designer",
    type: "fulltime",
    start: "Jun 2021",
    end: "Apr 2024",
    bullets: [
      "Designed diverse software platforms including insurance applications, bond registration, and online education LMS.",
      "Guided stakeholders through user flows and interactive prototypes, refining products based on direct feedback.",
      "Engineered and implemented internal company websites using ReactJS, leveraging modern frameworks for responsive UI.",
    ],
  },
  {
    company: "Ayudhya Capital Services",
    role: "RPA Developer",
    type: "internship",
    start: "Jun 2020",
    end: "Aug 2020",
    bullets: [
      "Developed and analyzed robotic program pipelines for the fraud department.",
      "Streamlined cron job transfers and data screening across departments within the Business Transformation team.",
    ],
  },
];

export const additionalExperience: readonly ExperienceItem[] = [
  {
    company: "Super AI Engineer SS4",
    role: "AI Engineer",
    type: "bootcamp",
    start: "Apr 2024",
    end: "Jun 2024",
    bullets: [
      "Analyzed and cleansed complex datasets, engineered features, and optimized code for high-efficiency processing.",
      "Designed advanced LLM prompts with explanation logic to ensure high-precision output alignment.",
      "Competed in hackathons across Image Captioning, IoT, Table QA, Signal Processing, and Data Science domains.",
      "Studied parallel computing on LANTA Supercomputer, reducing processing time significantly through code adaptation.",
    ],
  },
  {
    company: "AIAT",
    role: "UX/UI Designer",
    type: "parttime",
    start: "Oct 2023",
    end: "Oct 2025",
    bullets: [
      "Collaborated with developers and POs to ensure platform requirements met stakeholder expectations.",
      "Launched the AIAT MOOC platform, attracting and engaging over 3,000 active users since release.",
      "Designed NerthAI, a no-code platform for end-to-end data analytics and ML pipelines.",
      "Managed tasks and deadlines using GitHub issues and advanced project management tools.",
    ],
  },
  {
    company: "Showhopper",
    role: "UX/UI Designer",
    type: "parttime",
    start: "Jan 2021",
    end: "Jun 2021",
    bullets: [
      "Led UX research to identify key user issues and improve overall product usability.",
      "Created a comprehensive website for show previews and ticket booking with cross-device compatibility.",
      "Designed seamless registration flows from LINE menu to final sign-up completion.",
    ],
  },
];

export const projects: readonly ProjectItem[] = [
  // Open Source
  {
    name: "OpenThaiGPT Thai-TrOCR",
    description: "State-of-the-art Thai OCR model based on TrOCR architecture",
    url: "https://huggingface.co/openthaigpt/thai-trocr",
    category: "opensource",
    type: "model",
    tags: ["PyTorch", "Transformers", "OCR"],
    image: {
      alt: "Minimal project image for Thai OCR model",
      mark: "Thai-TrOCR Model",
    },
  },
  {
    name: "NLLB-200 Bible Finetuned",
    description:
      "Distilled NLLB-200 model fine-tuned on English-Thai Bible parallel corpus",
    url: "https://huggingface.co/suchut/nllb-200-distilled-bible-en-th",
    category: "opensource",
    type: "model",
    tags: ["NLP", "Translation", "HuggingFace"],
    image: {
      alt: "Minimal project image for translation model",
      mark: "NLLB-200 Bible",
    },
  },
  {
    name: "Thai Firstname Corpus",
    description:
      "Comprehensive dataset of Thai first names for NLP and data validation",
    url: "https://huggingface.co/datasets/suchut/thai-firstname-corpus",
    category: "opensource",
    type: "dataset",
    tags: ["Dataset", "NLP", "Thai"],
    image: {
      alt: "Minimal project image for Thai firstname dataset",
      mark: "Firstname Corpus",
    },
  },
  {
    name: "OpenThaiGPT Thai-TrOCR EvalSet",
    description: "Official evaluation dataset for Thai OCR benchmarking",
    url: "https://huggingface.co/datasets/openthaigpt/thai-ocr-evaluation",
    category: "opensource",
    type: "dataset",
    tags: ["Dataset", "OCR", "Benchmarking"],
    image: {
      alt: "Minimal project image for OCR evaluation dataset",
      mark: "Thai-TrOCR EvalSet",
    },
  },
  // Personal Projects
  {
    name: "SSHell",
    description:
      "Native macOS app for managing SSH Config. Provides a safe draft-based workflow, clear pending-change visibility, and one-click global save flow.",
    url: "https://github.com/pluemine/sshell",
    category: "personal",
    type: "application",
    tags: ["SwiftUI", "macOS", "SSH"],
    image: {
      alt: "Minimal project image for SSHell",
      mark: "SSHell",
    },
  },
  {
    name: "Chest X-Ray Diagnostic Prototype",
    description:
      "Full-stack TB screening prototype using FastAPI and Next.js for chest X-ray inference, probability outputs, and model metadata.",
    url: "https://github.com/pluemine/chest-x-ray-diagnostic-prototype",
    category: "personal",
    type: "application",
    tags: ["FastAPI", "Next.js", "EfficientNet"],
    image: {
      alt: "Minimal project image for chest X-ray diagnostic prototype",
      mark: "X-Ray",
    },
  },
  {
    name: "Portfolio Tracker",
    description:
      "Financial dashboard that summarizes transactional data into historical monthly analytics.",
    url: "https://docs.google.com/spreadsheets/d/1fCKTm-GmdA8yU-IGJx4wAqVhzPUVDFTB6rOt7doUdxg/edit?usp=sharing",
    category: "personal",
    type: "sheet",
    tags: ["Google Sheets", "Dashboard", "Finance"],
    image: {
      alt: "Minimal project image for portfolio tracker",
      mark: "Tracker",
    },
  },
  {
    name: "Personal Portfolio",
    description:
      "This website built with Next.js and HeroUI, showcasing professional path and projects.",
    url: "https://github.com/pluemine/pluemine.github.io",
    category: "personal",
    type: "web",
    tags: ["TypeScript", "Next.js", "Tailwind"],
    image: {
      alt: "Minimal project image for personal portfolio",
      mark: "Website",
    },
  },
  // Part-time project
  {
    name: "Nerth AI",
    description:
      "No-code platform for automated data analytics and intelligent chatbot integration.",
    url: "https://nerth.ai",
    category: "parttime",
    type: "user-interface-design",
    tags: ["Product Design", "Figma", "AI"],
    image: {
      alt: "Minimal project image for Nerth AI",
      mark: "Nerth AI",
    },
  },
  {
    name: "AIAT MOOC",
    description:
      "Large-scale e-learning platform for AI and Machine Learning education in Thailand.",
    url: "https://mooc.aiat.or.th/",
    category: "parttime",
    type: "user-interface-design",
    tags: ["LMS", "Figma", "Education"],
    image: {
      alt: "Minimal project image for AIAT MOOC",
      mark: "AIAT MOOC",
    },
  },
];

export const certificates: readonly CertificateItem[] = [
  {
    provider: "AIAT",
    title: "Super AI Engineer (Silver Medal)",
    description: "Bootcamp, Hackathon, Internship and more",
    imageUrl: "/certificates/241025_aiat_superai4.png",
  },
  {
    provider: "Gofive",
    title: "Advanced Full-Stack Web Developer Bootcamp 2024",
    description: "Angular, C#, Microsoft SQL Server and more",
    imageUrl: "/certificates/240901_gofive_fullstack_development.png",
  },
  {
    provider: "AIAT",
    title: "Power Consumption Forecasting",
    description:
      "Time Series, Power Consumption Prediction, Capacity Management and more",
    imageUrl: "/certificates/240901_aiat_solar.png",
  },
  {
    provider: "SCQC 2024",
    title: "Quantum Computing 2024",
    description: "Quantum Computing, Qiskit, Mathematics and more",
    imageUrl: "/certificates/240804_scqc2024.png",
  },
  {
    provider: "AIAT",
    title: "Hand-Foot-Mouth Disease Detection",
    description:
      "Time Series, Seasonal Disease Prediction, Evidence-based Analysis and more",
    imageUrl: "/certificates/240804_aiat_superai4_handfoot.png",
  },
  {
    provider: "AIAT",
    title: "Foundation AI (Theory)",
    description: "Data Science, Machine Learning, Deep Learning and more",
    imageUrl: "/certificates/240310_aiat_superai4.png",
  },
  {
    provider: "LINE",
    title: "Incubation Program 2024",
    description: "AI for Retail, Business Incubation, Winning Team and more",
    imageUrl: "/certificates/240228_line_incubation.png",
  },
  {
    provider: "Udemy",
    title: "The Complete Financial",
    description: "Investment banking, Valuation, Financial statements and more",
    imageUrl: "/certificates/240120_udemy_finance.png",
  },
  {
    provider: "Skooldio",
    title: "UX Foundations",
    description: "User Research, Wireframes, Prototypes and more",
    imageUrl: "/certificates/230312_ux_foundations.png",
  },
];

export const socialLinks: readonly SocialLink[] = [
  { label: "GitHub", url: "https://github.com/pluemine", icon: "Github" },
  {
    label: "HuggingFace",
    url: "https://huggingface.co/suchut",
    icon: "BrainCircuit",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/suchut-sapsathien-b0267a314/",
    icon: "Linkedin",
  },
  { label: "Email", url: "mailto:suchut@outlook.com", icon: "Mail" },
];

export const footerContent = {
  copyright: "2026 Suchut Sapsathien",
  releaseDate: "2026-05-02",
  location: "Bangkok, Thailand",
} as const;
