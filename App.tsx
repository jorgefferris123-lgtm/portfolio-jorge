/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronLeft, ChevronRight, Briefcase, Mail, Monitor, ArrowDown, CheckCircle, Target, Layers, Image as ImageIcon, ZoomIn, Linkedin, MessageCircle } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ProjectCard from './components/ArtistCard';
import AIChat from './components/AIChat';
import { Project } from './types';

// Portfolio Data Updated
const PROJECTS: Project[] = [
  {
    id: 1,
    titulo: "ADRIHOSAN",
    categoria: "E-COMMERCE & SEO 360",
    imagenPrincipal: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop', // Bathroom/Home context
    contexto: "E-commerce del sector hogar y baño con catálogo extenso. El contenido existente no lograba captar usuarios en fases avanzadas de decisión de compra.",
    objetivo: "Convertir el contenido en un canal de venta directa, atacando intenciones de búsqueda transaccionales y mejorando la UX.",
    estrategia: [
        "Keyword Research basado en intención de usuario.",
        "Contenidos 'Problem-Solution' (Parte baja del embudo).",
        "Sincronización con campañas estacionales (Black Friday)."
    ],
    acciones: [
        {
            titulo: "SEO: Respuesta a Intención de Búsqueda",
            descripcion: "Creación de contenidos que resuelven problemas específicos del usuario. Ejemplo viral: Solución a 'Me ha explotado la mampara' y guías sobre 'Baldosa hidráulica'.",
            imagenPlaceholder: "https://i.ibb.co/KzzMxjS7/adrihosan-google.jpg"
        },
        {
            titulo: "Infraestructura Black Friday",
            descripcion: "Planificación anual. Diseño de landings con contadores de urgencia, optimización responsive y enfoque total a conversión.",
            imagenPlaceholder: "https://i.ibb.co/ym4CX5S5/adrihosan-bf.jpg"
        },
        {
            titulo: "Email Marketing de Activación",
            descripcion: "Segmentación y envío a BBDD (+5.000 usuarios) para recuperación de carritos y venta cruzada.",
            imagenPlaceholder: "https://i.ibb.co/r2TnWqhd/adrihosan-mail.jpg"
        },
        {
            titulo: "UX & Prototipado (Wireframes)",
            descripcion: "Diseño de wireframes estructurales para definir la arquitectura de información y optimizar la conversión de las Landing Pages antes del desarrollo.",
            imagenPlaceholder: "https://i.ibb.co/B5s7bPR4/wireframe.jpg"
        }
    ],
    resultados: [
        "Posición #1 absoluta en Google para keywords de nicho.",
        "Dominio de FAQs y Fragmentos Destacados (Featured Snippets).",
        "El blog se convirtió en una palanca real de facturación."
    ]
  },
  {
    id: 2,
    titulo: "14SOLES",
    categoria: "SEO B2B & BOFU",
    imagenPrincipal: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', // Analytics/Data context
    contexto: "Agencia con presencia digital pero sin estrategia de captación definida. El blog corporativo no generaba leads cualificados.",
    objetivo: "Transformar el blog en una herramienta comercial para captar clientes con intención de contratación inminente.",
    estrategia: [
        "Enfoque 100% BOFU (Bottom of the Funnel).",
        "Especialización por verticales de negocio."
    ],
    acciones: [
        {
            titulo: "Estrategia de Nichos Verticales",
            descripcion: "En lugar de atacar keywords genéricas ('diseño web'), atacamos necesidades específicas del cliente ideal.",
            imagenPlaceholder: "https://i.ibb.co/TqHqyhpT/14soles-excel.jpg"
        },
        {
            titulo: "Dominio de las SERPs",
            descripcion: "Logramos el Top 1 para términos de alta rentabilidad como 'Diseño web para clínicas dermatológicas' y 'Diseño web para clubes de pádel'.",
            imagenPlaceholder: "https://i.ibb.co/rG8381gk/14soles-top1.jpg"
        }
    ],
    resultados: [
        "Tráfico cualificado con intención real de compra.",
        "Blog convertido en activo comercial automático.",
        "Posicionamiento líder en verticales competidos."
    ]
  },
  {
    id: 3,
    titulo: "RESISTENCIAS REGIA",
    categoria: "BRANDING & LEGADO",
    imagenPrincipal: 'https://i.ibb.co/bRmXjv8F/regia.jpg', // Updated Cover Image
    contexto: "Marca industrial con +75 años de historia. Necesitaba actualizar su identidad visual sin perder la solidez de su trayectoria.",
    objetivo: "Construir un sistema visual coherente que transmita profesionalidad y respete el legado histórico.",
    estrategia: [
        "Auditoría de marca histórica.",
        "Sistema de diseño modular.",
        "Adaptación a nuevos canales digitales."
    ],
    acciones: [
        {
            titulo: "Restyling y Manual de Marca",
            descripcion: "Desarrollo completo del manual de identidad corporativa, normalizando tipografías, colores y usos del logotipo.",
            imagenPlaceholder: "https://i.ibb.co/fYg8kQ1n/regia-manual.jpg"
        },
        {
            titulo: "Aplicaciones Reales",
            descripcion: "Implementación de la nueva marca en papelería, entorno digital y soportes físicos.",
            imagenPlaceholder: "https://i.ibb.co/4ncpnntt/regia-mockup.jpg"
        }
    ],
    resultados: [
        "Identidad visual moderna y coherente.",
        "Mejora inmediata en la percepción de valor de la marca.",
        "Base sólida para futuras acciones de marketing."
    ]
  },
  {
    id: 4,
    titulo: "EDDIE MOON",
    categoria: "CONTENT & NARRATIVA",
    imagenPrincipal: 'https://i.ibb.co/HfMQLf3N/4d54b6e3d5a347d49d37eeeef24cd3-eddie-moon-barbershop-biz-photo-af4b492db532458382a8a4d20b5031-booksy.jpg', // Updated Cover Image
    contexto: "Marca de moda vinculada al lifestyle 'Cortes Sexy'. Necesitaba una voz propia y diferencial en redes.",
    objetivo: "Construir una identidad de marca reconocible a través de una narrativa visual potente.",
    estrategia: [
        "Desarrollo de Claim propio.",
        "Content Marketing audiovisual."
    ],
    acciones: [
        {
            titulo: "La Casa de los Cortes Sexy",
            descripcion: "Desarrollo del claim y gestión creativa del discurso de marca para diferenciarla de la competencia.",
            imagenPlaceholder: "https://i.ibb.co/CfqtQpZ/eddie-feed.jpg"
        }
    ],
    resultados: [
        "Identidad verbal y visual clara.",
        "Alta reconocibilidad por parte de la audiencia.",
        "Coherencia total entre producto y comunicación."
    ]
  }
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Close expanded image on Escape
      if (e.key === 'Escape' && expandedImage) {
        setExpandedImage(null);
        return;
      }
      
      if (!selectedProject) return;
      if (e.key === 'ArrowLeft') navigateProject('prev');
      if (e.key === 'ArrowRight') navigateProject('next');
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, expandedImage]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigateProject = (direction: 'next' | 'prev') => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % PROJECTS.length;
    } else {
      nextIndex = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    }
    setSelectedProject(PROJECTS[nextIndex]);
  };
  
  return (
    <div className="relative min-h-screen cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      <AIChat />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6 bg-[#F9F7F2]/90 backdrop-blur-md border-b border-[#800020]/5">
        <div className="font-heading text-xl md:text-2xl font-black tracking-tight text-[#1a1a1a] cursor-default z-50">
          JORGE FERRIS
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-xs font-extrabold tracking-widest uppercase text-[#1a1a1a]/70 font-heading">
          {['Inicio', 'Casos de Éxito', 'Contacto'].map((item) => {
            const id = item === 'Inicio' ? 'hero' : item === 'Casos de Éxito' ? 'projects' : 'contact';
            return (
              <button 
                key={item} 
                onClick={() => scrollToSection(id)}
                className="hover:text-[#800020] transition-colors cursor-pointer bg-transparent border-none relative group"
                data-hover="true"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#800020] transition-all group-hover:w-full" />
              </button>
            )
          })}
        </div>
        
        <button 
          onClick={() => scrollToSection('projects')}
          className="hidden md:flex items-center gap-2 border-2 border-[#800020] px-6 py-2 text-xs font-black tracking-widest uppercase bg-[#800020] text-white hover:bg-[#600018] transition-all duration-300 cursor-pointer rounded-sm"
          data-hover="true"
        >
          Ver Proyectos
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[#1a1a1a] z-50 relative w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#F9F7F2] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Inicio', 'Casos de Éxito', 'Contacto'].map((item) => {
              const id = item === 'Inicio' ? 'hero' : item === 'Casos de Éxito' ? 'projects' : 'contact';
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(id)}
                  className="text-3xl font-heading font-black text-[#1a1a1a] hover:text-[#800020] transition-colors uppercase bg-transparent border-none"
                >
                  {item}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header id="hero" className="relative h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full"
        >
           {/* Role / Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-4 text-xs font-black text-[#800020] tracking-[0.3em] uppercase mb-6 md:mb-8"
          >
            <div className="h-[2px] w-8 bg-[#800020]" />
            <span>PORTFOLIO DIGITAL</span>
            <div className="h-[2px] w-8 bg-[#800020]" />
          </motion.div>

          {/* Infinite Marquee */}
          <div className="w-full overflow-hidden mb-6 bg-transparent py-2 max-w-[100vw]">
             <motion.div
                className="flex whitespace-nowrap"
                initial={{ x: 0 }}
                animate={{ x: "-50%" }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
             >
                {[...Array(6)].map((_, i) => (
                  <span key={i} className="mx-2 md:mx-4 text-[#800020]/80 font-heading font-light uppercase text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em]">
                     • MAIL MARKETING • ESTRATEGIA SEO • ANÁLISIS DE DATOS • SOCIAL MEDIA 
                  </span>
                ))}
             </motion.div>
          </div>

          {/* Main Title */}
          <div className="relative w-full flex flex-col justify-center items-center gap-2 px-4">
            <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-[#1a1a1a] uppercase">
              JORGE FERRIS
            </h1>
            <GradientText 
              text="MARKETING CON PROPÓSITO" 
              as="h2" 
              className="text-5xl md:text-8xl lg:text-9xl font-heading font-black tracking-tighter text-center leading-[0.9] uppercase" 
            />
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-10 px-6 text-lg md:text-xl font-medium max-w-2xl mx-auto text-[#1a1a1a]/80 leading-relaxed font-heading"
          >
            No solo es marketing. Son resultados. Una colección de estrategias y hazañas digitales que han transformado marcas.
          </motion.p>
        </motion.div>
        
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#800020] animate-bounce"
        >
            <ArrowDown className="w-6 h-6" />
        </motion.div>
      </header>

      {/* PORTFOLIO GRID SECTION */}
      <section id="projects" className="relative z-10 py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 px-4 border-b border-[#800020]/10 pb-8">
             <h2 className="text-4xl md:text-5xl font-heading font-black uppercase text-[#1a1a1a]">
              Mis Casos <br/> 
              <span className="text-[#800020]">de Éxito</span>
            </h2>
            <p className="text-[#1a1a1a]/60 max-w-sm mt-6 md:mt-0 text-right md:text-left text-sm leading-relaxed font-medium">
              Selección de proyectos estratégicos ejecutados con precisión y enfoque en el retorno de inversión.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12 md:gap-y-16">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER SECTION */}
      <footer id="contact" className="relative z-10 border-t border-[#800020]/10 py-24 md:py-32 bg-[#F9F7F2]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-black mb-8 text-[#1a1a1a] uppercase leading-tight">
             ¿BUSCAS TALENTO CON <br/> <span className="text-[#800020]">HAMBRE Y ESTRATEGIA?</span>
          </h2>
          <p className="text-xl text-[#1a1a1a]/70 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
            No busco solo unas prácticas. Busco aportar valor real desde el primer día. <br className="hidden md:block" />
            Tengo la metodología, las herramientas y la actitud. ¿Hablamos?
          </p>
          
          {/* Main CTA: WhatsApp */}
          <a 
            href="https://wa.me/34634792306"
            target="_blank"
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-3 bg-[#800020] text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-[#1a1a1a] transition-colors duration-300 shadow-lg hover:shadow-xl mb-16"
            data-hover="true"
          >
            <MessageCircle className="w-5 h-5" />
            Hablemos por WhatsApp 💬
          </a>

          {/* Secondary Links: Email & LinkedIn */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mb-16">
             <a 
               href="mailto:jorgeferris123@gmail.com" 
               className="flex items-center gap-2 text-[#1a1a1a] hover:text-[#800020] font-bold uppercase tracking-wider transition-colors text-lg group"
               data-hover="true"
             >
               <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
               O mándame un correo ✉️
             </a>
             
             <a 
               href="https://www.linkedin.com/in/jorge-ferris/" 
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center gap-2 text-[#1a1a1a] hover:text-[#800020] font-bold uppercase tracking-wider transition-colors text-lg group"
               data-hover="true"
             >
               <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
               LinkedIn
             </a>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-[#800020]/10 pt-8 text-xs text-[#1a1a1a]/40 uppercase tracking-widest font-bold">
             &copy; {new Date().getFullYear()} JORGE FERRIS
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#1a1a1a]/80 backdrop-blur-sm cursor-auto overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#F9F7F2] overflow-hidden flex flex-col shadow-2xl rounded-sm my-8"
            >
              {/* Header Bar */}
              <div className="sticky top-0 z-10 flex justify-between items-center p-6 border-b border-[#800020]/10 bg-[#F9F7F2]/95 backdrop-blur-sm">
                <div>
                  <h3 className="font-heading font-black text-xl md:text-2xl text-[#1a1a1a] uppercase leading-none">
                    {selectedProject.titulo}
                  </h3>
                  <span className="text-[10px] font-bold text-[#800020] uppercase tracking-widest mt-1 block">
                    {selectedProject.categoria}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full hover:bg-[#800020]/5 text-[#1a1a1a] transition-colors"
                  data-hover="true"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-6 md:p-12 space-y-12">
                
                {/* 1. INTRO: Context & Objective */}
                <div className="grid md:grid-cols-12 gap-8 items-start">
                  <div className="md:col-span-12 bg-white p-8 border border-[#800020]/10 rounded-sm">
                     <div className="flex items-start gap-3 mb-4">
                        <Target className="w-5 h-5 text-[#800020] mt-1 shrink-0" />
                        <h4 className="font-heading font-bold uppercase tracking-wider text-sm text-[#800020]">El Desafío</h4>
                     </div>
                     <p className="text-[#1a1a1a]/60 font-light text-lg mb-6 leading-relaxed">
                       {selectedProject.contexto}
                     </p>
                     <p className="text-[#1a1a1a] font-bold text-xl leading-snug border-l-2 border-[#800020] pl-6">
                       "{selectedProject.objetivo}"
                     </p>
                  </div>
                </div>

                {/* 2. STRATEGY: List */}
                <div>
                   <h4 className="flex items-center gap-2 font-heading font-black uppercase text-lg mb-6 border-b border-[#1a1a1a]/10 pb-2">
                     <Layers className="w-5 h-5 text-[#800020]" /> Estrategia
                   </h4>
                   <ul className="grid md:grid-cols-3 gap-4">
                     {selectedProject.estrategia.map((point, i) => (
                       <li key={i} className="flex items-start gap-3 text-sm font-medium bg-white p-4 border border-[#e5e5e5] rounded-sm">
                         <div className="w-1.5 h-1.5 bg-[#800020] rounded-full mt-1.5 shrink-0" />
                         {point}
                       </li>
                     ))}
                   </ul>
                </div>

                {/* 3. ACTIONS (THE CORE): Blocks */}
                <div>
                  <h4 className="flex items-center gap-2 font-heading font-black uppercase text-lg mb-8 border-b border-[#1a1a1a]/10 pb-2">
                     <Monitor className="w-5 h-5 text-[#800020]" /> Acciones y Evidencias
                   </h4>
                   <div className="space-y-12">
                      {selectedProject.acciones.map((accion, i) => (
                        <div key={i} className="grid md:grid-cols-2 gap-8 items-start">
                           {/* Text Side */}
                           <div className="md:sticky md:top-32">
                              <span className="text-[#800020] font-black text-4xl opacity-20 select-none block mb-2">0{i + 1}</span>
                              <h5 className="font-bold text-xl text-[#1a1a1a] mb-3 uppercase">{accion.titulo}</h5>
                              <p className="text-[#1a1a1a]/70 leading-relaxed">
                                {accion.descripcion}
                              </p>
                           </div>
                           
                           {/* Image Side */}
                           <div className="relative group cursor-zoom-in" onClick={() => setExpandedImage(accion.imagenPlaceholder)}>
                              <div className="aspect-[16/9] bg-[#1a1a1a] rounded-sm relative overflow-hidden border-2 border-[#1a1a1a]">
                                 <img 
                                   src={accion.imagenPlaceholder} 
                                   alt={accion.titulo}
                                   referrerPolicy="no-referrer"
                                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                 />
                                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                                      <ZoomIn className="w-6 h-6 text-white" />
                                    </div>
                                 </div>
                              </div>
                              <div className="absolute -bottom-2 -right-2 w-full h-full border border-[#800020] -z-10" />
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                {/* 4. RESULTS: Checklist */}
                <div className="bg-[#1a1a1a] text-[#F9F7F2] p-8 md:p-12 rounded-sm relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-[#800020] opacity-20 blur-[100px] rounded-full" />
                   
                   <h4 className="relative z-10 font-heading font-black uppercase text-2xl mb-8 flex items-center gap-3">
                     <CheckCircle className="w-6 h-6 text-[#800020]" /> Impacto Real
                   </h4>
                   
                   <ul className="relative z-10 space-y-4">
                     {selectedProject.resultados.map((resultado, i) => (
                       <li key={i} className="flex items-center gap-4 text-lg font-light border-b border-[#F9F7F2]/10 pb-4 last:border-0 last:pb-0">
                         <span className="text-[#800020] font-bold">✓</span>
                         {resultado}
                       </li>
                     ))}
                   </ul>
                </div>

              </div>

              {/* Navigation Footer */}
              <div className="flex justify-between items-center p-4 bg-white border-t border-[#800020]/10">
                <button
                  onClick={(e) => { e.stopPropagation(); navigateProject('prev'); }}
                  className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#1a1a1a]/60 hover:text-[#800020] transition-colors"
                  data-hover="true"
                >
                  <ChevronLeft className="w-4 h-4" /> Anterior
                </button>
                 <span className="text-xs text-[#1a1a1a]/30 hidden md:block font-bold">Navegar Casos</span>
                <button
                  onClick={(e) => { e.stopPropagation(); navigateProject('next'); }}
                  className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#1a1a1a]/60 hover:text-[#800020] transition-colors"
                  data-hover="true"
                >
                  Siguiente <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedImage(null)}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
          >
            <button
               onClick={() => setExpandedImage(null)}
               className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={expandedImage}
              alt="Ampliada"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;