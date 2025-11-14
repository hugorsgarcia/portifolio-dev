'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CaretLeft, CaretRight, GithubLogo, Globe } from 'phosphor-react';
import Image from 'next/image';

interface ProjetosProps {
  idioma: 'pt' | 'en';
}

interface Projeto {
  nome: string;
  gradient: string;
  icon: string;
  tags: string[];
  descricao: string;
  descricaoEn: string;
  githubUrl: string;
  liveUrl?: string;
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
      nome: 'TMDB Movies API',
      gradient: 'from-red-500 to-pink-600',
      icon: '🎬',
      tags: ['Next.js', 'TypeScript', 'TMDB API'],
      descricao:
        'Aplicação web para visualização de filmes e séries populares consumindo a API do TMDB. Implementei listagem com infinite scroll, busca por título, páginas de detalhes com trailers, navegação por gêneros e layout responsivo. Sistema otimizado com Next.js Image e tratamento de erros completo.',
      descricaoEn:
        'Web application for viewing popular movies and series consuming the TMDB API. Implemented listing with infinite scroll, title search, detail pages with trailers, genre navigation and responsive layout. System optimized with Next.js Image and complete error handling.',
      githubUrl: 'https://github.com/hugorsgarcia/tmdb-movies-api',
      liveUrl: 'https://tmdb-movies-api.vercel.app',
      imagens: [
        'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg',
        'https://images.pexels.com/photos/436413/pexels-photo-436413.jpeg',
      ],
    },
    {
      nome: 'Game Boy Emulator',
      gradient: 'from-purple-500 to-indigo-600',
      icon: '🎮',
      tags: ['Java', 'CPU Emulation', 'PPU'],
      descricao:
        'Emulador do Game Boy clássico (DMG) desenvolvido em Java como TCC. Implementei CPU Sharp LR35902 (baseado no Z80), PPU com precisão ciclo-a-ciclo, APU para áudio, MMU e suporte a cartuchos MBC. Sistema com timing preciso e compatibilidade com test ROMs oficiais.',
      descricaoEn:
        'Classic Game Boy (DMG) emulator developed in Java as final project. Implemented Sharp LR35902 CPU (Z80-based), PPU with cycle-accurate precision, APU for audio, MMU and MBC cartridge support. System with precise timing and compatibility with official test ROMs.',
      githubUrl: 'https://github.com/hugorsgarcia/gbemulator',
      imagens: [
        'https://images.pexels.com/photos/371924/pexels-photo-371924.jpeg',
        'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      ],
    },
    {
      nome: 'Sistema de Academia',
      gradient: 'from-green-500 to-teal-600',
      icon: '💪',
      tags: ['Node.js', 'MySQL', 'Knex.js', 'JWT'],
      descricao:
        'Backend completo para gerenciamento de academias com Node.js e MySQL. Implementei autenticação JWT com roles, gestão de alunos e treinos, sistema de check-in com QR Code, pagamentos integrados (Stripe, Mercado Pago), IA para geração de treinos personalizados e dashboard com métricas em tempo real.',
      descricaoEn:
        'Complete backend for gym management with Node.js and MySQL. Implemented JWT authentication with roles, student and workout management, QR Code check-in system, integrated payments (Stripe, Mercado Pago), AI for personalized workout generation and real-time metrics dashboard.',
      githubUrl: 'https://github.com/hugorsgarcia/academia',
      imagens: [
        'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg',
        'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg',
      ],
    },
    {
      nome: 'API de Gerenciamento de Pedidos',
      gradient: 'from-blue-500 to-cyan-600',
      icon: '📦',
      tags: ['Node.js', 'Fastify', 'MySQL', 'Knex.js'],
      descricao:
        'API REST para gerenciamento de pedidos com Node.js e Fastify. Sistema completo com gestão de produtos, clientes, marcas e pedidos. Implementei controle automático de estoque, cálculo de totais, transações seguras, validação com JSON Schema e documentação interativa com Swagger.',
      descricaoEn:
        'REST API for order management with Node.js and Fastify. Complete system with product, customer, brand and order management. Implemented automatic stock control, total calculation, secure transactions, JSON Schema validation and interactive Swagger documentation.',
      githubUrl: 'https://github.com/hugorsgarcia/API_de_pedidos',
      imagens: [
        'https://images.pexels.com/photos/4464482/pexels-photo-4464482.jpeg',
        'https://images.pexels.com/photos/3044538/pexels-photo-3044538.jpeg',
      ],
    },
    {
      nome: 'Via CEP - Sistema de Cadastro',
      gradient: 'from-orange-500 to-red-600',
      icon: '📍',
      tags: ['React', 'Via CEP API', 'LocalStorage'],
      descricao:
        'Aplicação web para cadastro de endereços com auto-preenchimento usando CEP. Implementei integração com API ViaCEP, validação de formulário, tema claro/escuro, persistência com LocalStorage e design responsivo. Sistema com tratamento de erros e validação de email e CEP.',
      descricaoEn:
        'Web application for address registration with auto-fill using postal code. Implemented integration with ViaCEP API, form validation, light/dark theme, LocalStorage persistence and responsive design. System with error handling and email and postal code validation.',
      githubUrl: 'https://github.com/hugorsgarcia/API-viaCep',
      liveUrl: 'https://api-via-cep-one.vercel.app',
      imagens: [
        'https://images.pexels.com/photos/618863/pexels-photo-618863.jpeg',
        'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
      ],
    },
    {
      nome: 'Cuida Plus',
      gradient: 'from-pink-500 to-rose-600',
      icon: '🏥',
      tags: ['React', 'TypeScript', 'Tailwind CSS'],
      descricao:
        'Sistema de saúde desenvolvido com React e TypeScript. Plataforma moderna com interface responsiva usando Tailwind CSS, focada em oferecer soluções de gestão para área da saúde. Deploy realizado na Vercel com configuração otimizada para produção.',
      descricaoEn:
        'Healthcare system developed with React and TypeScript. Modern platform with responsive interface using Tailwind CSS, focused on providing management solutions for healthcare. Deployed on Vercel with optimized production configuration.',
      githubUrl: 'https://github.com/hugorsgarcia/cuida-plus',
      liveUrl: 'https://cuida-plus.vercel.app',
      imagens: [
        'https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg',
        'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg',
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
              className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl group"
            >
              <div className={`relative h-48 flex items-center justify-center bg-gradient-to-br ${projeto.gradient}`}>
                <span className="text-8xl">{projeto.icon}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  {projeto.nome}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {projeto.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/20 text-white rounded-full text-sm font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={projeto.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl transition-all font-semibold"
                  >
                    <GithubLogo size={20} weight="fill" />
                    GitHub
                  </a>
                  {projeto.liveUrl ? (
                    <a
                      href={projeto.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all font-semibold"
                    >
                      <Globe size={20} weight="fill" />
                      Demo
                    </a>
                  ) : (
                    <button
                      onClick={() => abrirModal(projeto)}
                      className="flex-1 flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl transition-all font-semibold"
                    >
                      Ver Mais
                    </button>
                  )}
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
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <span className="text-6xl">{projetoSelecionado.icon}</span>
                    <h3 className="text-3xl font-bold text-blue-900">
                      {projetoSelecionado.nome}
                    </h3>
                  </div>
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

                <p className="text-gray-700 leading-relaxed text-lg mb-8">
                  {idioma === 'pt'
                    ? projetoSelecionado.descricao
                    : projetoSelecionado.descricaoEn}
                </p>

                <div className="flex gap-4">
                  <a
                    href={projetoSelecionado.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl transition-all font-semibold"
                  >
                    <GithubLogo size={24} weight="fill" />
                    Ver no GitHub
                  </a>
                  {projetoSelecionado.liveUrl && (
                    <a
                      href={projetoSelecionado.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-all font-semibold"
                    >
                      <Globe size={24} weight="fill" />
                      Ver Demo
                    </a>
                  )}
                </div>

                {projetoSelecionado.imagens.length > 0 && (
                  <div className="mt-8 relative">
                    <button
                      onClick={imagemAnterior}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                    >
                      <CaretLeft size={24} weight="bold" className="text-blue-900" />
                    </button>
                    <Image
                      src={projetoSelecionado.imagens[imagemAtual]}
                      alt={`${projetoSelecionado.nome} - Imagem ${imagemAtual + 1}`}
                      width={800}
                      height={450}
                      className="w-full h-auto rounded-2xl shadow-xl"
                    />
                    <button
                      onClick={proximaImagem}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                    >
                      <CaretRight size={24} weight="bold" className="text-blue-900" />
                    </button>
                    <div className="flex justify-center gap-2 mt-4">
                      {projetoSelecionado.imagens.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImagemAtual(i)}
                          className={`w-3 h-3 rounded-full transition-all ${
                            i === imagemAtual
                              ? 'bg-blue-600 w-8'
                              : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projetos;
