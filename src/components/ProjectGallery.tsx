/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ExternalLink, Github, ArrowRight, X, Info } from 'lucide-react';
import { getProjects } from '../portfolioService';
import { Project } from '../types';

export function ProjectGallery() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const categories = ['All', 'Productivity', 'Machine Learning', 'LLMs'];

  // Filter pipeline
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-16 bg-slate-50/30 dark:bg-slate-900/10" id="projects-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Selected Work Gallery
          </h2>
          <p className="mt-4 text-base font-sans leading-relaxed text-slate-500 dark:text-slate-400">
            Explored systems built with exact focus on modular architecture, zero-trust constraints, and visual depth.
          </p>
        </div>

        {/* Filter Toolbar controls */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-b border-slate-200/50 pb-6 dark:border-slate-800/40 sm:flex-row">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 order-2 sm:order-1">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-display text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10'
                      : 'bg-white border text-slate-600 border-slate-200/60 hover:border-emerald-500/30 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box inputs */}
          <div className="relative w-full max-w-xs order-1 sm:order-2">
            <span className="absolute inset-y-0 left-3 flex items-center pr-1.5">
              <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
            </span>
            <input
              type="text"
              placeholder="Search by title or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white/70 py-2.5 pl-10 pr-4 font-sans text-xs transition-colors focus:border-emerald-500 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 text-xs font-semibold"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Products Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-250/20 bg-white dark:bg-slate-900/50 shadow-md hover:shadow-xl dark:border-slate-800/40 transition-shadow duration-300 flex flex-col h-full"
              >
                {/* Product Cover image */}
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Category overlay label */}
                  <span className="absolute top-3 left-3 bg-slate-950/70 border border-slate-800 text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded text-emerald-400 font-semibold backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
                    {project.title}
                  </h3>
                  
                  <p className="mt-2.5 font-sans text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  {/* Dev Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTAs details drawer trigger */}
                  <div className="mt-5 border-t border-slate-150/40 pt-4 flex items-center justify-between">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center space-x-1 font-display text-xs font-bold text-emerald-500 cursor-pointer hover:text-emerald-600"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>Learn More</span>
                    </button>

                    <div className="flex items-center space-x-2">
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          aria-label="GitHub Repository"
                          className="p-1 px-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          aria-label="Live Demo link"
                          className="p-1 px-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty matching fallback alert */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center border rounded-2l border-dashed border-slate-200 p-12 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/20"
          >
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              No matching projects resolved inside schema catalog.
            </p>
          </motion.div>
        )}

      </div>

      {/* Project Details Modal Drawer Overlay */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Blurry Backdrop background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 max-h-[90vh] flex flex-col"
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-slate-950/20 border border-white/5 text-white backdrop-blur-md active:scale-90 hover:bg-slate-950/40"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Cover Image */}
              <div className="h-52 w-full relative">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 text-slate-50 flex items-end p-6">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded border bg-emerald-500/10 text-emerald-400 border-emerald-500/20 mb-2 inline-block">
                      {activeProject.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-black">
                      {activeProject.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Description Body scrollable */}
              <div className="p-6 overflow-y-auto custom-scrollbar flex-grow space-y-4">
                
                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    Project Overview
                  </h4>
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {activeProject.longDescription || activeProject.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    Technology Architecture
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="font-mono text-[10px] sm:text-xs bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal Footer link handles */}
              <div className="border-t border-slate-200 dark:border-slate-850 p-4.5 bg-slate-50 dark:bg-slate-900/50 flex flex-wrap items-center justify-end gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-1.5 border border-slate-200 rounded-xl px-4 py-2 font-display text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                )}
                
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-1.5 rounded-xl bg-emerald-500 px-4 py-2 font-display text-xs font-bold text-white shadow shadow-emerald-500/10 hover:bg-emerald-600"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Launch Application</span>
                  </a>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
