import { Education } from '@/types';

export const educations: Education[] = [
  {
    id: 'edu-1',
    school: 'Đại học XYZ',            // TODO: Thay tên trường thật
    schoolUrl: 'https://xyz.edu.vn',
    degree: {
      vi: 'Cử nhân',
      en: "Bachelor's Degree",
      ja: '学士号',
    },
    field: {
      vi: 'Công nghệ Thông tin',
      en: 'Information Technology',
      ja: '情報技術',
    },
    startDate: '2018',
    endDate: '2022',
    gpa: '3.5/4.0',
    achievements: {
      vi: [
        'Tốt nghiệp Xuất sắc',
        'Giải nhất cuộc thi lập trình cấp trường',
      ],
      en: [
        'Graduated with Distinction',
        'First prize in university programming contest',
      ],
      ja: [
        '優秀な成績で卒業',
        '学内プログラミングコンテスト1位',
      ],
    },
  },
  // TODO: Thêm bằng cấp / chứng chỉ khác
];
