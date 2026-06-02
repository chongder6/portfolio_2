/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Code2, Cpu, Layers, ShieldCheck, Mail, ArrowUpRight, 
  Terminal, Sparkle, Globe, Database, BookOpen, Check 
} from 'lucide-react';

// Custom sub-components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectGallery } from './components/ProjectGallery';
import { BlogSection } from './components/BlogSection';
import { ContactForm } from './components/ContactForm';
import { AdminAuth } from './components/AdminAuth';
import { AdminPanel } from './components/AdminPanel';
import { NoddyChatbot } from './components/NoddyChatbot';

// Shared utilities
import { INITIAL_PROJECTS, INITIAL_BLOGS } from './portfolioService';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(true); // Default to a visually premium dark theme!
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  // Synchronize dark-mode styles directly to core document layout
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.backgroundColor = '#0b0f19'; // Ultra dark cosmic canvas
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#faf9f6'; // Premium off-white editorial paper
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleAdminLogin = (email: string) => {
    setAdminEmail(email);
    setIsAdmin(true);
    setActiveSection('admin');
  };

  const handleAdminLogout = () => {
    setAdminEmail('');
    setIsAdmin(false);
    setActiveSection('home');
  };

  // Static bento cards detailing technology competence
  const expertiseCards = [
    {
      icon: <Code2 className="h-5 w-5 text-emerald-500" />,
      title: "LLM Architect",
      desc: "Designing and training custom auto-regressive transformer weights, writing optimized deep attention routines, and building hyper-focused tokenizers."
    },
    {
      icon: <Layers className="h-5 w-5 text-blue-500" />,
      title: "Advanced Data Analytics",
      desc: "Discovering structural metrics within dimensional vector pools, classifying data features, and generating visual data insights."
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-teal-500" />,
      title: "End to End Machine Learning pipelines",
      desc: "Authoring comprehensive workflows spanning raw corpus sanitization and ingestion, parallel local model pre-training, and distributed validation loops."
    },
    {
      icon: <Cpu className="h-5 w-5 text-purple-500" />,
      title: "RAG",
      desc: "Developing Retrieval-Augmented Generation evaluation benches to measure query correctness, embedding alignment, and suppress logical hallucination loops."
    }
  ];

  return (
    <div className="min-h-screen text-slate-800 transition-colors duration-300 dark:text-slate-200 font-sans antialiased">
      
      {/* 1. System Navigation header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isDark={isDark}
        toggleTheme={toggleTheme}
        isAdmin={isAdmin}
        onLogout={handleAdminLogout}
      />

      {/* 2. Main section dynamic loading */}
      <main id="main-content" className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* SECTION A: THE CORE LANDING PAGE */}
          {activeSection === 'home' && (
            <motion.div
              key="section-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Dynamic hero welcome */}
              <Hero onNav={setActiveSection} />

              {/* Bento Grid: Competence Areas */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6" aria-label="Expertise domains">
                <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
                  <div className="text-left lg:col-span-4 space-y-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                      Domain Matrix
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                      Engineering solutions that scale mathematically.
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      Every layout is fully structured, fully secure, and built strictly to standards. I help brands build lightning-fast tools that capture visitor interest.
                    </p>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2 text-left">
                    {expertiseCards.map((card, i) => (
                      <div 
                        key={i} 
                        className="rounded-2xl border border-slate-200/60 bg-white/45 p-6 dark:border-slate-800/65 dark:bg-slate-900/35 backdrop-blur-md hover:border-emerald-500/20 transition-all hover:translate-y-[-2px] flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border dark:bg-slate-950 dark:border-slate-850">
                            {card.icon}
                          </div>
                          <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                            {card.title}
                          </h4>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {card.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Snapshot: Featured Work Carousel snippet */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6" aria-label="Featured projects">
                <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-8 text-left">
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                      Featured Works
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                      High-Caliber Implementations
                    </h3>
                  </div>

                  <button
                    onClick={() => setActiveSection('projects')}
                    className="flex items-center space-x-1.5 font-display text-xs font-bold text-emerald-500 hover:text-emerald-600 group cursor-pointer"
                  >
                    <span>Browse Full Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {INITIAL_PROJECTS.slice(0, 2).map((proj) => (
                    <div 
                      key={proj.id}
                      onClick={() => setActiveSection('projects')}
                      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200/50 bg-white/40 dark:border-slate-800/40 dark:bg-slate-900/40 p-6 flex flex-col sm:flex-row gap-6 shadow-sm hover:shadow-lg transition-all"
                    >
                      <div className="w-full sm:w-1/3 aspect-[16/10] sm:aspect-square overflow-hidden rounded-xl bg-slate-100">
                        <img 
                          src={proj.image} 
                          alt={proj.title} 
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="w-full sm:w-2/3 flex flex-col justify-between text-left">
                        <div className="space-y-1">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-500 font-bold">{proj.category}</span>
                          <h4 className="font-display font-black text-base text-slate-900 dark:text-slate-50 group-hover:text-emerald-500 transition-colors">{proj.title}</h4>
                          <p className="font-sans text-xs line-clamp-3 text-slate-505 dark:text-slate-400">{proj.description}</p>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-1">
                          {proj.tags.slice(0, 3).map(t => (
                            <span key={t} className="font-mono text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Insights Preview Snippet */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-12" aria-label="Recent blog items">
                <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-8 text-left">
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                      Writings
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                      Recent Insights from the Lab
                    </h3>
                  </div>

                  <button
                    onClick={() => setActiveSection('blog')}
                    className="flex items-center space-x-1.5 font-display text-xs font-bold text-emerald-500 hover:text-emerald-600 group cursor-pointer"
                  >
                    <span>Read All Thoughts</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {INITIAL_BLOGS.slice(0, 3).map((blog) => (
                    <div 
                      key={blog.id}
                      onClick={() => setActiveSection('blog')}
                      className="group cursor-pointer p-6 rounded-2xl border border-slate-200/50 bg-white/40 dark:border-slate-800/40 dark:bg-slate-900/40 hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between"
                    >
                      <div>
                        <p className="font-mono text-[9px] text-emerald-500 uppercase tracking-widest font-bold">{blog.category}</p>
                        <h4 className="mt-2 font-display font-black text-sm text-slate-900 dark:text-slate-50 leading-snug group-hover:text-emerald-500 transition-colors">
                          {blog.title}
                        </h4>
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {blog.summary}
                        </p>
                      </div>
                      <div className="mt-6 font-mono text-[9px] text-slate-400 flex items-center justify-between">
                        <span>Read Time: 5 mins</span>
                        <span className="font-sans group-hover:underline">Read Article →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

            </motion.div>
          )}

          {/* SECTION B: GALLERY EXPLORER */}
          {activeSection === 'projects' && (
            <motion.div
              key="section-projects"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectGallery />
            </motion.div>
          )}

          {/* SECTION C: SYSTEM BLOG READER */}
          {activeSection === 'blog' && (
            <motion.div
              key="section-blog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <BlogSection />
            </motion.div>
          )}

          {/* SECTION D: CONTACT FORMS INGRESS */}
          {activeSection === 'contact' && (
            <motion.div
              key="section-contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ContactForm />
            </motion.div>
          )}

          {/* SECTION E: AUTH GATEWAY */}
          {activeSection === 'admin-auth' && (
            <motion.div
              key="section-admin-auth"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AdminAuth onLoginSuccess={handleAdminLogin} />
            </motion.div>
          )}

          {/* SECTION F: ADMIN CMS BOARD */}
          {activeSection === 'admin' && (
            <motion.div
              key="section-admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AdminPanel adminEmail={adminEmail} onLogout={handleAdminLogout} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 3. System Footer */}
      <footer className="border-t border-slate-200/50 bg-white dark:border-slate-800/40 dark:bg-slate-950/70 py-12 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between text-left">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-1 font-display font-black text-slate-800 dark:text-slate-50 text-base">
                <Terminal className="h-4.5 w-4.5 text-emerald-500" />
                <span>i.k.i.r.y.o</span>
              </div>
              <p className="font-sans text-[11px] text-slate-400">
                Crafted for lightweight LLMs, fluid ML workflows, and AI-driven data insights.
              </p>
            </div>

            <div className="flex flex-col text-left sm:text-right gap-1 font-mono text-[10.5px] text-slate-400">
              <p>© 2026 Ikiryo Portfolio. All rights reserved.</p>
              <p>Operator: <span className="text-emerald-500 select-all">glitchgod</span></p>
            </div>
          </div>
        </div>
      </footer>

      <NoddyChatbot />
    </div>
  );
}
