import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Linkleaf — Your link-in-bio, thoughtfully crafted',
  description: 'An open-source link-in-bio platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
