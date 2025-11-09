'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseMetal, GraduationCap } from 'phosphor-react';
import { time } from 'console';
import { Titillium_Web } from 'next/font/google';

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
          periodo: 'Janeiro 2025 - Dezembro 2025',
          descricao:
            'Atuei no desenvolvimento de sistemas corporativos em uma das maiores Grupos privados do setor de energia'+
            ' elétrica do Brasil. Realizei pequenas melhorias nos sistemas da equipe de canais de atendimento desenvolvidos' +
            ' principalmente em PowerBuilder e .NET',
        },
        {
          titulo: 'Instrutor de curso de Informática',
          instituicao: 'Instituto Mix de Profissões',
          periodo: 'Abril 2024 - Março 2025',
          descricao:
            '- Instrutor de curso profissionalizante de informática básica:'+
             ' Word, Excel, PowerPoint e Windows - Responsável por administrar e organizar o laboratório de informática' + 
             '- Fazer manutenção nos sistemas operacionais, hardware, softwares dos computadores e da rede local de toda empresa.' +
             '- Atentar quanto a segurança dos sistemas, detectando e eliminando virus, malwares, etc.'
        },
        {
          titulo: 'Bolsista em programa de monitoria',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'Março 2023 - Dezembro 2023',
          descricao:
            'Atuei como monitor bolsista no CEFET-MG no curso de Engenharia da Computação na disciplina de Programação Orientada' +
            'a Objetos, auxiliando os alunos' +
            ' na compreensão dos conteúdos ministrados em aula, esclarecendo dúvidas e promovendo atividades práticas.' +
            ' Durante meu período como monitor, consegui ajudar mais de 80% dos alunos a melhorarem suas notas na disciplina,' +
            ' além de desenvolver minhas habilidades de comunicação.',
        },
        {
          titulo : 'Coordenador de Tecnologia',
          instituicao: 'Crea Jr-MG Leopoldina',
          periodo: 'Março 2023 - Dezembro 2024',
          descricao:
            'Atuei como coordenador de tecnologia do núcleo do Crea-Junior de Leopoldina no CEFET-MG, onde fui responsável' +
            ' por liderar a equipe, gerenciar e planejar projetos do núcleo. Durante meu período como coordenador,' +
            ' consegui aumentar o número de projetos realizados pelo núcleo em 25% e melhorei a eficiência dos processos internos,' +
             ' resultando em uma redução de custos de 20% através do uso de Kaban e planilhas de controle.',
        },
        {
          titulo : 'Técnico de Informática',
          instituicao: 'Freelance',
          periodo: 'Janeiro 2022 - Abril 2024',
          descricao:
            'Prestei serviços técnicos de informática para clientes residenciais' +
            ' incluindo manutenção de hardware, instalação e configuração de software, remoção de vírus e' +
            ' otimização de sistemas. Durante esse período, atendi mais de 50 clientes, recebendo feedbacks positivos' +
            ' pela qualidade do serviço prestado e pela agilidade no atendimento.',
        },
       
      ],
      experienciasAcademicas: [
        {
          titulo: 'Bacharelado em Ciência da Computação',
          instituicao: 'Universidade Estácio de Sá',
          periodo: 'Janeiro 2024 - Dezembro 2025',
          descricao:
            'Formação completa em Ciência da Computação com foco em desenvolvimento de software, estruturas de dados,' +
            'algoritmos, engenharia de software e banco de dados.',
        },
        {
          titulo: 'Técnico em Desenvolvimento de Sistemas',
          instituicao: 'SENAI-MG',
          periodo: 'Setembro 2024 - Março 2026',
          descricao:
            'Formação técnica focada em desenvolvimento web, programação funcional, banco de dados e metodologias' +
            ' de desenvolvimento de software.',
        },
        {
          titulo: 'Bacharelado em Engenharia da Computação',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'Janeiro 2022 - Dezembro 2023 ( Troca de Faculdade )',
          descricao:
            'Formação superior em Engenharia da Computação com ênfase em algoritmos e estruturas de dados,' +
            ' analise e complexidade de algoritmos, programação orientada a objetos.',
        },
        {
          titulo: 'Bcharelado em Engenharia de Controle e Automação',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'Janeiro 2016 - Dezembro 2021 ( Reopção de Curso )',
          descricao:
            'Formação superior em Engenharia de Controle e Automação com ênfase em sistemas de controle,' +
            ' automação industrial, sistemas embarcados e robótica.',
        },
        {
          titulo: 'Técnico em Mecatrônica',
          instituicao: 'SENAI-MG',
          periodo: 'Agosto 2012 - Dezembro 2013',
          descricao:
            'Formação técnica em Mecatrônica com ênfase em automação, eletrônica e manutenção industrial.',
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
