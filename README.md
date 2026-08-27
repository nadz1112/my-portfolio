# 🚀 Lê Xuân Hoài Nam — Developer Portfolio

Personal Portfolio Website xây dựng bằng **Next.js 16 (App Router)**, **Tailwind CSS v3**, **TypeScript**, **Framer Motion**, hỗ trợ **Dark/Light Mode**, đa ngôn ngữ (🇻🇳 Tiếng Việt / 🇬🇧 English / 🇯🇵 日本語) và tích hợp **GitHub API**.

---

## ✨ Tính năng nổi bật

- 🎨 **Giao diện hiện đại & thẩm mỹ**: Thiết kế Glassmorphism, Gradient tinh tế, Responsive toàn diện.
- 🌓 **Theme Switcher**: Hỗ trợ Dark Mode, Light Mode và System Theme (next-themes).
- 🌐 **Đa ngôn ngữ (i18n)**: Chuyển đổi ngôn ngữ tức thì giữa Tiếng Việt, Tiếng Anh và Tiếng Nhật.
- ⚡ **Tích hợp GitHub API**: Tự động fetch danh sách repositories công khai từ tài khoản [@nadz1112](https://github.com/nadz1112).
- 📜 **Interactive Timeline**: Section hiển thị quá trình học vấn và kinh nghiệm làm việc trực quan.
- 🚀 **Static Export**: Tối ưu sẵn sàng deploy lên Cloudflare Pages hoặc Vercel / GitHub Pages.

---

## 🛠️ Công nghệ sử dụng

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Ngôn ngữ**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Hiệu ứng & Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) + [Lucide React](https://lucide.dev/)
- **GitHub API Client**: [@octokit/rest](https://github.com/octokit/rest.js/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)

---

## 📁 Cấu trúc thư mục

```
my-portfolio/
├── app/
│   ├── layout.tsx             # Root layout, ThemeProvider, SEO metadata
│   ├── page.tsx               # Main portfolio page
│   ├── globals.css            # Custom CSS utilities & scrollbar
│   └── components/
│       ├── Navbar.tsx         # Sticky header with theme & language switcher
│       ├── Hero.tsx           # Typewriter hero with CTA buttons
│       ├── About.tsx          # Personal info & key metrics
│       ├── Skills.tsx         # Animated skill bars by categories
│       ├── Projects.tsx       # GitHub API integration & repo filtering
│       ├── Experience.tsx     # Career vertical timeline
│       ├── Education.tsx      # Academic degree & achievements
│       ├── Contact.tsx        # Social contact channels
│       └── Footer.tsx         # Copyright & links
│
├── components/
│   ├── ui/                    # Base UI (Button, Card, Badge)
│   └── common/                # Shared (SectionTitle, ThemeToggle, LanguageSwitcher)
│
├── data/
│   ├── profile.ts             # Profile info, bio, social links
│   ├── skills.ts              # Skill levels and categories
│   ├── projects.ts            # Featured projects
│   ├── experience.ts          # Work history data
│   └── education.ts           # Education history data
│
├── lib/
│   ├── utils.ts               # Tailwind helpers, date formatters
│   └── github.ts              # GitHub Octokit API fetcher
│
├── public/
│   └── images/
│       └── avatar.jpg         # Profile avatar
└── types/
    └── index.ts               # TypeScript types definitions
```

---

## 🏃 Hướng dẫn chạy Local

1. **Cài đặt dependencies**:
   ```bash
   npm install
   ```

2. **Khởi chạy Development Server**:
   ```bash
   npm run dev
   ```
   Mở trình duyệt tại: [http://localhost:3000](http://localhost:3000)

3. **Build Static Export (để deploy)**:
   ```bash
   npm run build
   ```
   Kết quả static export sẽ nằm trong thư mục `out/`.

---

## ☁️ Hướng dẫn Deploy lên Cloudflare Pages

1. Đẩy code lên GitHub Repository:
   ```bash
   git init
   git add .
   git commit -m "feat: complete portfolio website scaffold"
   git branch -M main
   git remote add origin https://github.com/nadz1112/my-portfolio.git
   git push -u origin main
   ```
2. Đăng nhập vào [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages**.
3. Chọn **Create application** > tab **Pages** > **Connect to Git**.
4. Chọn repository `my-portfolio`.
5. Thiết lập Build Settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
6. Bấm **Save and Deploy**. Website của bạn sẽ live chỉ sau 1 phút!

---

## 👤 Tác giả

- **Họ và tên**: Lê Xuân Hoài Nam
- **GitHub**: [@nadz1112](https://github.com/nadz1112)
- **Email**: [namlx.dev@gmail.com](mailto:namlx.dev@gmail.com)
