'use client';
import { useState } from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faNode, faJava, faHtml5, faCss3, faJs} from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';

import { motion } from 'framer-motion';
import {
  Code,
  Database,
  GitBranch,
  FileHtml,
  FileCss,
  FileJs,
  FileTs,
  Atom,
  Desktop,
  HardDrives,
} from 'phosphor-react';

interface StackProps {
  idioma: 'pt' | 'en';
}

const Stack = ({ idioma }: StackProps) => {
  const [abaAtiva, setAbaAtiva] = useState<'frontend' | 'backend'>('frontend');

  const textos = {
    pt: {
      titulo: 'Minhas Tecnologias',
      frontend: 'Front-end',
      backend: 'Back-end',
    },
    en: {
      titulo: 'My Technologies',
      frontend: 'Front-end',
      backend: 'Back-end',
    },
  };

  const tecnologiasFrontend = [
    { nome: 'ReactJS', icon: Atom, cor: '#61DAFB', tipo: 'phosphor' },
    { nome: 'HTML', icon: faHtml5, cor: '#E34F26', tipo: 'fontawesome' },
    { nome: 'CSS', icon: faCss3, cor: '#1572B6', tipo: 'fontawesome' },
    { nome: 'JavaScript', icon: faJs, cor: '#F7DF1E', tipo: 'fontawesome' },
    { nome: 'TypeScript', icon: FileTs, cor: '#007ACC', tipo: 'phosphor' },
  ];

  const tecnologiasBackend = [
    { nome: 'Node.js', icon: faNode, cor: '#339933', tipo: 'fontawesome' },
    { 
      nome: 'Express.js', 
      icon: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png', 
      cor: '#000000', 
      tipo: 'image',
      filtro: true
    },
    { nome: 'Java', icon: faJava, cor: '#ED8B00', tipo: 'fontawesome' },
    { 
      nome: 'Spring Boot', 
      icon: 'https://img.icons8.com/color/480/spring-logo.png', 
      cor: '#000000', 
      tipo: 'image',
      filtro: false
    },
    { nome: 'Oracle SQL', icon: Database, cor: '#F80000', tipo: 'phosphor' },
    { nome: 'MySQL', icon: Database, cor: '#007ACC', tipo: 'phosphor' },
    { nome: 'MongoDB', icon: Database, cor: '#47A248', tipo: 'phosphor' },
    { nome: 'Git', icon: GitBranch, cor: '#F05032', tipo: 'phosphor' },
  ];

  const tecnologiasAtivas = abaAtiva === 'frontend' ? tecnologiasFrontend : tecnologiasBackend;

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

        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setAbaAtiva('frontend')}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all ${
              abaAtiva === 'frontend'
                ? 'bg-white text-blue-600 shadow-xl scale-105'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Desktop size={24} weight="fill" />
            {textos[idioma].frontend}
          </button>
          <button
            onClick={() => setAbaAtiva('backend')}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all ${
              abaAtiva === 'backend'
                ? 'bg-white text-blue-600 shadow-xl scale-105'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <HardDrives size={24} weight="fill" />
            {textos[idioma].backend}
          </button>
        </div>

        <motion.div
          key={abaAtiva}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {tecnologiasAtivas.map((tech, index) => (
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
              {tech.tipo === 'fontawesome' ? (
                <FontAwesomeIcon
                  icon={tech.icon as any}
                  className="text-white group-hover:scale-110 transition-transform"
                  style={{ color: tech.cor, fontSize: '48px' }}
                />
              ) : tech.tipo === 'image' ? (
                <div className="w-20 h-20 relative group-hover:scale-110 transition-transform">
                  <Image
                    src={tech.icon as string}
                    alt={tech.nome}
                    fill
                    className="object-contain"
                    style={{ 
                      filter: 'filtro' in tech && tech.filtro ? 'brightness(0) invert(1)' : 'none' 
                    }}
                  />
                </div>
              ) : (
                (() => {
                  const IconComponent = tech.icon as React.ComponentType<any>;
                  return (
                    <IconComponent
                      size={48}
                      weight="fill"
                      className="text-white group-hover:scale-110 transition-transform"
                      style={{ color: tech.cor }}
                    />
                  );
                })()
              )}
              <span className="text-white text-sm font-semibold text-center">
                {tech.nome}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stack;
