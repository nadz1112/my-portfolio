'use client';

import { motion } from 'framer-motion';
import { Briefcase, MapPin, ExternalLink } from 'lucide-react';
import SectionTitle from '@/components/common/SectionTitle';
import Badge from '@/components/ui/Badge';
import { experiences } from '@/data/experience';
import { formatDateRange } from '@/lib/utils';
import { Locale } from '@/types';

interface ExperienceProps {
  locale?: Locale;
}

const titles = {
  vi: { title: 'Kinh Nghiệm', subtitle: 'Hành trình nghề nghiệp của tôi' },
  en: { title: 'Experience', subtitle: 'My professional journey' },
  ja: { title: '職務経歴', subtitle: '私の職業上の歩み' },
};

const typeLabels = {
  'full-time': { vi: 'Toàn thời gian', en: 'Full-time', ja: 'フルタイム' },
  'part-time': { vi: 'Bán thời gian', en: 'Part-time', ja: 'パートタイム' },
  'freelance': { vi: 'Freelance', en: 'Freelance', ja: 'フリーランス' },
  'internship': { vi: 'Thực tập', en: 'Internship', ja: 'インターンシップ' },
};

export default function Experience({ locale = 'vi' }: ExperienceProps) {
  return (
    <section id="experience" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle {...titles[locale]} />

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 via-indigo-400 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 w-4 h-4 rounded-full bg-white dark:bg-gray-950 border-2 border-violet-500 shadow-md shadow-violet-500/30 hidden sm:block" />

                <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:border-violet-200 dark:hover:border-violet-800 hover:shadow-lg transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {exp.role[locale]}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-violet-600 dark:text-violet-400 font-medium hover:underline flex items-center gap-1"
                          >
                            {exp.company}
                            <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span className="text-violet-600 dark:text-violet-400 font-medium">
                            {exp.company}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium">{formatDateRange(exp.startDate, exp.endDate, locale)}</span>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} /> {exp.location}
                        </span>
                        <Badge variant="violet">{typeLabels[exp.type][locale]}</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-4">
                    {exp.description[locale].map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="text-violet-500 mt-1 shrink-0">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
