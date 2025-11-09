'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseMetal, GraduationCap } from 'phosphor-react';

interface ExperienciaProps {
  idioma: 'pt' | 'en';
}

interface ExperienciaItem {
  titulo: string;
  instituicao: string;
  periodo: string;
  descricao: string;
}

const Experiencia = ({ idioma }: ExperienciaProps) => {
  const [abaAtiva, setAbaAtiva] = useState<'profissional' | 'academica'>(
    'profissional'
  );

  const textos = {
    pt: {
      titulo: 'Experiência',
      profissional: 'Profissional',
      academica: 'Acadêmica',
      experienciasProfissionais: [
        {
          titulo: 'Estagiário em Desenvolvimento de Sistemas',
          instituicao: 'Grupo Energisa',
          periodo: '2023 - Presente',
          descricao:
            'Atuei no desenvolvimento de sistemas corporativos em uma das maiores empresas privadas do setor de energia elétrica do Brasil. Trabalhei com tecnologias como React, Node.js, Java e Spring Boot, desenvolvendo soluções robustas e escaláveis. Participei de projetos de integração com APIs REST, modelagem de bancos de dados Oracle SQL e MySQL, além de colaborar em equipe usando metodologias ágeis.',
        },
       
      ],
      experienciasAcademicas: [
        {
          titulo: 'Bacharelado em Ciência da Computação',
          instituicao: 'Universidade',
          periodo: '2020 - 2024',
          descricao:
            'Formação completa em Ciência da Computação com foco em desenvolvimento de software, estruturas de dados, algoritmos, engenharia de software e banco de dados.',
        },
        {
          titulo: 'Técnico em Desenvolvimento de Sistemas',
          instituicao: 'Escola Técnica',
          periodo: '2018 - 2020',
          descricao:
            'Formação técnica focada em desenvolvimento web, programação orientada a objetos, banco de dados e metodologias de desenvolvimento de software.',
        },
       
      ],
    },
    en: {
      titulo: 'Experience',
      profissional: 'Professional',
      academica: 'Academic',
      experienciasProfissionais: [
        {
          titulo: 'Systems Development Intern',
          instituicao: 'Energisa Group',
          periodo: '2023 - Present',
          descricao:
            'Worked on corporate systems development at one of the largest private energy companies in Brazil. Worked with technologies such as React, Node.js, Java and Spring Boot, developing robust and scalable solutions. Participated in REST API integration projects, Oracle SQL and MySQL database modeling, and collaborated in teams using agile methodologies.',
        },
      ],
      experienciasAcademicas: [
        {
          titulo: 'Bachelor of Computer Science',
          instituicao: 'University',
          periodo: '2020 - 2024',
          descricao:
            'Complete Computer Science degree focused on software development, data structures, algorithms, software engineering and databases.',
        },
        {
          titulo: 'Technical Degree in Systems Development',
          instituicao: 'Technical School',
          periodo: '2018 - 2020',
          descricao:
            'Technical training focused on web development, object-oriented programming, databases and software development methodologies.',
        },
      ],
    },
  };

  const experienciasAtivas: ExperienciaItem[] =
    abaAtiva === 'profissional'
      ? textos[idioma].experienciasProfissionais
      : textos[idioma].experienciasAcademicas;

  return (
    <section id="experiencia" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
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
            onClick={() => setAbaAtiva('profissional')}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all ${
              abaAtiva === 'profissional'
                ? 'bg-white text-blue-600 shadow-xl scale-105'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <BriefcaseMetal size={24} weight="fill" />
            {textos[idioma].profissional}
          </button>
          <button
            onClick={() => setAbaAtiva('academica')}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all ${
              abaAtiva === 'academica'
                ? 'bg-white text-blue-600 shadow-xl scale-105'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <GraduationCap size={24} weight="fill" />
            {textos[idioma].academica}
          </button>
        </div>

        <motion.div
          key={abaAtiva}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {experienciasAtivas.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-white mb-2">
                {exp.titulo}
              </h3>
              <p className="text-xl text-cyan-200 mb-2">{exp.instituicao}</p>
              <p className="text-white/70 mb-6">{exp.periodo}</p>
              <p className="text-white/90 leading-relaxed text-lg">
                {exp.descricao}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experiencia;
