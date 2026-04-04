import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hugo Garcia — Desenvolvedor Full Stack | React, Node.js, TypeScript',
  description: 'Portfólio de Hugo Garcia — Desenvolvedor Full Stack com experiência em React, Next.js, Node.js, TypeScript, Java e AI Agents. Graduado em Ciência da Computação, atuando no Grupo Energisa.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
