'use client';

import { motion } from 'framer-motion';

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
      experiencia: 'Experiência',
      stack: 'Stack',
      projetos: 'Projetos',
      contatos: 'Contatos',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      curriculo: 'Currículo',
      direitos: '© 2025 Hugo Garcia — Desenvolvedor Full Stack',
    },
    en: {
      navegacao: 'Navigation',
      inicio: 'Home',
      experiencia: 'Experience',
      stack: 'Stack',
      projetos: 'Projects',
      contatos: 'Contacts',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      curriculo: 'Resume',
      direitos: '© 2025 Hugo Garcia — Full Stack Developer',
    },
  };

  return (
    <footer className="bg-blue-950 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-5xl font-bold text-white mb-2">Hugo Garcia</h3>
          <p className="text-cyan-200 text-xl">
            {idioma === 'pt' ? 'Desenvolvedor Full Stack' : 'Full Stack Developer'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white text-xl font-bold mb-4">
              {textos[idioma].navegacao}
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].inicio}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('experiencia')}
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].experiencia}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('stack')}
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].stack}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('projetos')}
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].projetos}
                </button>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white text-xl font-bold mb-4">
              {textos[idioma].contatos}
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://linkedin.com/in/hugogarcia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].linkedin}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hugogarcia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].github}
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/hugogarcia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].instagram}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].whatsapp}
                </a>
              </li>
              <li>
                <a
                  href="https://drive.google.com/file/d/curriculo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-200 hover:text-white transition-colors"
                >
                  {textos[idioma].curriculo}
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center md:justify-start"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center">
              <p className="text-cyan-200 leading-relaxed">
                {idioma === 'pt'
                  ? 'Desenvolvendo soluções criativas e eficientes para transformar ideias em realidade.'
                  : 'Developing creative and efficient solutions to turn ideas into reality.'}
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/20 pt-8 text-center"
        >
          <p className="text-cyan-200">{textos[idioma].direitos}</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
