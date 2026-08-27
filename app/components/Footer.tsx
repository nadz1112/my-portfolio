'use client';

import { Heart } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { profile } from '@/data/profile';
import { Locale } from '@/types';

interface FooterProps {
  locale?: Locale;
}

export default function Footer({ locale = 'vi' }: FooterProps) {
  const year = new Date().getFullYear();

  const message = {
    vi: 'Được xây dựng với',
    en: 'Built with',
    ja: 'で作られました',
  };

  return (
    <footer className="py-8 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>
          © {year} {profile.name[locale]}. {locale === 'vi' ? 'Bảo lưu mọi quyền.' : locale === 'ja' ? '全著作権所有。' : 'All rights reserved.'}
        </p>

        <p className="flex items-center gap-1.5">
          {message[locale]}
          <Heart size={14} className="text-red-500 fill-red-500" />
          <span>Next.js + Tailwind CSS</span>
        </p>

        <a
          href={`https://github.com/${profile.github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
          aria-label="View source on GitHub"
        >
          <FaGithub size={15} />
          {locale === 'vi' ? 'Xem mã nguồn' : locale === 'ja' ? 'ソースを見る' : 'View source'}
        </a>
      </div>
    </footer>
  );
}
