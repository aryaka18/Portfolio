export interface Project {
  title: string
  place: string
  description: string
  tags: string[]
  link: string
  github?: string
  images: string[]
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface NavItem {
  name: string
  href: string
}

export interface Skill {
  name: string
  icon: string 
  category?: 'frontend' | 'backend' | 'database' | 'tools'
}