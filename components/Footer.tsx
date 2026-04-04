'use client';

import { motion } from 'framer-motion';
import {
  LinkedinLogo,
  GithubLogo,
  InstagramLogo,
  WhatsappLogo,
  FilePdf,
} from 'phosphor-react';

interface FooterProps {
  idioma: 'pt' | 'en';
}

const Footer = ({ idioma }: FooterProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const textos = {
    pt: {
      navegacao: 'Navegação',
      inicio: 'Início',
      sobre: 'Sobre',
      experiencia: 'Experiência',
      stack: 'Stack',
      projetos: 'Projetos',
      contatos: 'Contatos',
      frase:
        'Desenvolvendo soluções criativas e eficientes para transformar ideias em realidade.',
      direitos: '© 2026 Hugo Garcia — Desenvolvedor Full Stack',
    },
    en: {
      navegacao: 'Navigation',
      inicio: 'Home',
      sobre: 'About',
      experiencia: 'Experience',
      stack: 'Stack',
      projetos: 'Projects',
      contatos: 'Contacts',
      frase:
        'Developing creative and efficient solutions to turn ideas into reality.',
      direitos: '© 2026 Hugo Garcia — Full Stack Developer',
    },
  };

  const navLinks = [
    { id: 'hero', label: textos[idioma].inicio },
    { id: 'sobre', label: textos[idioma].sobre },
    { id: 'experiencia', label: textos[idioma].experiencia },
    { id: 'stack', label: textos[idioma].stack },
    { id: 'projetos', label: textos[idioma].projetos },
  ];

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
      label: idioma === 'pt' ? 'Currículo' : 'Resume',
    },
  ];

  return (
    <footer className="border-t border-white/5 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">
            Hugo Garcia
          </h3>
          <p className="text-white/30 text-sm font-light">
            {idioma === 'pt'
              ? 'Desenvolvedor Full Stack'
              : 'Full Stack Developer'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white/60 text-xs font-medium uppercase tracking-widest mb-4">
              {textos[idioma].navegacao}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/30 hover:text-white/60 transition-colors duration-300 text-sm font-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white/60 text-xs font-medium uppercase tracking-widest mb-4">
              {textos[idioma].contatos}
            </h4>
            <ul className="space-y-2">
              {sociais.map((social, index) => (
                <li key={index}>
                  <a
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/30 hover:text-white/60 transition-colors duration-300 text-sm font-light flex items-center gap-2"
                  >
                    <social.icon size={14} weight="regular" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-center"
          >
            <div className="glass-card rounded-2xl p-6">
              <p className="text-white/30 text-sm leading-relaxed font-light italic">
                &ldquo;{textos[idioma].frase}&rdquo;
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/5 pt-8 text-center"
        >
          <p className="text-white/20 text-xs font-light">
            {textos[idioma].direitos}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
