'use client';

import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isSplash = pathname === '/';

  return (
    <html lang="zh-CN">
      <head>
        <title>Rui:D 的网络日志</title>
        <meta name="description" content="一个关于技术、生活和创意的个人空间 〜" />
      </head>
      <body className="antialiased">
        <div className="flex flex-col min-h-screen">
          {!isSplash && <Header />}
          <main className="flex-grow">{children}</main>
          {!isSplash && <Footer />}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
