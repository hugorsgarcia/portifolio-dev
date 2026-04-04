'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  GraduationCap,
  Buildings,
  Globe,
} from 'phosphor-react';

interface SobreMimProps {
  idioma: 'pt' | 'en';
}

const SobreMim = ({ idioma }: SobreMimProps) => {
  const textos = {
    pt: {
      titulo: 'Sobre Mim',
      descricao:
        'Desenvolvedor de software Fullstack focado na construção de sistemas web, sistemas legados e em fluxos de trabalho de desenvolvimento de agentes nativos de IA. Codificando desde 2020, sou graduado em Ciência da Computação e atuo atualmente como Desenvolvedor PowerBuilder no Grupo Energisa.',
      highlights: [
        {
          icon: Calendar,
          label: '6+ anos',
          sublabel: 'codificando',
        },
        {
          icon: GraduationCap,
          label: 'Ciência da Computação',
          sublabel: 'Graduado',
        },
        {
          icon: Buildings,
          label: 'Grupo Energisa',
          sublabel: 'Programador de Sistemas',
        },
        {
          icon: Globe,
          label: 'Inglês Avançado',
          sublabel: 'Comunicação global',
        },
      ],
    },
    en: {
      titulo: 'About Me',
      descricao:
        'Fullstack software developer focused on building web systems, legacy systems, and AI-native agent development workflows. Coding since 2020, I hold a degree in Computer Science and currently work as a PowerBuilder Developer at Grupo Energisa.',
      highlights: [
        {
          icon: Calendar,
          label: '6+ years',
          sublabel: 'coding',
        },
        {
          icon: GraduationCap,
          label: 'Computer Science',
          sublabel: 'Graduate',
        },
        {
          icon: Buildings,
          label: 'Grupo Energisa',
          sublabel: 'Systems Programmer',
        },
        {
          icon: Globe,
          label: 'Advanced English',
          sublabel: 'Global communication',
        },
      ],
    },
  };

  const t = textos[idioma];

  return (
    <section id="sobre" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-16 tracking-tight"
        >
          {t.titulo}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/60 text-lg leading-relaxed font-light">
              {t.descricao}
            </p>
          </motion.div>

          {/* Highlight Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {t.highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-5 text-center transition-all duration-300 cursor-default"
              >
                <item.icon
                  size={28}
                  weight="regular"
                  className="text-teal-400/70 mx-auto mb-3"
                />
                <p className="text-white text-sm font-semibold mb-1">
                  {item.label}
                </p>
                <p className="text-white/40 text-xs">{item.sublabel}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SobreMim;
