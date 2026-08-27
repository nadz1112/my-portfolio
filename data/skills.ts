import { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend & UI',
    icon: '🎨',
    skills: [
      { name: 'JavaScript / TypeScript', level: 85 },
      { name: 'React / Next.js', level: 80 },
      { name: 'Tailwind CSS / HTML5', level: 85 },
      { name: 'Vue.js', level: 70 },
    ],
  },
  {
    title: 'Backend & System',
    icon: '⚙️',
    skills: [
      { name: 'PHP / Laravel', level: 85 },
      { name: 'C / C++', level: 80 },
      { name: 'Node.js / Express', level: 75 },
      { name: 'MySQL / PostgreSQL', level: 75 },
    ],
  },
  {
    title: 'Mobile & Multi-platform',
    icon: '📱',
    skills: [
      { name: 'Kotlin (Android)', level: 80 },
      { name: 'RESTful API Integration', level: 85 },
      { name: 'Multi-platform Solutions', level: 75 },
      { name: 'Mobile UI/UX', level: 70 },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: '🛠️',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Docker / Cloudflare', level: 70 },
      { name: 'VS Code / JetBrains IDE', level: 90 },
      { name: 'Linux / Postman', level: 80 },
    ],
  },
];
