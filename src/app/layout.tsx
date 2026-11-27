import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CareerAI Advisor - Intelligent Engineering & Tech Career Guidance',
  description: 'AI-assisted offline career matching, interactive roadmaps, personalized learning schedules, and interview preparation for engineering students and developers.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#070b1a] text-gray-100 selection:bg-blue-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
