import {
  mobile,
  backend,
  creator,
  javascript,
  spring,
  html,
  css,
  reactjs,
  nodejs,
  mongodb,
  git,
  mysql,
  freelance,
  java,
  sheryians,
  falverra,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievements",
    title: "Achievements",
  },

  {
    id: "skills",
    title: "skills",
  },

  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "AI Powered Application Developer",
    icon: creator,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Java Stack",
    icon: creator,
  },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
  },
  
  {
    name: "JavaScript",
    icon: javascript,
  },

  {
    name: "Node JS",
    icon: nodejs,
  },

  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },

  {
    name: "Java",
    icon: java,
  },

  {
    name: "MongoDB",
    icon: mongodb,
  },

  {
    name: "git",
    icon: git,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "Spring Boot",
    icon: spring,
  },
];

const experiences = [
  {
    title: "Freelance Frontend Developer",
    company_name: "Self-employed",
    icon: freelance, // Replace with any icon you like
    iconBg: "#0188E3",
    date: "Jan 2023 - Present",
    points: [
      "Built responsive and interactive web apps using React.js, Tailwind CSS, and GSAP.",
      "Developed and deployed modern landing pages and portfolio websites for clients.",
      "Integrated APIs and handled form validation, animations, and smooth scroll effects.",
      "Delivered pixel-perfect UI designs based on Figma and Adobe XD mockups.",
    ],
  },
  {
    title: "Full Stack Development Trainee",
    company_name: "Sheryians Coding School",
    icon: sheryians, // Or institute logo
    iconBg: "#ffff",
    date: "Aug 2023 - Mar 2025",
    points: [
      "Completed an intensive training program focused on MERN stack development.",
      "Built multiple full-stack projects, including CRUD apps and authentication systems.",
      "Worked with tools like Node.js, Express.js, MongoDB, React.js, and Git.",
      "Gained hands-on experience in deploying apps and following clean code practices.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "The Symbiotic Chronicler",
    description:
      "Your personal AI assistant who can read and analyze your uploaded documents or images and generates a emotional summary reguarding the person based on he is alive or not and interactive chat session for users",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "Springboot",
        color: "green-text-gradient",
      },
      {
        name: "Gemini API",
        color: "pink-text-gradient",
      },
      {
        name: "RAG",
        color: "yellow-text-gradient",
      },
      {
        name: "Vector Database",
        color: "red-text-gradient",
      },
    ],
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    source_code_link: "https://github.com/DARSHANnaik38/The-Symbiotic-Chronicler.git"
  },
  {
    name: "SecureVault",
    description:
      "A Blockchain powered immutable file storage system where the file is stored in the encrypted ipfs manner and it is impossible to delete the file once the user logged in and uploaded int heir profile",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "Springboot",
        color: "pink-text-gradient",
      },
      {
        name: "Blockchain",
        color: "green-text-gradient",
      },
      {
        name: "IPFS",
        color: "green-text-gradient",
      },
    ],
  image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=600&q=80", // Unsplash cybersecurity image
    source_code_link: "https://github.com/DARSHANnaik38/secure-files-storage-using-blockchain.git"
  },
  {
    name: "AI powered resume analyzer and job recommandation tool",
    description:
      "A comprehensive resume analyzing tool and based on the OCR powered skill extraction , using the adzuna API for job recommendations.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "Adzuna API",
        color: "green-text-gradient",
      },
      {
        name: "OpenAI API",
        color: "green-text-gradient",
      },
      {
        name: "springboot",
        color: "pink-text-gradient",
      },
    ],
  image: falverra, // Resume analyzer: use falverra image for variety
    // github link ⬇️
    source_code_link: "https://github.com/DARSHANnaik38/Ai-resume-analyzer.git",
    
  },
];

export { services, technologies, experiences, testimonials, projects };
