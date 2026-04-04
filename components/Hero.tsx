'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  LinkedinLogo,
  GithubLogo,
  InstagramLogo,
  WhatsappLogo,
  FilePdf,
  ArrowDown,
} from 'phosphor-react';

interface HeroProps {
  idioma: 'pt' | 'en';
}

const titulos = {
  pt: [
    'Desenvolvedor Full Stack',
    'AI-Native Developer',
    'Problem Solver',
  ],
  en: [
    'Full Stack Developer',
    'AI-Native Developer',
    'Problem Solver',
  ],
};

const Hero = ({ idioma }: HeroProps) => {
  const [tituloIndex, setTituloIndex] = useState(0);
  const [textoExibido, setTextoExibido] = useState('');
  const [apagando, setApagando] = useState(false);

  const listaAtual = titulos[idioma];

  useEffect(() => {
    const tituloCompleto = listaAtual[tituloIndex];

    if (!apagando) {
      if (textoExibido.length < tituloCompleto.length) {
        const timer = setTimeout(() => {
          setTextoExibido(tituloCompleto.slice(0, textoExibido.length + 1));
        }, 60);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setApagando(true), 2000);
        return () => clearTimeout(timer);
      }
    } else {
      if (textoExibido.length > 0) {
        const timer = setTimeout(() => {
          setTextoExibido(textoExibido.slice(0, -1));
        }, 30);
        return () => clearTimeout(timer);
      } else {
        setApagando(false);
        setTituloIndex((prev) => (prev + 1) % listaAtual.length);
      }
    }
  }, [textoExibido, apagando, tituloIndex, listaAtual]);

  useEffect(() => {
    setTextoExibido('');
    setApagando(false);
    setTituloIndex(0);
  }, [idioma]);

  const textos = {
    pt: {
      nome: 'Hugo Garcia',
      tagline: 'Construindo sistemas que importam desde 2020',
      cta: 'Ver Projetos',
    },
    en: {
      nome: 'Hugo Garcia',
      tagline: 'Building systems that matter since 2020',
      cta: 'See Projects',
    },
  };

  const sociais = [
    {
      icon: LinkedinLogo,
      link: 'https://www.linkedin.com/in/hugorsgarcia',
      label: 'LinkedIn',
    },
    {
      icon: GithubLogo,
      link: 'https://github.com/hugorsgarcia',
      label: 'GitHub',
    },
    {
      icon: InstagramLogo,
      link: 'https://www.instagram.com/hugorsgarcia/',
      label: 'Instagram',
    },
    {
      icon: WhatsappLogo,
      link: 'https://wa.me/5532999269379',
      label: 'WhatsApp',
    },
    {
      icon: FilePdf,
      link: 'https://drive.google.com/file/d/1493quOg0LdZ3KzXvFZKIJBxegfkkuSj7/view?usp=sharing',
      label: 'Currículo',
    },
  ];

  const scrollToProjetos = () => {
    const el = document.getElementById('projetos');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl glow-orb"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl glow-orb-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-500/5 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-6"
      >
        {/* Profile Photo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <div className="w-44 h-44 mx-auto rounded-full p-[2px] bg-gradient-to-br from-teal-400/60 to-cyan-400/60 shadow-2xl shadow-teal-500/10">
            <div className="w-full h-full rounded-full overflow-hidden bg-gray-900">
              <Image
                src="/profile.jpg"
                alt="Hugo Garcia"
                width={176}
                height={176}
                className="w-full h-full rounded-full object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-6xl font-bold text-white mb-3 tracking-tight"
        >
          {textos[idioma].nome}
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="h-10 mb-3"
        >
          <span className="text-2xl text-teal-300/90 font-light typing-cursor">
            {textoExibido}
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-white/50 text-base mb-10 font-light tracking-wide"
        >
          {textos[idioma].tagline}
        </motion.p>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-5 mb-12"
        >
          {sociais.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-teal-300 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              title={social.label}
            >
              <social.icon size={28} weight="regular" />
            </a>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={scrollToProjetos}
          className="glass-card px-8 py-3 rounded-full text-white/70 hover:text-teal-300 transition-all duration-300 text-sm font-medium tracking-wider uppercase flex items-center gap-2 mx-auto hover:border-teal-400/20"
        >
          {textos[idioma].cta}
          <ArrowDown size={16} weight="bold" className="animate-bounce" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
