import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aydınlık Rota — Topluluk Destekli Gece Yürüyüş Navigasyonu',
  description:
    'En kısa yol değil, kendini daha rahat hissedeceğin yol. Üniversite öğrencileri ve kent sakinleri için aydınlık sokakları önceliklendiren yürüyüş navigasyonu.',
  keywords: [
    'aydınlık rota',
    'gece navigasyonu',
    'öğrenci güvenliği',
    'kadıköy yürüyüş',
    'aydınlatma haritası',
    'yürüyüş rotası',
  ],
  authors: [{ name: 'Aydınlık Rota Topluluğu' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#070B14',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="dark h-full">
      <body className="h-full bg-navy-950 text-slate-100 flex flex-col select-none antialiased">
        {children}
      </body>
    </html>
  );
}

