'use client';

import { motion } from 'framer-motion';
import { Mail, Globe } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionTitle from '@/components/common/SectionTitle';
import { profile } from '@/data/profile';
import { Locale } from '@/types';

interface ContactProps {
  locale?: Locale;
}

const titles = {
  vi: { title: 'Liên Hệ', subtitle: 'Hãy kết nối với tôi — luôn sẵn sàng hợp tác!' },
  en: { title: 'Contact', subtitle: "Let's connect — always open to collaboration!" },
  ja: { title: '連絡先', subtitle: 'つながりましょう — コラボレーション大歓迎！' },
};

export default function Contact({ locale = 'vi' }: ContactProps) {
  const links = [
    {
      icon: FaGithub,
      label: 'GitHub',
      href: `https://github.com/${profile.github}`,
      value: `@${profile.github}`,
      color: 'hover:text-gray-900 dark:hover:text-white',
    },
    {
      icon: Mail,
      label: 'Email',
      href: `mailto:${profile.email}`,
      value: profile.email,
      color: 'hover:text-red-500',
    },
    ...(profile.linkedin
      ? [
          {
            icon: FaLinkedin,
            label: 'LinkedIn',
            href: profile.linkedin,
            value: 'LinkedIn Profile',
            color: 'hover:text-blue-600',
          },
        ]
      : []),
    ...(profile.website
      ? [
          {
            icon: Globe,
            label: 'Website',
            href: profile.website,
            value: profile.website,
            color: 'hover:text-violet-600',
          },
        ]
      : []),
  ];

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <SectionTitle {...titles[locale]} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-gray-950 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
            {locale === 'vi'
              ? 'Tôi luôn sẵn sàng lắng nghe về các dự án mới, cơ hội hợp tác hoặc chỉ đơn giản là một cuộc trò chuyện thú vị.'
              : locale === 'ja'
              ? '新しいプロジェクト、コラボの機会、または楽しい会話など、いつでも歓迎です。'
              : "I'm always open to hearing about new projects, collaboration opportunities, or just an interesting chat."}
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {links.map(({ icon: Icon, label, href, value, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-violet-200 dark:hover:border-violet-800 bg-gray-50 dark:bg-gray-900 transition-all duration-200 group ${color}`}
              >
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-violet-50 dark:group-hover:bg-violet-900/20 transition-colors">
                  <Icon size={18} className="text-gray-500 dark:text-gray-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide font-medium">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-0.5 truncate max-w-[160px]">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
