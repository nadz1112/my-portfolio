'use client';

import { motion } from 'framer-motion';
import { MapPin, Mail, Calendar, Briefcase } from 'lucide-react';
import SectionTitle from '@/components/common/SectionTitle';
import { profile } from '@/data/profile';
import { Locale } from '@/types';

const highlights = (locale: Locale) => [
  {
    icon: Briefcase,
    value: `${profile.yearsOfExperience}+`,
    label: { vi: 'Năm kinh nghiệm', en: 'Years experience', ja: '年の経験' }[locale],
  },
  {
    icon: Calendar,
    value: '20+',
    label: { vi: 'Dự án hoàn thành', en: 'Projects done', ja: 'プロジェクト完成' }[locale],
  },
  {
    icon: Mail,
    value: '100%',
    label: { vi: 'Cam kết chất lượng', en: 'Quality commitment', ja: '品質へのコミット' }[locale],
  },
];

interface AboutProps {
  locale?: Locale;
}

export default function About({ locale = 'vi' }: AboutProps) {
  const titles = {
    vi: { title: 'Về Tôi', subtitle: 'Tìm hiểu thêm về con người và hành trình của tôi' },
    en: { title: 'About Me', subtitle: 'Learn more about who I am and my journey' },
    ja: { title: '私について', subtitle: '私という人間とその歩みについて' },
  };

  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle {...titles[locale]} />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/20 dark:to-indigo-900/20 border-2 border-violet-200 dark:border-violet-800">
                <img
                  src={profile.avatar}
                  alt={profile.name[locale]}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = 'none';
                    el.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-8xl">👨‍💻</div>`;
                  }}
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-4 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🚀</span>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {locale === 'vi' ? 'Sẵn sàng' : locale === 'ja' ? '準備完了' : 'Available'}
                    </p>
                    <p className="text-sm font-semibold text-emerald-500">
                      {locale === 'vi' ? 'Nhận việc mới' : locale === 'ja' ? '新しい仕事' : 'For new projects'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              {profile.bio[locale]}
            </p>

            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <MapPin size={16} className="text-violet-500 shrink-0" />
              <span>{profile.location}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Mail size={16} className="text-violet-500 shrink-0" />
              <a href={`mailto:${profile.email}`} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                {profile.email}
              </a>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {highlights(locale).map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="text-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
                >
                  <Icon size={20} className="text-violet-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
