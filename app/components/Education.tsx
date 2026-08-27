'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Trophy, ExternalLink } from 'lucide-react';
import SectionTitle from '@/components/common/SectionTitle';
import { educations } from '@/data/education';
import { Locale } from '@/types';

interface EducationProps {
  locale?: Locale;
}

const titles = {
  vi: { title: 'Học Vấn', subtitle: 'Nền tảng kiến thức của tôi' },
  en: { title: 'Education', subtitle: 'My academic foundation' },
  ja: { title: '学歴', subtitle: '私の学習の基盤' },
};

export default function Education({ locale = 'vi' }: EducationProps) {
  return (
    <section id="education" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle {...titles[locale]} />

        <div className="space-y-6">
          {educations.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:border-violet-200 dark:hover:border-violet-800 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0">
                    <GraduationCap size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      {edu.schoolUrl ? (
                        <a
                          href={edu.schoolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-gray-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors flex items-center gap-1"
                        >
                          {edu.school}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <h3 className="font-semibold text-gray-900 dark:text-white">{edu.school}</h3>
                      )}
                    </div>
                    <p className="text-violet-600 dark:text-violet-400 font-medium text-sm mt-0.5">
                      {edu.degree[locale]} — {edu.field[locale]}
                    </p>
                  </div>
                </div>

                <div className="text-right text-sm">
                  <p className="font-medium text-gray-700 dark:text-gray-300">
                    {edu.startDate} – {edu.endDate}
                  </p>
                  {edu.gpa && (
                    <p className="text-gray-500 dark:text-gray-400 mt-0.5">GPA: {edu.gpa}</p>
                  )}
                </div>
              </div>

              {/* Achievements */}
              {edu.achievements && (
                <div className="mt-4 space-y-1.5">
                  {edu.achievements[locale].map((item, i) => (
                    <p key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Trophy size={13} className="text-yellow-500 shrink-0" />
                      {item}
                    </p>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
