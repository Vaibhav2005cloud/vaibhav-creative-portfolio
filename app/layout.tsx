import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Vaibhav PL — AI, Data Science & Technology',
  description: 'Portfolio of Vaibhav PL — Artificial Intelligence, Data Science, analytics and software development.',
  openGraph: { title: 'Vaibhav PL | Creative Technology Portfolio', description: 'Building intelligent systems and meaningful digital experiences.', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
