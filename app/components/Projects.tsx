'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

import SectionTitle from '@/components/common/SectionTitle';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { featuredProjects } from '@/data/projects';
import { profile } from '@/data/profile';
import { fetchGitHubRepos, mapRepoToProject } from '@/lib/github';
import { Project, Locale } from '@/types';

interface ProjectsProps {
  locale?: Locale;
}

const titles = {
  vi: { title: 'Dự Án', subtitle: 'Những gì tôi đã xây dựng — được lấy trực tiếp từ GitHub' },
  en: { title: 'Projects', subtitle: "Things I've built — pulled directly from GitHub" },
  ja: { title: 'プロジェクト', subtitle: 'GitHubから直接取得した私の作品' },
};

const langColors: Record<string, string> = {
  TypeScript: 'violet',
  JavaScript: 'orange',
  Python: 'blue',
  Go: 'blue',
  Rust: 'orange',
  Java: 'red',
  'C#': 'green',
} as const;

export default function Projects({ locale = 'vi' }: ProjectsProps) {
  const [projects, setProjects] = useState<Project[]>(featuredProjects);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchGitHubRepos(profile.github)
      .then((repos) => {
        const githubProjects = repos.map(mapRepoToProject);
        // Merge: featured first, then GitHub repos (no duplicates by title)
        const featuredTitles = new Set(featuredProjects.map((p) => p.title));
        const merged = [
          ...featuredProjects,
          ...githubProjects.filter((p) => !featuredTitles.has(p.title)),
        ];
        setProjects(merged);
      })
      .catch(() => {/* keep fallback data */})
      .finally(() => setLoading(false));
  }, []);

  const languages = ['all', ...Array.from(new Set(projects.map((p) => p.language).filter(Boolean)))];
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.language === filter);

  return (
    <section id="projects" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle {...titles[locale]} />

        {/* Language Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setFilter(lang || 'all')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === lang
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-500/30'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
              }`}
            >
              {lang === 'all' ? (locale === 'vi' ? 'Tất cả' : locale === 'ja' ? 'すべて' : 'All') : lang}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-52 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card hover className="h-full flex flex-col p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-base line-clamp-1">
                        {project.title}
                      </h3>
                      {project.language && (
                        <Badge
                          variant={(langColors[project.language] as any) || 'default'}
                          className="mt-1"
                        >
                          {project.language}
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-2 ml-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
                          aria-label="GitHub"
                        >
                          <FaGithub size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                          aria-label="Live demo"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 flex-1 leading-relaxed">
                    {project.description[locale]}
                  </p>

                  {/* Tags */}
                  {project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Stats */}
                  {(project.stars !== undefined || project.forks !== undefined) && (
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400">
                      {project.stars !== undefined && (
                        <span className="flex items-center gap-1">
                          <Star size={12} className="text-yellow-400" />
                          {project.stars}
                        </span>
                      )}
                      {project.forks !== undefined && (
                        <span className="flex items-center gap-1">
                          <GitFork size={12} />
                          {project.forks}
                        </span>
                      )}
                      <span className="ml-auto">{project.year}</span>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
