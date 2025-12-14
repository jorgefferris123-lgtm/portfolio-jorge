/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <motion.div
      className="group relative w-full bg-white cursor-pointer rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-[#800020]/20"
      whileHover={{ y: -8 }}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative h-[250px] overflow-hidden">
        <motion.img 
          src={project.imagenPrincipal} 
          alt={project.titulo} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-md">
          <ArrowUpRight className="w-5 h-5 text-[#800020]" />
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <span className="inline-block text-[10px] tracking-[0.2em] font-bold text-[#800020] uppercase mb-3 border-b border-[#800020]/20 pb-1">
          {project.categoria}
        </span>
        
        <h3 className="font-heading text-2xl font-bold text-[#1a1a1a] mb-3 leading-tight group-hover:text-[#800020] transition-colors uppercase">
          {project.titulo}
        </h3>
        
        <p className="text-sm font-light text-gray-600 leading-relaxed line-clamp-3">
          {project.contexto}
        </p>

        <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/50 group-hover:text-[#800020] transition-colors">
          <span>Ver Caso</span>
          <div className="h-[1px] w-8 bg-current transition-all group-hover:w-16" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;