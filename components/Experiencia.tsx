'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseMetal, GraduationCap } from 'phosphor-react';

interface ExperienciaProps {
  idioma: 'pt' | 'en';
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
      profissionalTitulo: 'Estagiário em Desenvolvimento de Sistemas',
      profissionalEmpresa: 'Grupo Energisa',
      profissionalPeriodo: '2023 - Presente',
      profissionalDesc:
        'Atuei no desenvolvimento de sistemas corporativos em uma das maiores empresas privadas do setor de energia elétrica do Brasil. Trabalhei com tecnologias como React, Node.js, Java e Spring Boot, desenvolvendo soluções robustas e escaláveis. Participei de projetos de integração com APIs REST, modelagem de bancos de dados Oracle SQL e MySQL, além de colaborar em equipe usando metodologias ágeis.',
      academicoTitulo1: 'Bacharelado em Ciência da Computação',
      academicoInstituicao1: 'Universidade',
      academicoPeriodo1: '2020 - 2024',
      academicoDesc1:
        'Formação completa em Ciência da Computação com foco em desenvolvimento de software, estruturas de dados, algoritmos, engenharia de software e banco de dados.',
      academicoTitulo2: 'Técnico em Desenvolvimento de Sistemas',
      academicoInstituicao2: 'Escola Técnica',
      academicoPeriodo2: '2018 - 2020',
      academicoDesc2:
        'Formação técnica focada em desenvolvimento web, programação orientada a objetos, banco de dados e metodologias de desenvolvimento de software.',
    },
    en: {
      titulo: 'Experience',
      profissional: 'Professional',
      academica: 'Academic',
      profissionalTitulo: 'Systems Development Intern',
      profissionalEmpresa: 'Energisa Group',
      profissionalPeriodo: '2023 - Present',
      profissionalDesc:
        'Worked on corporate systems development at one of the largest private energy companies in Brazil. Worked with technologies such as React, Node.js, Java and Spring Boot, developing robust and scalable solutions. Participated in REST API integration projects, Oracle SQL and MySQL database modeling, and collaborated in teams using agile methodologies.',
      academicoTitulo1: 'Bachelor of Computer Science',
      academicoInstituicao1: 'University',
      academicoPeriodo1: '2020 - 2024',
      academicoDesc1:
        'Complete Computer Science degree focused on software development, data structures, algorithms, software engineering and databases.',
      academicoTitulo2: 'Technical Degree in Systems Development',
      academicoInstituicao2: 'Technical School',
      academicoPeriodo2: '2018 - 2020',
      academicoDesc2:
        'Technical training focused on web development, object-oriented programming, databases and software development methodologies.',
    },
  };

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
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl"
        >
          {abaAtiva === 'profissional' ? (
            <div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {textos[idioma].profissionalTitulo}
              </h3>
              <p className="text-xl text-cyan-200 mb-2">
                {textos[idioma].profissionalEmpresa}
              </p>
              <p className="text-white/70 mb-6">
                {textos[idioma].profissionalPeriodo}
              </p>
              <p className="text-white/90 leading-relaxed text-lg">
                {textos[idioma].profissionalDesc}
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  {textos[idioma].academicoTitulo1}
                </h3>
                <p className="text-xl text-cyan-200 mb-2">
                  {textos[idioma].academicoInstituicao1}
                </p>
                <p className="text-white/70 mb-4">
                  {textos[idioma].academicoPeriodo1}
                </p>
                <p className="text-white/90 leading-relaxed">
                  {textos[idioma].academicoDesc1}
                </p>
              </div>
              <div className="border-t border-white/20 pt-8">
                <h3 className="text-3xl font-bold text-white mb-2">
                  {textos[idioma].academicoTitulo2}
                </h3>
                <p className="text-xl text-cyan-200 mb-2">
                  {textos[idioma].academicoInstituicao2}
                </p>
                <p className="text-white/70 mb-4">
                  {textos[idioma].academicoPeriodo2}
                </p>
                <p className="text-white/90 leading-relaxed">
                  {textos[idioma].academicoDesc2}
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Experiencia;
