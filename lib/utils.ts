import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes safely (handles conflicts)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date range for experience/education display
 * e.g. "2020-01" + "2023-06" → "01/2020 - 06/2023"
 * e.g. "2020-01" + "present" → "01/2020 - Hiện tại"
 */
export function formatDateRange(
  startDate: string,
  endDate: string | 'present',
  locale: 'vi' | 'en' | 'ja' = 'en'
): string {
  const presentLabel = { vi: 'Hiện tại', en: 'Present', ja: '現在' };

  const formatDate = (dateStr: string) => {
    const [year, month] = dateStr.split('-');
    if (!month) return year;
    return `${month}/${year}`;
  };

  const end =
    endDate === 'present' ? presentLabel[locale] : formatDate(endDate);
  return `${formatDate(startDate)} - ${end}`;
}

/**
 * Calculate years of experience from a start date
 */
export function getYearsOfExperience(startYear: number): number {
  return new Date().getFullYear() - startYear;
}

/**
 * Truncate text to a max number of characters
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}
