'use client';

import { useState, useEffect } from 'react';
import { Translate } from 'phosphor-react';

interface NavbarProps {
  idioma: 'pt' | 'en';
  setIdioma: (idioma: 'pt' | 'en') => void;
}

const Navbar = ({ idioma, setIdioma }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const textos = {
    pt: {
      inicio: 'Início',
      experiencia: 'Experiência',
      stack: 'Stack',
      projetos: 'Projetos',
    },
    en: {
      inicio: 'Home',
      experiencia: 'Experience',
      stack: 'Stack',
      projetos: 'Projects',
    },
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/10 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => scrollToSection('hero')}
          className="text-white font-bold text-xl hover:opacity-80 transition-opacity"
        >
          HG
        </button>

        <ul className="flex gap-8 items-center">
          <li>
            <button
              onClick={() => scrollToSection('hero')}
              className="text-white hover:opacity-80 transition-opacity"
            >
              {textos[idioma].inicio}
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('experiencia')}
              className="text-white hover:opacity-80 transition-opacity"
            >
              {textos[idioma].experiencia}
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('stack')}
              className="text-white hover:opacity-80 transition-opacity"
            >
              {textos[idioma].stack}
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('projetos')}
              className="text-white hover:opacity-80 transition-opacity"
            >
              {textos[idioma].projetos}
            </button>
          </li>
          <li>
            <button
              onClick={() => setIdioma(idioma === 'pt' ? 'en' : 'pt')}
              className="text-white hover:opacity-80 transition-opacity flex items-center gap-2"
              title={idioma === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            >
              <Translate size={20} weight="bold" />
              <span className="text-sm">{idioma === 'pt' ? 'EN' : 'PT'}</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
