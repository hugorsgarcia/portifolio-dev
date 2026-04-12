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
  atual?: boolean;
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
      badgeAtual: 'Atual',
      experienciasProfissionais: [
        {
          titulo: 'Programador de Sistemas',
          instituicao: 'Grupo Energisa',
          periodo: 'Janeiro 2026 — Presente',
          descricao:
            'Atuações e entregas em projetos corporativos: Integração de Borderôs de RH (TOTVS RM (ERP) – SICPG – XTPG). ' +
            'Projeto de Geração Automática de Borderôs - SICPG (PowerBuilder). ' +
            'Regime híbrido em Cataguases, Minas Gerais.',
          atual: true,
        },
        {
          titulo: 'Estagiário em Desenvolvimento de Sistemas',
          instituicao: 'Grupo Energisa',
          periodo: 'Janeiro 2025 — Dezembro 2025',
          descricao:
            'Atuei no desenvolvimento de sistemas corporativos em uma das maiores Grupos privados do setor de energia' +
            ' elétrica do Brasil. Realizei pequenas melhorias nos sistemas da equipe de canais de atendimento desenvolvidos' +
            ' principalmente em PowerBuilder e .NET.',
        },
        {
          titulo: 'Instrutor de Curso de Informática',
          instituicao: 'Instituto Mix de Profissões',
          periodo: 'Abril 2024 — Março 2025',
          descricao:
            'Instrutor de curso profissionalizante de informática básica: Word, Excel, PowerPoint e Windows. ' +
            'Responsável por administrar e organizar o laboratório de informática. ' +
            'Manutenção em sistemas operacionais, hardware, softwares e rede local.',
        },
        {
          titulo: 'Bolsista em Programa de Monitoria',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'Março 2023 — Dezembro 2023',
          descricao:
            'Monitor bolsista no curso de Engenharia da Computação na disciplina de Programação Orientada a Objetos. ' +
            'Ajudei mais de 80% dos alunos a melhorarem suas notas na disciplina.',
        },
        {
          titulo: 'Coordenador de Tecnologia',
          instituicao: 'Crea Jr-MG Leopoldina',
          periodo: 'Março 2023 — Dezembro 2024',
          descricao:
            'Liderei a equipe de tecnologia do núcleo Crea-Junior no CEFET-MG. ' +
            'Aumentei o número de projetos em 25% e reduzi custos em 20% com Kanban e planilhas de controle.',
        },
        {
          titulo: 'Técnico de Informática',
          instituicao: 'Freelance',
          periodo: 'Janeiro 2022 — Abril 2024',
          descricao:
            'Serviços técnicos para clientes residenciais: manutenção de hardware, instalação de software, ' +
            'remoção de vírus e otimização de sistemas. Mais de 50 clientes atendidos.',
        },
      ],
      experienciasAcademicas: [
        {
          titulo: 'Bacharelado em Ciência da Computação',
          instituicao: 'Universidade Estácio de Sá',
          periodo: 'Janeiro 2024 — Dezembro 2025 (Completo)',
          descricao:
            'Formação completa em Ciência da Computação com foco em desenvolvimento de software, estruturas de dados, ' +
            'algoritmos, engenharia de software e banco de dados.',
        },
        {
          titulo: 'Técnico em Desenvolvimento de Sistemas',
          instituicao: 'SENAI-MG',
          periodo: 'Setembro 2024 — Março 2026 (Completo)',
          descricao:
            'Formação técnica focada em desenvolvimento web, programação funcional, banco de dados e metodologias ' +
            'de desenvolvimento de software.',
        },
        {
          titulo: 'Bacharelado em Engenharia da Computação',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'Janeiro 2022 — Dezembro 2023 (Incompleto - Troca de Faculdade)',
          descricao:
            'Formação superior em Engenharia da Computação com ênfase em algoritmos e estruturas de dados, ' +
            'análise e complexidade de algoritmos, programação orientada a objetos.',
        },
        {
          titulo: 'Bacharelado em Engenharia de Controle e Automação',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'Janeiro 2016 — Dezembro 2021 (Incompleto - Reopção de Curso)',
          descricao:
            'Formação superior em Engenharia de Controle e Automação com ênfase em sistemas de controle, ' +
            'automação industrial, sistemas embarcados e robótica.',
        },
        {
          titulo: 'Técnico em Mecatrônica',
          instituicao: 'SENAI-MG',
          periodo: 'Agosto 2012 — Dezembro 2013 (Completo)',
          descricao:
            'Formação técnica em Mecatrônica com ênfase em automação, eletrônica e manutenção industrial.',
        },
      ],
    },
    en: {
      titulo: 'Experience',
      profissional: 'Professional',
      academica: 'Academic',
      badgeAtual: 'Current',
      experienciasProfissionais: [
        {
          titulo: 'Systems Programmer',
          instituicao: 'Grupo Energisa',
          periodo: 'January 2026 — Present',
          descricao:
            'Corporate project deliveries: HR bordereaux Integration (TOTVS RM (ERP) – SICPG – XTPG). ' +
            'Automatic Bordereaux Generation Project - SICPG (PowerBuilder). ' +
            'Hybrid work in Cataguases, Minas Gerais, Brazil.',
          atual: true,
        },
        {
          titulo: 'Systems Development Intern',
          instituicao: 'Grupo Energisa',
          periodo: 'January 2025 — December 2025',
          descricao:
            'Worked on corporate systems development at one of the largest private energy groups in Brazil. ' +
            'Made improvements to customer service channel systems developed in PowerBuilder and .NET.',
        },
        {
          titulo: 'Computer Course Instructor',
          instituicao: 'Instituto Mix de Profissões',
          periodo: 'April 2024 — March 2025',
          descricao:
            'Professional basic computer course instructor: Word, Excel, PowerPoint and Windows. ' +
            'Managed the computer lab. Maintained OS, hardware, software and local network.',
        },
        {
          titulo: 'Scholarship Holder in Monitoring Program',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'March 2023 — December 2023',
          descricao:
            'Scholarship monitor in the Object-Oriented Programming discipline for Computer Engineering. ' +
            'Helped more than 80% of students improve their grades.',
        },
        {
          titulo: 'Technology Coordinator',
          instituicao: 'Crea Jr-MG Leopoldina',
          periodo: 'March 2023 — December 2024',
          descricao:
            'Led the technology team at CEFET-MG Crea-Junior chapter. ' +
            'Increased project output by 25% and reduced costs by 20% using Kanban.',
        },
        {
          titulo: 'IT Technician',
          instituicao: 'Freelance',
          periodo: 'January 2022 — April 2024',
          descricao:
            'Technical IT services for residential clients: hardware maintenance, software installation, ' +
            'virus removal and system optimization. Served over 50 clients.',
        },
      ],
      experienciasAcademicas: [
        {
          titulo: 'Bachelor of Computer Science',
          instituicao: 'Universidade Estácio de Sá',
          periodo: 'January 2024 — December 2025 (Complete)',
          descricao:
            'Complete Computer Science degree focused on software development, data structures, algorithms, ' +
            'software engineering and databases.',
        },
        {
          titulo: 'Technical Degree in Systems Development (Complete)',
          instituicao: 'SENAI-MG',
          periodo: 'September 2024 — March 2026',
          descricao:
            'Technical training focused on web development, functional programming, databases and ' +
            'software development methodologies.',
        },
        {
          titulo: 'Bachelor of Computer Engineering',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'January 2022 — December 2023 (Incomplete - College Transfer)',
          descricao:
            'Higher education in Computer Engineering with emphasis on algorithms and data structures, ' +
            'algorithm analysis and complexity, object-oriented programming.',
        },
        {
          titulo: 'Bachelor of Control and Automation Engineering',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'January 2016 — December 2021 (Incomplete - Course Change)',
          descricao:
            'Higher education in Control and Automation Engineering with emphasis on control systems, ' +
            'industrial automation, embedded systems and robotics.',
        },
        {
          titulo: 'Technical Degree in Mechatronics',
          instituicao: 'SENAI-MG',
          periodo: 'August 2012 — December 2013',
          descricao:
            'Technical training in Mechatronics with emphasis on automation, electronics and industrial maintenance.',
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
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-16 tracking-tight"
        >
          {textos[idioma].titulo}
        </motion.h2>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-14">
          <button
            onClick={() => setAbaAtiva('profissional')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
              abaAtiva === 'profissional'
                ? 'bg-teal-400/15 text-teal-300 border border-teal-400/30'
                : 'glass-card text-white/50 hover:text-white/70'
            }`}
          >
            <BriefcaseMetal size={18} weight="regular" />
            {textos[idioma].profissional}
          </button>
          <button
            onClick={() => setAbaAtiva('academica')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
              abaAtiva === 'academica'
                ? 'bg-teal-400/15 text-teal-300 border border-teal-400/30'
                : 'glass-card text-white/50 hover:text-white/70'
            }`}
          >
            <GraduationCap size={18} weight="regular" />
            {textos[idioma].academica}
          </button>
        </div>

        {/* Timeline */}
        <motion.div
          key={abaAtiva}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-white/10"></div>

          <div className="space-y-6">
            {experienciasAtivas.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-[18px] md:left-[26px] top-6 w-3 h-3 rounded-full ${
                    exp.atual
                      ? 'bg-teal-400 badge-atual'
                      : 'bg-white/20'
                  }`}
                ></div>

                <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-white/15">
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white">
                      {exp.titulo}
                    </h3>
                    {exp.atual && (
                      <span className="px-3 py-1 bg-teal-400/15 text-teal-300 text-xs font-medium rounded-full border border-teal-400/20">
                        {textos[idioma].badgeAtual}
                      </span>
                    )}
                  </div>
                  <p className="text-teal-300 text-sm mb-1">{exp.instituicao}</p>
                  <p className="text-white/60 text-xs mb-4 font-light">{exp.periodo}</p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {exp.descricao}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experiencia;
