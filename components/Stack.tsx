'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faNode,
  faJava,
  faHtml5,
  faCss3,
  faJs,
  faDocker,
  faAws,
  faGitAlt,
  faGithub,
  faReact,
} from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Database,
  FileTs,
  Desktop,
  HardDrives,
  Cloud,
  Robot,
  Brain,
  Lightning,
  Terminal,
  Cpu,
} from 'phosphor-react';

interface StackProps {
  idioma: 'pt' | 'en';
}

type AbaType = 'frontend' | 'backend' | 'devops' | 'ai';

const Stack = ({ idioma }: StackProps) => {
  const [abaAtiva, setAbaAtiva] = useState<AbaType>('frontend');

  const textos = {
    pt: {
      titulo: 'Tecnologias',
      frontend: 'Frontend',
      backend: 'Backend',
      devops: 'DevOps',
      ai: 'AI Agents',
    },
    en: {
      titulo: 'Technologies',
      frontend: 'Frontend',
      backend: 'Backend',
      devops: 'DevOps',
      ai: 'AI Agents',
    },
  };

  const abas: { key: AbaType; icon: any; label: string }[] = [
    { key: 'frontend', icon: Desktop, label: textos[idioma].frontend },
    { key: 'backend', icon: HardDrives, label: textos[idioma].backend },
    { key: 'devops', icon: Cloud, label: textos[idioma].devops },
    { key: 'ai', icon: Robot, label: textos[idioma].ai },
  ];

  const tecnologias: Record<AbaType, any[]> = {
    frontend: [
      { nome: 'React', icon: faReact, cor: '#61DAFB', tipo: 'fontawesome' },
      {
        nome: 'Next.js',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg',
        cor: '#ffffff',
        tipo: 'image',
        filtro: true,
      },
      { nome: 'HTML5', icon: faHtml5, cor: '#E34F26', tipo: 'fontawesome' },
      { nome: 'CSS3', icon: faCss3, cor: '#1572B6', tipo: 'fontawesome' },
      { nome: 'JavaScript', icon: faJs, cor: '#F7DF1E', tipo: 'fontawesome' },
      { nome: 'TypeScript', icon: FileTs, cor: '#007ACC', tipo: 'phosphor' },
      { nome: 'Material UI', icon: Desktop, cor: '#007FFF', tipo: 'phosphor' },
      { nome: 'Tailwind CSS', icon: Desktop, cor: '#06B6D4', tipo: 'phosphor' },
    ],
    backend: [
      { nome: 'Node.js', icon: faNode, cor: '#339933', tipo: 'fontawesome' },
      {
        nome: 'Express.js',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png',
        cor: '#000000',
        tipo: 'image',
        filtro: true,
      },
      { nome: 'ASP.NET Core', icon: Cpu, cor: '#512BD4', tipo: 'phosphor' },
      { nome: 'Java', icon: faJava, cor: '#ED8B00', tipo: 'fontawesome' },
      {
        nome: 'Spring Boot',
        icon: 'https://img.icons8.com/color/480/spring-logo.png',
        cor: '#6DB33F',
        tipo: 'image',
        filtro: false,
      },
      { nome: 'PostgreSQL', icon: Database, cor: '#4169E1', tipo: 'phosphor' },
      { nome: 'MySQL', icon: Database, cor: '#4479A1', tipo: 'phosphor' },
      { nome: 'OracleSQL', icon: Database, cor: '#F80000', tipo: 'phosphor' },
      { nome: 'MongoDB', icon: Database, cor: '#47A248', tipo: 'phosphor' },
      { nome: 'Redis', icon: Database, cor: '#DC382D', tipo: 'phosphor' },
      { nome: 'RabbitMQ', icon: Lightning, cor: '#FF6600', tipo: 'phosphor' },
      { nome: 'Prisma', icon: Database, cor: '#2D3748', tipo: 'phosphor' },
    ],
    devops: [
      { nome: 'Docker', icon: faDocker, cor: '#2496ED', tipo: 'fontawesome' },
      { nome: 'GitHub Actions', icon: faGithub, cor: '#FFFFFF', tipo: 'fontawesome' },
      { nome: 'CI/CD', icon: Lightning, cor: '#34D399', tipo: 'phosphor' },
      { nome: 'AWS', icon: faAws, cor: '#FF9900', tipo: 'fontawesome' },
      { nome: 'Git', icon: faGitAlt, cor: '#F05032', tipo: 'fontawesome' },
    ],
    ai: [
      { nome: 'Antigravity', icon: Brain, cor: '#A78BFA', tipo: 'phosphor' },
      { nome: 'GitHub Copilot', icon: faGithub, cor: '#FFFFFF', tipo: 'fontawesome' },
      { nome: 'Cursor', icon: Terminal, cor: '#00D1FF', tipo: 'phosphor' },
      { nome: 'Claude Code', icon: Brain, cor: '#D97706', tipo: 'phosphor' },
      { nome: 'Gemini CLI', icon: Brain, cor: '#4285F4', tipo: 'phosphor' },
      { nome: 'MCP', icon: Lightning, cor: '#34D399', tipo: 'phosphor' },
      { nome: 'Sub-Agents', icon: Robot, cor: '#F472B6', tipo: 'phosphor' },
    ],
  };

  const tecnologiasAtivas = tecnologias[abaAtiva];

  return (
    <section id="stack" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-16 tracking-tight"
        >
          {textos[idioma].titulo}
        </motion.h2>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-14 flex-wrap">
          {abas.map((aba) => (
            <button
              key={aba.key}
              onClick={() => setAbaAtiva(aba.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                abaAtiva === aba.key
                  ? 'bg-teal-400/15 text-teal-300 border border-teal-400/30'
                  : 'glass-card text-white/50 hover:text-white/70'
              }`}
            >
              <aba.icon size={16} weight="regular" />
              {aba.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          key={abaAtiva}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {tecnologiasAtivas.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col items-center justify-center gap-3 transition-all duration-300 cursor-default group"
              title={tech.nome}
            >
              {tech.tipo === 'fontawesome' ? (
                <FontAwesomeIcon
                  icon={tech.icon as any}
                  className="group-hover:scale-110 transition-transform duration-300"
                  style={{ color: tech.cor, fontSize: '36px', opacity: 0.8 }}
                />
              ) : tech.tipo === 'image' ? (
                <div className="w-12 h-12 relative group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={tech.icon as string}
                    alt={tech.nome}
                    fill
                    className="object-contain"
                    style={{
                      filter:
                        'filtro' in tech && tech.filtro
                          ? 'brightness(0) invert(1)'
                          : 'none',
                      opacity: 0.8,
                    }}
                  />
                </div>
              ) : (
                (() => {
                  const IconComponent = tech.icon as React.ComponentType<any>;
                  return (
                    <IconComponent
                      size={36}
                      weight="regular"
                      className="group-hover:scale-110 transition-transform duration-300"
                      style={{ color: tech.cor, opacity: 0.8 }}
                    />
                  );
                })()
              )}
              <span className="text-white/60 text-xs font-medium text-center">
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
