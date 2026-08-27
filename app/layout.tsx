import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Lê Xuân Hoài Nam | Full-stack Developer Portfolio',
  description:
    'Trang portfolio cá nhân của Lê Xuân Hoài Nam (nadz1112) — Full-stack Developer. Tổng hợp các dự án, kỹ năng, kinh nghiệm và mã nguồn mở.',
  keywords: ['Lê Xuân Hoài Nam', 'nadz1112', 'portfolio', 'full-stack developer', 'react', 'nextjs', 'laravel', 'kotlin'],
  authors: [{ name: 'Lê Xuân Hoài Nam', url: 'https://github.com/nadz1112' }],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://nadz1112.github.io',
    siteName: 'Lê Xuân Hoài Nam Portfolio',
    title: 'Lê Xuân Hoài Nam | Full-stack Developer',
    description: 'Portfolio cá nhân — Projects, Skills & Experience',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
