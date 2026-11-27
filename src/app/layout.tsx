import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'دفتردستک | ابزارهای محاسباتی ساده و کاربردی',
  description: 'مجموعه‌ای از ابزارهای محاسباتی فارسی برای زندگی روزمره؛ سریع، ساده و رایگان.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
