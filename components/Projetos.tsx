'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CaretLeft, CaretRight } from 'phosphor-react';
import Image from 'next/image';

interface ProjetosProps {
  idioma: 'pt' | 'en';
}

interface Projeto {
  nome: string;
  imagem: string;
  tags: string[];
  descricao: string;
  descricaoEn: string;
  imagens: string[];
}

const Projetos = ({ idioma }: ProjetosProps) => {
  const [projetoSelecionado, setProjetoSelecionado] = useState<Projeto | null>(
    null
  );
  const [imagemAtual, setImagemAtual] = useState(0);

  const textos = {
    pt: {
      titulo: 'Projetos',
    },
    en: {
      titulo: 'Projects',
    },
  };

  const projetos: Projeto[] = [
    {
      nome: 'Sistema de Gestão Energética',
      imagem: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
      tags: ['React', 'Node.js', 'Oracle SQL'],
      descricao:
        'Sistema corporativo desenvolvido para o Grupo Energisa que permite o gerenciamento completo de dados energéticos. Implementei funcionalidades de dashboard interativo com gráficos em tempo real, integração com APIs REST para coleta de dados de medidores inteligentes e otimização de consultas SQL para melhor performance. O sistema processa milhares de registros diariamente e é utilizado por centenas de usuários.',
      descricaoEn:
        'Corporate system developed for Grupo Energisa that enables complete energy data management. Implemented interactive dashboard features with real-time charts, REST API integration for smart meter data collection, and SQL query optimization for better performance. The system processes thousands of records daily and is used by hundreds of users.',
      imagens: [
        'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
        'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg',
        'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg',
      ],
    },
    {
      nome: 'API REST de Gestão de Usuários',
      imagem: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
      tags: ['Java', 'Spring Boot', 'MySQL'],
      descricao:
        'API robusta e escalável desenvolvida com Spring Boot para gerenciamento de usuários e autenticação. Implementei JWT para segurança, validação de dados com Bean Validation, tratamento de exceções customizado e documentação completa com Swagger. A API suporta operações CRUD completas e inclui sistema de permissões por roles.',
      descricaoEn:
        'Robust and scalable API developed with Spring Boot for user management and authentication. Implemented JWT for security, data validation with Bean Validation, custom exception handling, and complete documentation with Swagger. The API supports full CRUD operations and includes a role-based permission system.',
      imagens: [
        'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
        'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
        'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg',
      ],
    },
    {
      nome: 'Dashboard Analítico',
      imagem: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
      tags: ['React', 'TypeScript', 'MongoDB'],
      descricao:
        'Dashboard interativo desenvolvido em React com TypeScript para visualização de dados analíticos. Implementei gráficos dinâmicos com bibliotecas de visualização, filtros avançados, exportação de relatórios em PDF/Excel e integração com MongoDB para persistência de dados. O sistema oferece insights em tempo real sobre métricas de negócio.',
      descricaoEn:
        'Interactive dashboard developed in React with TypeScript for analytical data visualization. Implemented dynamic charts with visualization libraries, advanced filters, PDF/Excel report export, and MongoDB integration for data persistence. The system provides real-time insights on business metrics.',
      imagens: [
        'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
        'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg',
        'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
      ],
    },
    {
      nome: 'E-commerce Full Stack',
      imagem: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
      tags: ['React', 'Node.js', 'Express', 'MongoDB'],
      descricao:
        'Plataforma de e-commerce completa com carrinho de compras, sistema de pagamento integrado, painel administrativo e gestão de estoque. Desenvolvi tanto o frontend responsivo quanto o backend com API REST, implementando autenticação segura, upload de imagens, sistema de busca e filtros, além de notificações em tempo real.',
      descricaoEn:
        'Complete e-commerce platform with shopping cart, integrated payment system, admin panel, and inventory management. Developed both responsive frontend and backend with REST API, implementing secure authentication, image upload, search and filter system, plus real-time notifications.',
      imagens: [
        'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
        'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg',
        'https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg',
      ],
    },
    {
      nome: 'App de Gerenciamento de Tarefas',
      imagem: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      tags: ['React', 'TypeScript', 'Node.js'],
      descricao:
        'Aplicação moderna de gerenciamento de tarefas com interface intuitiva e recursos avançados. Implementei drag-and-drop para reorganização de tarefas, sistema de tags e categorias, filtros dinâmicos, modo escuro/claro e sincronização em tempo real entre dispositivos. Utiliza Context API para gerenciamento de estado global.',
      descricaoEn:
        'Modern task management application with intuitive interface and advanced features. Implemented drag-and-drop for task reorganization, tag and category system, dynamic filters, dark/light mode, and real-time synchronization between devices. Uses Context API for global state management.',
      imagens: [
        'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
        'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg',
        'https://images.pexels.com/photos/5052875/pexels-photo-5052875.jpeg',
      ],
    },
    {
      nome: 'Sistema de Monitoramento IoT',
      imagem: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
      tags: ['Node.js', 'Express', 'MySQL'],
      descricao:
        'Backend para sistema de monitoramento IoT que coleta e processa dados de sensores em tempo real. Implementei WebSockets para comunicação bidirecional, sistema de alertas automáticos, armazenamento otimizado de séries temporais e API REST para consulta de histórico. O sistema processa mais de 10 mil leituras por minuto.',
      descricaoEn:
        'Backend for IoT monitoring system that collects and processes sensor data in real-time. Implemented WebSockets for bidirectional communication, automatic alert system, optimized time series storage, and REST API for history queries. The system processes over 10 thousand readings per minute.',
      imagens: [
        'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
        'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
        'https://images.pexels.com/photos/159201/circuit-circuit-board-resistor-computer-159201.jpeg',
      ],
    },
  ];

  const proximaImagem = () => {
    if (projetoSelecionado) {
      setImagemAtual((prev) =>
        prev === projetoSelecionado.imagens.length - 1 ? 0 : prev + 1
      );
    }
  };

  const imagemAnterior = () => {
    if (projetoSelecionado) {
      setImagemAtual((prev) =>
        prev === 0 ? projetoSelecionado.imagens.length - 1 : prev - 1
      );
    }
  };

  const abrirModal = (projeto: Projeto) => {
    setProjetoSelecionado(projeto);
    setImagemAtual(0);
  };

  const fecharModal = () => {
    setProjetoSelecionado(null);
    setImagemAtual(0);
  };

  return (
    <section id="projetos" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-white text-center mb-16"
        >
          {textos[idioma].titulo}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projetos.map((projeto, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => abrirModal(projeto)}
              className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={projeto.imagem}
                  alt={projeto.nome}
                  width={400}
                  height={192}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  {projeto.nome}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {projeto.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-cyan-400/20 text-cyan-200 rounded-full text-sm font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {projetoSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={fecharModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col lg:flex-row h-full">
                <div className="lg:w-1/2 p-8 overflow-y-auto">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl font-bold text-blue-900">
                      {projetoSelecionado.nome}
                    </h3>
                    <button
                      onClick={fecharModal}
                      className="text-blue-900 hover:bg-blue-100 p-2 rounded-full transition-colors"
                    >
                      <X size={28} weight="bold" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {projetoSelecionado.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {idioma === 'pt'
                      ? projetoSelecionado.descricao
                      : projetoSelecionado.descricaoEn}
                  </p>
                </div>

                <div className="lg:w-1/2 bg-gray-100 p-8 flex items-center justify-center relative">
                  <button
                    onClick={imagemAnterior}
                    className="absolute left-4 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                  >
                    <CaretLeft size={24} weight="bold" className="text-blue-900" />
                  </button>
                  <Image
                    src={projetoSelecionado.imagens[imagemAtual]}
                    alt={`${projetoSelecionado.nome} - Imagem ${imagemAtual + 1}`}
                    width={800}
                    height={600}
                    className="w-full h-auto rounded-2xl shadow-xl"
                  />
                  <button
                    onClick={proximaImagem}
                    className="absolute right-4 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                  >
                    <CaretRight size={24} weight="bold" className="text-blue-900" />
                  </button>
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {projetoSelecionado.imagens.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setImagemAtual(i)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          i === imagemAtual
                            ? 'bg-blue-600 w-8'
                            : 'bg-white/60 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projetos;
