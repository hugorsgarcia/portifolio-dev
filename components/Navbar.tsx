'use client';

import { useState, useEffect } from 'react';
import { Translate, List, X } from 'phosphor-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  idioma: 'pt' | 'en';
  setIdioma: (idioma: 'pt' | 'en') => void;
}

const Navbar = ({ idioma, setIdioma }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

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
    setMenuAberto(false);
  };

  const textos = {
    pt: {
      inicio: 'Início',
      sobre: 'Sobre',
      experiencia: 'Experiência',
      stack: 'Stack',
      projetos: 'Projetos',
    },
    en: {
      inicio: 'Home',
      sobre: 'About',
      experiencia: 'Experience',
      stack: 'Stack',
      projetos: 'Projects',
    },
  };

  const links = [
    { id: 'hero', label: textos[idioma].inicio },
    { id: 'sobre', label: textos[idioma].sobre },
    { id: 'experiencia', label: textos[idioma].experiencia },
    { id: 'stack', label: textos[idioma].stack },
    { id: 'projetos', label: textos[idioma].projetos },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/40 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-white/80 font-semibold text-lg hover:text-teal-300 transition-colors duration-300 tracking-tight"
          >
            HG
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex gap-8 items-center">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="text-white/40 hover:text-white/80 transition-colors duration-300 text-sm font-light tracking-wide"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => setIdioma(idioma === 'pt' ? 'en' : 'pt')}
                className="text-white/40 hover:text-teal-300 transition-colors duration-300 flex items-center gap-1.5 text-sm"
                title={
                  idioma === 'pt'
                    ? 'Switch to English'
                    : 'Mudar para Português'
                }
              >
                <Translate size={16} weight="regular" />
                <span className="text-xs font-medium">
                  {idioma === 'pt' ? 'EN' : 'PT'}
                </span>
              </button>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="md:hidden text-white/60 hover:text-white transition-colors"
          >
            {menuAberto ? (
              <X size={24} weight="regular" />
            ) : (
              <List size={24} weight="regular" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuAberto && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-black/90 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col gap-8 items-center">
              {links.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/60 hover:text-teal-300 transition-colors duration-300 text-xl font-light tracking-wide"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.08 }}
              >
                <button
                  onClick={() => {
                    setIdioma(idioma === 'pt' ? 'en' : 'pt');
                    setMenuAberto(false);
                  }}
                  className="text-white/40 hover:text-teal-300 transition-colors duration-300 flex items-center gap-2 text-lg"
                >
                  <Translate size={20} weight="regular" />
                  {idioma === 'pt' ? 'English' : 'Português'}
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
