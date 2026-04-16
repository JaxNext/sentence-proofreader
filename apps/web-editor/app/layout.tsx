import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WriteRight - AI Writing Assistant',
  description: 'AI-powered English writing assistant for professionals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
