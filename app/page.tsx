'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experiencia from '@/components/Experiencia';
import Stack from '@/components/Stack';
import Projetos from '@/components/Projetos';
import Footer from '@/components/Footer';

export default function Home() {
  const [idioma, setIdioma] = useState<'pt' | 'en'>('pt');

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-400 via-blue-500 to-blue-950">
      <Navbar idioma={idioma} setIdioma={setIdioma} />
      <Hero idioma={idioma} />
      <Experiencia idioma={idioma} />
      <Stack idioma={idioma} />
      <Projetos idioma={idioma} />
      <Footer idioma={idioma} />
    </main>
  );
}
