'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  LinkedinLogo,
  GithubLogo,
  InstagramLogo,
  WhatsappLogo,
  FilePdf,
} from 'phosphor-react';

interface HeroProps {
  idioma: 'pt' | 'en';
}

const Hero = ({ idioma }: HeroProps) => {
  const textos = {
    pt: {
      nome: 'Hugo Garcia',
      titulo: 'Desenvolvedor Full Stack',
    },
    en: {
      nome: 'Hugo Garcia',
      titulo: 'Full Stack Developer',
    },
  };

  const sociais = [
    {
      icon: LinkedinLogo,
      link: 'https://www.linkedin.com/in/hugorsgarcia',
      cor: '#0A66C2',
      label: 'LinkedIn',
    },
    {
      icon: GithubLogo,
      link: 'https://github.com/hugorsgarcia',
      cor: '#333',
      label: 'GitHub',
    },
    {
      icon: InstagramLogo,
      link: 'https://www.instagram.com/hugorsgarcia/',
      cor: '#E4405F',
      label: 'Instagram',
    },
    {
      icon: WhatsappLogo,
      link: 'https://wa.me/5532999269379',
      cor: '#25D366',
      label: 'WhatsApp',
    },
    {
      icon: FilePdf,
      link: 'https://drive.google.com/file/d/1493quOg0LdZ3KzXvFZKIJBxegfkkuSj7/view?usp=sharing',
      cor: '#EA4335',
      label: 'Currículo',
    },
  ];

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <div className="w-48 h-48 mx-auto rounded-full bg-white p-2 shadow-2xl overflow-hidden">
            <Image
              src="/profile.jpg"
              alt="Hugo Garcia"
              width={192}
              height={192}
              className="w-full h-full rounded-full object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-6xl font-bold text-white mb-4"
        >
          {textos[idioma].nome}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-2xl text-white/90 mb-12"
        >
          {textos[idioma].titulo}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-6"
        >
          {sociais.map((social, index) => (
            <motion.a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:scale-110 transition-transform"
              whileHover={{ color: social.cor }}
              title={social.label}
            >
              <social.icon size={36} weight="fill" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
