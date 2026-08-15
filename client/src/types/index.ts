export interface Project {
  _id: string;
  title: string;
  type: string;
  description: string;
  fullDescription?: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  status: 'active' | 'development' | 'completed';
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  _id: string;
  name: string;
  title: string;
  titles: string[];
  bio: string;
  avatar?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  skills: Skill[];
  statistics: {
    projects: number;
    visits: number;
    skills: number;
  };
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface User {
  _id: string;
  username: string;
  token: string;
}

export interface Article {
  _id: string;
  title: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}
