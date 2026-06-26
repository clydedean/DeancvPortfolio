export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  imageUrl: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  imageUrl: string;
}

// Data Arrays
export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "SmartFit – AI Shirt Size Estimation",
    description: "An AI-powered e-commerce system that automatically measures shirt sizes using TensorFlow and MediaPipe.",
    tech: ["PHP", "MySQL", "TensorFlow", "MediaPipe", "AI"],
    link: "https://github.com/clydedean",
    imageUrl: `${import.meta.env.BASE_URL}assets/smartfit-preview.jpg`
  },
  {
    id: 2,
    title: "IoT Smart Greenhouse",
    description: "Automated greenhouse with cloud monitoring via ThingsBoard, managing climate control and irrigation.",
    tech: ["Arduino", "C++", "ESP8266", "ThingsBoard tool for dashboarding"],
    link: "https://github.com/clydedean",
    imageUrl: `${import.meta.env.BASE_URL}assets/greenhouse-preview.jpg`
  },
  {
    id: 3,
    title: "SNPS Management Info System",
    description: "Comprehensive school management system digitizing student records and reducing manual data entry.",
    tech: ["PHP", "SQL", "Web"],
    link: "https://github.com/clydedean",
    imageUrl: `${import.meta.env.BASE_URL}assets/snps-preview.jpg`
  },
  {
    id: 4,
    title: "SAO System (Student Affairs)",
    description: "Collaborative backend project using Django to streamline university record management and office services.",
    tech: ["Django", "Python", "Backend-role"],
    link: "https://github.com/clydedean",
    imageUrl: `${import.meta.env.BASE_URL}assets/sao-preview.jpg`
  },
  {
    id: 5,
    title: "ShareSpace",
    description: "A modern room booking system that simplifies space reservation and management. Features real-time availability, user authentication, and seamless booking experience with Firebase as the backend service.",
    tech: ["React", "Typescript", "Firebase"],
    link: "https://github.com/clydedean",
    imageUrl: `${import.meta.env.BASE_URL}assets/sharespace-preview.jpg`
  },
  {
    id: 6,
    title: "Simple Login System for a Student Portal",
    description: "A simple project to help local schools in my town implement a secure login system with features like user authentication, password reset, and role-based access control.",
    tech: ["Web", "HTML", "Firebase"],
    link: "https://github.com/clydedean",
    imageUrl: `${import.meta.env.BASE_URL}assets/laravelloginsys-preview.jpg`
  }
];

export const SKILLS: Skill[] = [
  {
    category: "Languages & Frameworks",
    items: ["Python", "PHP", "JavaScript", "C#", "C++", "React.js", "Django", "FastAPI", "ASP.NET Core"]
  },
  {
    category: "Backend & AI",
    items: ["Firebase", "MySQL", "MS SQL Server", "Data Preprocessing", "AI Integration", "Model Training"]
  },
  {
    category: "Tools & Platforms",
    items: ["Git/GitHub", "Docker", "Linux", "Arduino (IoT)", "Figma (UI/UX)"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    name: "Version Version Control Basics (Git for Beginners)",
    issuer: "EPCPS",
    date: "2025",
    imageUrl: `${import.meta.env.BASE_URL}assets/certs/git-preview.jpg`
  },
  {
    id: 2,
    name: "Cebu ICT Student Congress 2024",
    issuer: "PSITE",
    date: "2024",
    imageUrl: `${import.meta.env.BASE_URL}assets/certs/psite1-preview.jpg`
  },
  {
    id: 3,
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2024",
    imageUrl: `${import.meta.env.BASE_URL}assets/certs/freecodecamprwd.png`
  }
];

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#tech-stack' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`;