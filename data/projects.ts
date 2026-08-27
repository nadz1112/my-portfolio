import { Project } from '@/types';

// Featured projects (hiển thị nổi bật — có thể bổ sung ngoài GitHub)
export const featuredProjects: Project[] = [
  {
    id: 'english-master',
    title: 'EnglishMaster',
    description: {
      vi: 'Ứng dụng hỗ trợ học và luyện tập tiếng Anh tương tác, giao diện trực quan và tối ưu trải nghiệm học viên.',
      en: 'Interactive English learning and practicing application with intuitive UI and optimal learner experience.',
      ja: '学習者の体験を最適化した、直感的なUIを備えたインタラクティブな英語学習・練習アプリケーション。',
    },
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Web App'],
    githubUrl: 'https://github.com/nadz1112/EnglishMaster',
    featured: true,
    year: 2024,
    language: 'JavaScript',
  },
  {
    id: 'habit-tracker',
    title: 'Habit Tracker',
    description: {
      vi: 'Ứng dụng di động theo dõi và xây dựng thói quen tích cực hằng ngày trên nền tảng Android.',
      en: 'Mobile application to track and cultivate positive daily habits on Android platform.',
      ja: 'Androidプラットフォームで毎日のポジティブな習慣を追跡・育成するモバイルアプリ。',
    },
    tags: ['Kotlin', 'Android', 'Mobile App', 'SQLite'],
    githubUrl: 'https://github.com/nadz1112/habit',
    featured: true,
    year: 2024,
    language: 'Kotlin',
  },
  {
    id: 'laravel-project',
    title: 'Laravel Backend System',
    description: {
      vi: 'Hệ thống dịch vụ Backend & RESTful API hoàn chỉnh xây dựng trên nền tảng PHP Laravel Framework.',
      en: 'Comprehensive Backend & RESTful API system built with PHP Laravel Framework.',
      ja: 'PHP Laravelフレームワークで構築された包括的なバックエンドおよびRESTful APIシステム。',
    },
    tags: ['PHP', 'Laravel', 'MySQL', 'REST API'],
    githubUrl: 'https://github.com/nadz1112/laravel',
    featured: true,
    year: 2024,
    language: 'PHP',
  },
  {
    id: 'cpp-algorithms',
    title: 'C++ Data Structures & Algorithms',
    description: {
      vi: 'Kho mã nguồn cấu trúc dữ liệu và giải thuật hiệu năng cao được tối ưu hóa bằng C/C++.',
      en: 'High-performance data structures and algorithm implementations optimized with C/C++.',
      ja: 'C/C++で最適化された高性能なデータ構造とアルゴリズムの実装。',
    },
    tags: ['C++', 'Algorithms', 'Data Structures', 'Performance'],
    githubUrl: 'https://github.com/nadz1112/C-',
    featured: true,
    year: 2024,
    language: 'C++',
  },
];

// GitHub repositories sẽ được fetch tự động qua GitHub API (lib/github.ts)
// File này chỉ dùng cho featured/pinned projects
