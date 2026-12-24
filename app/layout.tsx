import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Ethernal — Complexity Is Our Comfort Zone', description: 'Ethernal builds technology companies and engineers complex systems for partners across distributed systems, AI, blockchain and security.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
