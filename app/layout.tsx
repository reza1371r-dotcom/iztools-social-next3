import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'شبکه اجتماعی ایزتولز',
  description: 'فید اجتماعی، استوری‌ها و تعاملات کاربران ایزتولز',
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
