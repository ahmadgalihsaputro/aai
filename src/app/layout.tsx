import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Auto Aska Indonesia | Prototipe Website',
  description: 'Prototipe lokal manufaktur komponen otomotif dan sistem robotik Auto Aska Indonesia.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
