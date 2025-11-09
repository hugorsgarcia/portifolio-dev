'use client';

import { motion } from 'framer-motion';
import {
  Code,
  Database,
  GitBranch,
  FileHtml,
  FileCss,
  FileJs,
  FileTs,
} from 'phosphor-react';

interface StackProps {
  idioma: 'pt' | 'en';
}

const Stack = ({ idioma }: StackProps) => {
  const textos = {
    pt: {
      titulo: 'Minhas Tecnologias',
    },
    en: {
      titulo: 'My Technologies',
    },
  };

  const tecnologias = [
    { nome: 'ReactJS', icon: Code, cor: '#61DAFB' },
    { nome: 'Node.js', icon: Code, cor: '#339933' },
    { nome: 'Express.js', icon: Code, cor: '#000000' },
    { nome: 'Java', icon: Code, cor: '#007396' },
    { nome: 'Spring Boot', icon: Code, cor: '#6DB33F' },
    { nome: 'REST API', icon: Code, cor: '#FF6C37' },
    { nome: 'Oracle SQL', icon: Database, cor: '#F80000' },
    { nome: 'MySQL', icon: Database, cor: '#4479A1' },
    { nome: 'MongoDB', icon: Database, cor: '#47A248' },
    { nome: 'Git', icon: GitBranch, cor: '#F05032' },
    { nome: 'HTML', icon: FileHtml, cor: '#E34F26' },
    { nome: 'CSS', icon: FileCss, cor: '#1572B6' },
    { nome: 'JavaScript', icon: FileJs, cor: '#F7DF1E' },
    { nome: 'TypeScript', icon: FileTs, cor: '#3178C6' },
  ];

  return (
    <section id="stack" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-white text-center mb-16"
        >
          {textos[idioma].titulo}
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {tecnologias.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -10 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center gap-3 shadow-xl hover:bg-white/20 transition-all cursor-pointer group"
              title={tech.nome}
            >
              <tech.icon
                size={48}
                weight="fill"
                className="text-white group-hover:scale-110 transition-transform"
                style={{ color: tech.cor }}
              />
              <span className="text-white text-sm font-semibold text-center">
                {tech.nome}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stack;
