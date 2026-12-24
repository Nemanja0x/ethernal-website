import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Ethernal — Complexity Is Our Comfort Zone', description: 'Engineering complex systems across distributed computing, artificial intelligence, blockchain and security.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
