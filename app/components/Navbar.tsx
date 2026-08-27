'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import ThemeToggle from '@/components/common/ThemeToggle';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import { Locale } from '@/types';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '#about',      label: { vi: 'Về tôi',     en: 'About',      ja: '私について' } },
  { href: '#skills',     label: { vi: 'Kỹ năng',    en: 'Skills',     ja: 'スキル' } },
  { href: '#projects',   label: { vi: 'Dự án',      en: 'Projects',   ja: 'プロジェクト' } },
  { href: '#experience', label: { vi: 'Kinh nghiệm',en: 'Experience', ja: '経験' } },
  { href: '#education',  label: { vi: 'Học vấn',    en: 'Education',  ja: '学歴' } },
  { href: '#contact',    label: { vi: 'Liên hệ',    en: 'Contact',    ja: '連絡先' } },
];

interface NavbarProps {
  locale?: Locale;
}

export default function Navbar({ locale = 'vi' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Highlight active section
      const sections = navItems.map((i) => i.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl shadow-sm border-b border-gray-100 dark:border-gray-800'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-lg hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
          aria-label="Go to top"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
            <Code2 size={16} className="text-white" />
          </div>
          <span className="hidden sm:block">Portfolio</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, label }) => {
            const sectionId = href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    activeSection === sectionId
                      ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                  )}
                >
                  {label[locale]}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher currentLocale={locale} />
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 px-4 py-3 space-y-1">
          {navItems.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-950 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              {label[locale]}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
