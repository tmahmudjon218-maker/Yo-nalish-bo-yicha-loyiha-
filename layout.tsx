import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'PROFESSION: NEXT — Kelajak Kasbi',
  description: 'Bolalarni kasbga yo\'naltiruvchi AI platforma',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="min-h-screen bg-gray-50 font-kids">
        {children}
      </body>
    </html>
  );
}
