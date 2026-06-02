/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Code, Shield, BarChart3, Database, Sparkle } from 'lucide-react';

interface HeroProps {
  onNav: (section: string) => void;
}

const ROLES = [
  { text: "AI & ML Engineer", icon: <Code className="h-4 w-4 text-emerald-500" /> },
  { text: "Product Architect", icon: <Shield className="h-4 w-4 text-emerald-500" /> },
  { text: "AI Educator", icon: <BarChart3 className="h-4 w-4 text-emerald-500" /> },
  { text: "LLM Developer", icon: <Database className="h-4 w-4 text-emerald-500" /> }
];

export function Hero({ onNav }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: "3+", label: "Years Experience" },
    { value: "20k+", label: "Lines of Clean Code" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "24/7", label: "Zero-Trust Rigor" }
  ];

  return (
    <section className="relative overflow-hidden py-8 md:py-12" id="home-section">
      {/* Background Accent Rings */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20 dark:opacity-30">
        <div className="h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[90px]" />
        <div className="absolute top-1/4 left-1/3 h-[250px] w-[250px] rounded-full bg-blue-500/10 blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Text block */}
          <div className="text-left lg:col-span-7">
            
            {/* Dynamic Intro Tag */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 font-mono text-xs font-semibold text-emerald-500"
            >
              <Sparkle className="h-3.5 w-3.5 animate-spin-slow" style={{ animationDuration: '6s' }} />
              <span>Available for Selective Engagements</span>
            </motion.div>

            {/* Title / Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6.5xl dark:text-slate-50"
            >
              Building systems that are <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-500">beautifully crafted</span> and structurally secure.
            </motion.h1>

            {/* Typing Term Rotator */}
            <div className="mt-4 flex h-8 items-center space-x-2 font-mono text-sm font-medium text-slate-600 dark:text-slate-300 md:text-base">
              <span>I specialize in</span>
              <div className="inline-flex items-center space-x-1.5 h-full relative overflow-hidden bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded-md border border-slate-200/50 dark:border-slate-800/50">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="flex items-center space-x-2"
                  >
                    {ROLES[roleIndex].icon}
                    <span>{ROLES[roleIndex].text}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Paragraph Description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 max-w-xl font-sans text-base leading-relaxed text-slate-500 dark:text-slate-400 md:text-lg"
            >
              Over three years engineering responsive applications, configuring hardened databases, and writing optimized ML pipelines. I merge precision aesthetics with state integrity to build digital landmarks.
            </motion.p>

            {/* Call to actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-row flex-wrap gap-4"
            >
              <button
                onClick={() => onNav('projects')}
                className="group flex items-center space-x-2 rounded-xl bg-emerald-500 px-6 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 active:translate-y-0 active:scale-98"
              >
                <span>View My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              
              <button
                onClick={() => onNav('contact')}
                className="flex items-center space-x-2 rounded-xl border border-slate-200 bg-white/50 dark:bg-slate-900/50 cursor-pointer dark:border-slate-800 px-6 py-3 font-display text-sm font-semibold text-slate-800 dark:text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 active:translate-y-0"
              >
                <span>Get in Touch</span>
              </button>
            </motion.div>

          </div>

          {/* Visual stat grid / Design showcase */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto max-w-sm rounded-2.5xl border border-slate-200/60 bg-white/70 dark:bg-slate-900/70 p-6 shadow-xl backdrop-blur-md dark:border-slate-800/60"
            >
              {/* Inner Decorative Code Card */}
              <div className="rounded-xl bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-emerald-400 border border-slate-800/80 shadow-2xl">
                <div className="flex border-b border-slate-800 pb-2 mb-2 items-center justify-between">
                  <div className="flex space-x-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  </div>
                  <span className="text-slate-500 text-[10px]">main.tsx</span>
                </div>
                <p className="text-purple-400">import <span className="text-slate-50"/>developer<span className="text-purple-400"/> from <span className="text-yellow-200">"./arijit.prof"</span>;</p>
                <div className="text-slate-400 mt-1">const developerInfo = {"{"}</div>
                <p className="ml-4 text-slate-100">name: <span className="text-emerald-300">"Arijit Chongder"</span>,</p>
                <p className="ml-4 text-slate-100">email: <span className="text-blue-300">"arijitchongder3@gmail.com"</span>,</p>
                <p className="ml-4 text-slate-100">capabilities: [<span className="text-amber-200">"LLMs"</span>, <span className="text-amber-200">"Machine Learning"</span>],</p>
                <p className="ml-4 text-teal-400">deployState: <span className="text-yellow-400">"STRICT_SECURE"</span></p>
                <p className="text-slate-400">{"};"}</p>
              </div>

              {/* Grid of stats */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div 
                    key={i} 
                    className="rounded-xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50 p-3.5 hover:border-emerald-500/20 transition-colors"
                  >
                    <div className="font-display text-2xl font-black text-slate-900 dark:text-slate-50">
                      {stat.value}
                    </div>
                    <div className="font-sans text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
