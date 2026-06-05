import { useState, useEffect } from 'react';
import type { Skill, Experience } from '@/types/index';

const skills: Skill[] = [
  { name: 'React / Next.js', level: 92, category: 'Frontend' },
  { name: 'TypeScript', level: 88, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'Node.js', level: 82, category: 'Backend' },
  { name: 'Python', level: 75, category: 'Backend' },
  { name: 'PostgreSQL', level: 78, category: 'Backend' },
  { name: 'Docker', level: 70, category: 'DevOps' },
  { name: 'Git / GitHub', level: 90, category: 'DevOps' },
];

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior Frontend Developer',
    company: 'Tech Solutions Pvt Ltd',
    period: '2022 – Present',
    description: 'Led development of large-scale React applications serving 100k+ users. Mentored junior developers and introduced modern tooling.',
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'Digital Creatives',
    period: '2020 – 2022',
    description: 'Built end-to-end web applications using React, Node.js, and PostgreSQL. Collaborated with design teams to deliver pixel-perfect UIs.',
  },
  {
    id: 3,
    role: 'Junior Developer',
    company: 'StartUp Hub',
    period: '2018 – 2020',
    description: 'Developed responsive websites and web apps. Gained expertise in JavaScript fundamentals and REST API integration.',
  },
];

export default function AboutPage() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* About Me */}
      <div className="text-center mb-16">
        <div className="section-divider"></div>
        <h1 className="text-4xl font-bold text-white font-playfair mb-4">About Me</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          I'm Shayan Mehmood, a passionate full-stack developer based in Islamabad, Pakistan. I love turning complex problems into simple, beautiful, and intuitive solutions.
        </p>
      </div>

      {/* Profile */}
      <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
        <div>
          <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-purple-500 shadow-2xl" style={{ boxShadow: '0 0 40px rgba(192,132,252,0.3)' }}>
            <img src="/image-1.jpg" alt="Shayan Mehmood" className="w-full h-full object-cover object-top" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white font-playfair mb-4">Who I Am</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            With over 5 years of experience in web development, I specialize in building scalable, performant, and accessible applications. My journey started with curiosity and a laptop — now I build products that people love.
          </p>
          <p className="text-gray-400 leading-relaxed mb-6">
            When I'm not coding, you'll find me exploring new technologies, reading, or spending quality time with family.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Islamabad, PK' },
              { label: 'Experience', value: '5+ Years' },
              { label: 'Projects', value: '30+ Done' },
              { label: 'Availability', value: 'Open to Work' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg p-3" style={{ backgroundColor: 'rgba(192,132,252,0.1)', border: '1px solid rgba(192,132,252,0.2)' }}>
                <p className="text-xs text-purple-400 uppercase tracking-wide">{item.label}</p>
                <p className="text-white font-semibold text-sm mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-16">
        <div className="text-center mb-8">
          <div className="section-divider"></div>
          <h2 className="text-3xl font-bold text-white font-playfair">Skills</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-1">
                <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                <span className="text-purple-400 text-sm">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: animated ? `${skill.level}%` : '0%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <div className="text-center mb-8">
          <div className="section-divider"></div>
          <h2 className="text-3xl font-bold text-white font-playfair">Experience</h2>
        </div>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="timeline-dot"></div>
                <div className="w-px flex-1 mt-2" style={{ backgroundColor: 'rgba(192,132,252,0.3)' }}></div>
              </div>
              <div className="pb-8">
                <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                <p className="text-purple-400 text-sm mb-1">{exp.company}</p>
                <p className="text-gray-500 text-xs mb-3">{exp.period}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
