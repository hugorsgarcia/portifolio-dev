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
          periodo: 'January 2025 - December 2025',
          descricao:
            'Worked on corporate systems development at one of the largest private energy Groups in Brazil. Made small improvements to customer service channel systems developed mainly in PowerBuilder and .NET',
        },
        {
          titulo: 'Computer Course Instructor',
          instituicao: 'Instituto Mix de Profissões',
          periodo: 'April 2024 - March 2025',
          descricao:
            '- Instructor of professional basic computer course: Word, Excel, PowerPoint and Windows - Responsible for managing and organizing the computer lab - Perform maintenance on operating systems, hardware, software on computers and the local network throughout the company. - Attend to system security, detecting and eliminating viruses, malware, etc.',
        },
        {
          titulo: 'Scholarship Holder in Monitoring Program',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'March 2023 - December 2023',
          descricao:
            'Worked as a scholarship monitor at CEFET-MG in the Computer Engineering course in the Object-Oriented Programming discipline, assisting students in understanding the content taught in class, clarifying doubts and promoting practical activities. During my time as a monitor, I was able to help more than 80% of students improve their grades in the discipline, in addition to developing my communication skills.',
        },
        {
          titulo: 'Technology Coordinator',
          instituicao: 'Crea Jr-MG Leopoldina',
          periodo: 'March 2023 - December 2024',
          descricao:
            'Worked as technology coordinator of the Crea-Junior nucleus in Leopoldina at CEFET-MG, where I was responsible for leading the team, managing and planning nucleus projects. During my time as coordinator, I managed to increase the number of projects carried out by the nucleus by 25% and improved the efficiency of internal processes, resulting in a 20% cost reduction through the use of Kanban and control spreadsheets.',
        },
        {
          titulo: 'IT Technician',
          instituicao: 'Freelance',
          periodo: 'January 2022 - April 2024',
          descricao:
            'Provided technical IT services to residential clients including hardware maintenance, software installation and configuration, virus removal and system optimization. During this period, I served over 50 clients, receiving positive feedback for the quality of service provided and agility in service.',
        },
      ],
      experienciasAcademicas: [
        {
          titulo: 'Bachelor of Computer Science',
          instituicao: 'Universidade Estácio de Sá',
          periodo: 'January 2024 - December 2025',
          descricao:
            'Complete Computer Science degree focused on software development, data structures, algorithms, software engineering and databases.',
        },
        {
          titulo: 'Technical Degree in Systems Development',
          instituicao: 'SENAI-MG',
          periodo: 'September 2024 - March 2026',
          descricao:
            'Technical training focused on web development, functional programming, databases and software development methodologies.',
        },
        {
          titulo: 'Bachelor of Computer Engineering',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'January 2022 - December 2023 (College Transfer)',
          descricao:
            'Higher education in Computer Engineering with emphasis on algorithms and data structures, algorithm analysis and complexity, object-oriented programming.',
        },
        {
          titulo: 'Bachelor of Control and Automation Engineering',
          instituicao: 'CEFET-MG Campus Leopoldina',
          periodo: 'January 2016 - December 2021 (Course Change)',
          descricao:
            'Higher education in Control and Automation Engineering with emphasis on control systems, industrial automation, embedded systems and robotics.',
        },
        {
          titulo: 'Technical Degree in Mechatronics',
          instituicao: 'SENAI-MG',
          periodo: 'August 2012 - December 2013',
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
