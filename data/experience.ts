import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Công ty ABC',          // TODO: Thay tên công ty thật
    companyUrl: 'https://abc.com',   // TODO: Thay URL thật
    role: {
      vi: 'Full-stack Developer',
      en: 'Full-stack Developer',
      ja: 'フルスタック開発者',
    },
    description: {
      vi: [
        'Phát triển và bảo trì các ứng dụng web sử dụng React và Node.js',
        'Thiết kế và triển khai REST API cho hệ thống backend',
        'Cải thiện hiệu suất ứng dụng, giảm thời gian tải trang 40%',
      ],
      en: [
        'Developed and maintained web applications using React and Node.js',
        'Designed and implemented REST APIs for backend systems',
        'Improved application performance, reducing page load time by 40%',
      ],
      ja: [
        'ReactとNode.jsを使用したWebアプリケーションの開発・保守',
        'バックエンドシステムのREST APIを設計・実装',
        'アプリケーションのパフォーマンス改善、ページ読み込み時間を40%削減',
      ],
    },
    startDate: '2023-01',
    endDate: 'present',
    location: 'Hà Nội, Việt Nam',
    type: 'full-time',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
  // TODO: Thêm kinh nghiệm làm việc thật
];
