import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Food Bank Assistant',
  description: 'AI-powered assistant for food banks using Chrome Built-in AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }}>
      <head>
        <meta httpEquiv="origin-trial" content="AqPqXGu1mfm7jh2kfL3PpJJrVbCjgc/GRMdKdyLdJlCNuQVQdQV8jjQF1qqaZLq2VLME2iGkQZpF1NnNvlVEAgAAACBeyJvcmlnaW4iOiJodHRwczovL2xvY2FsaG9zdDozMDAwIiwiZmVhdHVyZSI6IkFJUHJvbXB0QVBJIiwiZXhwaXJ5IjoxNzM4MzY4MDAwfQ==" />
      </head>
      <body>{children}</body>
    </html>
  );
}
