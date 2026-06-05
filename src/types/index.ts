export type NavItem = {
  label: string;
  href: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type Experience = {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
};
