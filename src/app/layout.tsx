import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Droga Rozwoju',
  description:
    'Indywidualny coaching dla profesjonalistów i osób pragnących świadomego rozwoju.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
