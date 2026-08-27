'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Locale } from '@/types';

const locales: { code: Locale; label: string; flag: string }[] = [
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
];

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export default function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (locale: Locale) => {
    // Replace the current locale in the pathname
    const segments = pathname.split('/');
    segments[1] = locale;
    router.push(segments.join('/'));
  };

  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
      {locales.map(({ code, label, flag }) => (
        <button
          key={code}
          onClick={() => switchLocale(code)}
          title={label}
          aria-label={`Switch to ${label}`}
          className={`px-2 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
            currentLocale === code
              ? 'bg-white dark:bg-gray-700 shadow-sm text-violet-600 dark:text-violet-400'
              : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          {flag}
        </button>
      ))}
    </div>
  );
}
