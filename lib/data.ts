import { Project, NavItem, Skill } from './types'

export const navItems: NavItem[] = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

export const projects: Project[] = [
  {
    title: "Document Tracking System",
    place: "PT. Telkom Infrastruktur Indonesia",
    description: "This system is to digitize and secure the flow of physical documents within the organization. The system ensures strict sequencing in document handover, real-time tracking, and optional digital uploads, enhancing accountability and traceability.",
    tags: ["Laravel", "JavaScript", "Bootstrap", "PostgreSQL", "Docker","MINIO (AWS)", "GitLab"],
    link: "#",
    github: "https://gitlab.telkom.co.id/farid-arifiyanto/dock-track",
    images: [
        "/projects/dock-track-logo.png",
        "/projects/dock-track-login.png",
        "/projects/dock-track-flow.png",
        "/projects/dock-track-ds.jpg",
        "/projects/dock-track-plakat.jpg",
    ]
  },
  {
    title: "Expedition System",
    place: "PT. Amora Ginka Kindo",
    description: "Web-based Expedition System designed to streamline operational activities for employees.  Implemented core modules for tracking expedition, data management as well with finance management",
    tags: ["Laravel", "JavaScript", "Bootstrap", "Tailwind CSS","MySQL","GitHub"],
    link: "#",
    github: "#",
    images: [
        "/projects/exp-sys-logo.png",
        "/projects/exp-sys-dashboard.png",
        "/projects/exp-sys-create.png"
    ]
  },
  {
    title: "ToDo Tracker App",
    place: "Universitas Mercu Buana",
    description: "Responsive web app for task management. In this system, users can create, edit, and delete tasks. The app features a clean UI and overview section for easy task organization.",
    tags: ["Node.JS", "Next.JS", "React", "Tailwind CSS","SQLite","GitHub"],
    link: "#",
    github: "https://github.com/aryaka18/ToDo-Tracker-App.git",
    images: [
      "projects/to-do-logo.png",
      "projects/to-do-dashboard.png",
    ]
  },
]

export const skills: Skill[] = [
  { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", category: "backend" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", category: "backend" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", category: "backend" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", category: "backend" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", category: "frontend" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", category: "frontend" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", category: "frontend" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", category: "frontend" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", category: "database" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", category: "database" },
  {name:"MINIO (AWS)", icon:"https://min.io/images/logo.svg", category: "database"},
  { name: "TailwindCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", category: "frontend" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", category: "tools" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", category: "tools" },
  {name: "Trello", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg", category: "tools"},
  {name: "Microsoft Office", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftoffice/microsoftoffice-original.svg", category: "tools"},
]

export const personalInfo = {
  name: "Muhammad Aryaka Zamzami",
  role: "Full Stack Developer",
  email: "m.aryakazamzam@gmail.com",
  github: "https://github.com/aryaka18",
  linkedin: "https://www.linkedin.com/in/muhammad-aryaka-zamzami-89711921a/",
}