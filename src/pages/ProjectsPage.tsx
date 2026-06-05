import type { Project } from '@/types/index';
import { ExternalLink, Code2 } from 'lucide-react';
import clsx from 'clsx';

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce solution with cart, checkout, and inventory management. Built with React, Node.js, and PostgreSQL.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website with smooth animations and a clean design. This very site you are browsing!',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 3,
    title: 'Task Management App',
    description: 'A productivity app with drag-and-drop boards, real-time collaboration, and deadline reminders.',
    tags: ['React', 'TypeScript', 'WebSocket', 'Redux'],
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description: 'A beautiful weather dashboard with 7-day forecasts, interactive charts, and location search.',
    tags: ['React', 'Chart.js', 'REST API', 'PWA'],
  },
  {
    id: 5,
    title: 'Blog CMS',
    description: 'A content management system for bloggers with markdown support, image uploads, and SEO optimization.',
    tags: ['Next.js', 'MDX', 'Tailwind', 'Vercel'],
  },
  {
    id: 6,
    title: 'Real Estate Listings',
    description: 'A property listing platform with map integration, filters, and agent contact functionality.',
    tags: ['React', 'Google Maps', 'Node.js', 'MongoDB'],
  },
];

const tagColors = [
  'bg-purple-900 text-purple-300',
  'bg-blue-900 text-blue-300',
  'bg-indigo-900 text-indigo-300',
  'bg-sky-900 text-sky-300',
];

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <div className="section-divider"></div>
        <h1 className="text-4xl font-bold text-white font-playfair mb-4">My Projects</h1>
        <p className="text-gray-400 text-lg">A showcase of things I've built with passion and purpose.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="card-hover rounded-xl p-6 flex flex-col"
            style={{ backgroundColor: '#16213e', border: '1px solid rgba(192,132,252,0.15)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}>
                <Code2 size={18} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-lg">{project.title}</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={clsx('text-xs px-2 py-1 rounded-full font-medium', tagColors[i % tagColors.length])}
                >
                  {tag}
                </span>
              ))}
            </div>
            <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
              <ExternalLink size={14} />
              View Project
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
