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
  icon: string;
  iconImage?: string;
  tags: string[];
  descricao: string;
  descricaoEn: string;
  githubUrl: string;
  liveUrl?: string;
  imagens: string[];
  verMaisLabel?: { pt: string; en: string };
}

const Projetos = ({ idioma }: ProjetosProps) => {
  const [projetoSelecionado, setProjetoSelecionado] = useState<Projeto | null>(
    null
  );
  const [imagemAtual, setImagemAtual] = useState(0);

  const textos = {
    pt: {
      titulo: 'Projetos',
      verMais: 'Ver Mais',
    },
    en: {
      titulo: 'Projects',
      verMais: 'See More',
    },
  };

  const projetos: Projeto[] = [
    {
      nome: 'TMDB Movies API',
      icon: '🎬',
      tags: ['Next.js', 'TypeScript', 'TMDB API'],
      descricao:
        'Aplicação web para visualização de filmes e séries populares consumindo a API do TMDB. Implementei listagem com infinite scroll, busca por título, páginas de detalhes com trailers, navegação por gêneros e layout responsivo. Sistema otimizado com Next.js Image e tratamento de erros completo.',
      descricaoEn:
        'Web application for viewing popular movies and series consuming the TMDB API. Implemented listing with infinite scroll, title search, detail pages with trailers, genre navigation and responsive layout. System optimized with Next.js Image and complete error handling.',
      githubUrl: 'https://github.com/hugorsgarcia/tmdb-movies-api',
      liveUrl: 'https://tmdb-cine-sync.vercel.app/',
      imagens: [
        'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg',
        'https://images.pexels.com/photos/436413/pexels-photo-436413.jpeg',
      ],
    },
    {
      nome: 'Game Boy Emulator',
      icon: '🎮',
      tags: ['Java', 'CPU Emulation', 'PPU'],
      descricao:
        'Emulador do Game Boy clássico (DMG) desenvolvido em Java como TCC. Implementei CPU Sharp LR35902 (baseado no Z80), PPU com precisão ciclo-a-ciclo, APU para áudio, MMU e suporte a cartuchos MBC. Sistema com timing preciso e compatibilidade com test ROMs oficiais.',
      descricaoEn:
        'Classic Game Boy (DMG) emulator developed in Java as final project. Implemented Sharp LR35902 CPU (Z80-based), PPU with cycle-accurate precision, APU for audio, MMU and MBC cartridge support. System with precise timing and compatibility with official test ROMs.',
      githubUrl: 'https://github.com/hugorsgarcia/gbemulator',
      verMaisLabel: { pt: 'Saber Mais', en: 'Learn More' },
      imagens: [
        'https://images.pexels.com/photos/19658253/pexels-photo-19658253.jpeg',
        'https://images.pexels.com/photos/35494269/pexels-photo-35494269.jpeg',
      ],
    },
    {
      nome: 'Sistema de Academia',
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
      nome: 'TrueAudio',
      icon: '',
      iconImage: '/trueaudio-icon.png',
      tags: ['Chrome Extension', 'JavaScript', 'YouTube API'],
      descricao:
        'Extensão para Chrome que força o YouTube a reproduzir vídeos no idioma de áudio de sua preferência, eliminando o áudio dublado por IA automaticamente. Utiliza hooks na API interna do player do YouTube, detecção inteligente da faixa original, monitoramento anti-override e armazenamento persistente de preferências. Publicada na Chrome Web Store.',
      descricaoEn:
        'Chrome extension that forces YouTube to play videos in your preferred audio language, automatically eliminating AI-dubbed audio. Uses hooks into YouTube\'s internal player API, smart original track detection, anti-override monitoring and persistent preference storage. Published on the Chrome Web Store.',
      githubUrl: 'https://github.com/hugorsgarcia/TrueAudio',
      liveUrl: 'https://chromewebstore.google.com/detail/trueaudio-youtube-audio-l/bcnghhkaekjmlpognnjphgchfjbmhnab',
      imagens: [
        'https://images.pexels.com/photos/4464482/pexels-photo-4464482.jpeg',
        'https://images.pexels.com/photos/3044538/pexels-photo-3044538.jpeg',
      ],
    },
    {
      nome: 'Rango - Sistema de Gestão de Pedidos',
      icon: '🍔',
      tags: ['React', 'TypeScript', 'Node.js'],
      descricao:
        'Sistema de gestão de pedidos projetado para otimizar o atendimento em restaurantes e lanchonetes. A plataforma oferece controle de cardápio, registro de pedidos e acompanhamento em tempo real para melhorar a eficiência operacional.',
      descricaoEn:
        'Order management system designed to optimize service in restaurants and snack bars. The platform offers menu control, order registration, and real-time tracking to improve operational efficiency.',
      githubUrl: 'https://github.com/hdldev123/sistema-rango',
      liveUrl: 'https://sistema-rango.vercel.app',
      imagens: [
        'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
        'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg',
      ],
    },
    {
      nome: 'Cuida Plus',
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
    {
      nome: 'Dieta.AI',
      icon: '',
      iconImage: '/dieta-ai-icon.png',
      tags: ['React Native', 'Expo', 'Node.js', 'Fastify', 'Google Gemini AI'],
      descricao:
        'Meu primeiro app mobile — aplicação fullstack que usa IA para gerar planos de dieta personalizados. O usuário insere dados físicos e objetivos, e o backend consulta o Google Gemini 2.0 para calcular calorias, macronutrientes e montar um cardápio completo. Gerenciamento de estado com Zustand, navegação com Expo Router e API robusta com Fastify.',
      descricaoEn:
        'My first mobile app — a fullstack application that uses AI to generate personalized diet plans. The user inputs physical data and goals, and the backend consults Google Gemini 2.0 to calculate calories, macronutrients and build a complete meal plan. State management with Zustand, navigation with Expo Router and robust API with Fastify.',
      githubUrl: 'https://github.com/hugorsgarcia/android-diet-app',
      imagens: [
        'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
        'https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg',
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
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-16 tracking-tight"
        >
          {textos[idioma].titulo}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projetos.map((projeto, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden transition-all duration-300 group"
            >
              {/* Icon header */}
              <div className="h-32 flex items-center justify-center bg-white/[0.02]">
                {projeto.iconImage ? (
                  <Image
                    src={projeto.iconImage}
                    alt={projeto.nome}
                    width={72}
                    height={72}
                    className="group-hover:scale-110 transition-transform duration-300 rounded-2xl"
                  />
                ) : (
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {projeto.icon}
                  </span>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-base font-semibold text-white mb-3">
                  {projeto.nome}
                </h3>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {projeto.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-white/[0.06] text-white/50 rounded-full text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a
                    href={projeto.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 glass-card hover:bg-white/10 text-white/50 hover:text-white/80 px-3 py-2 rounded-xl transition-all duration-300 text-xs font-medium"
                  >
                    <GithubLogo size={14} weight="regular" />
                    GitHub
                  </a>
                  {projeto.liveUrl ? (
                    <a
                      href={projeto.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 bg-teal-400/10 hover:bg-teal-400/20 text-teal-300/70 hover:text-teal-300 border border-teal-400/15 px-3 py-2 rounded-xl transition-all duration-300 text-xs font-medium"
                    >
                      <Globe size={14} weight="regular" />
                      Demo
                    </a>
                  ) : (
                    <button
                      onClick={() => abrirModal(projeto)}
                      className="flex-1 flex items-center justify-center gap-1.5 glass-card hover:bg-white/10 text-white/50 hover:text-white/80 px-3 py-2 rounded-xl transition-all duration-300 text-xs font-medium"
                    >
                      {projeto.verMaisLabel ? projeto.verMaisLabel[idioma] : textos[idioma].verMais}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {projetoSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={fecharModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-950 border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{projetoSelecionado.icon}</span>
                    <h3 className="text-2xl font-bold text-white">
                      {projetoSelecionado.nome}
                    </h3>
                  </div>
                  <button
                    onClick={fecharModal}
                    className="text-white/40 hover:text-white/80 p-2 rounded-full transition-colors"
                  >
                    <X size={24} weight="regular" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {projetoSelecionado.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-teal-400/10 text-teal-300/70 rounded-full text-xs font-medium border border-teal-400/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-white/50 leading-relaxed text-sm mb-8 font-light">
                  {idioma === 'pt'
                    ? projetoSelecionado.descricao
                    : projetoSelecionado.descricaoEn}
                </p>

                <div className="flex gap-3">
                  <a
                    href={projetoSelecionado.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 glass-card hover:bg-white/10 text-white/60 hover:text-white px-5 py-3 rounded-xl transition-all duration-300 text-sm font-medium"
                  >
                    <GithubLogo size={18} weight="regular" />
                    GitHub
                  </a>
                  {projetoSelecionado.liveUrl && (
                    <a
                      href={projetoSelecionado.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-teal-400/10 hover:bg-teal-400/20 text-teal-300/70 hover:text-teal-300 border border-teal-400/15 px-5 py-3 rounded-xl transition-all duration-300 text-sm font-medium"
                    >
                      <Globe size={18} weight="regular" />
                      Demo
                    </a>
                  )}
                </div>

                {projetoSelecionado.imagens.length > 0 && (
                  <div className="mt-8 relative">
                    <button
                      onClick={imagemAnterior}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 p-2 rounded-full transition-all"
                    >
                      <CaretLeft
                        size={20}
                        weight="bold"
                        className="text-white/70"
                      />
                    </button>
                    <Image
                      src={projetoSelecionado.imagens[imagemAtual]}
                      alt={`${projetoSelecionado.nome} - ${imagemAtual + 1}`}
                      width={800}
                      height={450}
                      className="w-full h-auto rounded-xl"
                    />
                    <button
                      onClick={proximaImagem}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 p-2 rounded-full transition-all"
                    >
                      <CaretRight
                        size={20}
                        weight="bold"
                        className="text-white/70"
                      />
                    </button>
                    <div className="flex justify-center gap-1.5 mt-4">
                      {projetoSelecionado.imagens.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImagemAtual(i)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === imagemAtual
                              ? 'bg-teal-400/70 w-6'
                              : 'bg-white/20 w-1.5 hover:bg-white/30'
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
