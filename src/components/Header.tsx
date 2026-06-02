/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, Lock, Terminal, Database, ArrowRight } from 'lucide-react';
import { isFirebaseConfigured } from '../firebase';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  isDark: boolean;
  toggleTheme: () => void;
  isAdmin: boolean;
  onLogout: () => void;
}

export function Header({
  activeSection,
  setActiveSection,
  isDark,
  toggleTheme,
  isAdmin,
  onLogout
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 border-slate-200/50 bg-white/70 dark:border-slate-800/40 dark:bg-slate-950/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand identity */}
        <div 
          className="flex cursor-pointer items-center space-x-2 text-slate-900 dark:text-slate-50 transition-transform duration-300 active:scale-95"
          onClick={() => handleNavClick('home')}
        >
          <div className="flex h-10 w-10 items-center justify-between rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 p-2.5 shadow-inner border border-emerald-500/20">
            <Terminal className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight">
              i.k.i.r.y.o
            </span>
            <span className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-slate-400">
              v1.1.0
            </span>
          </div>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 font-display text-sm font-medium tracking-wide transition-all duration-200 hover:text-emerald-500 ${
                  isActive 
                    ? 'text-emerald-500' 
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    className="absolute inset-0 z-0 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
          
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-3" />
          
          <button
            onClick={() => handleNavClick(isAdmin ? 'admin' : 'admin-auth')}
            className={`relative flex items-center space-x-1 px-4 py-2 rounded-full font-display text-sm font-medium transition-all duration-200 border ${
              activeSection === 'admin' || activeSection === 'admin-auth'
                ? 'bg-emerald-500 text-white border-emerald-600 dark:border-emerald-400'
                : 'text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{isAdmin ? 'Admin Panel' : 'Admin'}</span>
          </button>
        </nav>

        {/* Control utility bar on desktop */}
        <div className="flex items-center space-x-3">
          
          {/* Cloud Database Connection Indicator */}
          <div 
            title={isFirebaseConfigured ? "Connected to Cloud Firestore" : "Running in safe Local Demo mode"}
            className={`hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full border text-[11px] font-mono select-none ${
              isFirebaseConfigured 
                ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' 
                : 'bg-amber-500/5 text-amber-500 border-amber-500/20'
            }`}
          >
            <Database className="h-3 w-3 animate-pulse" />
            <span>{isFirebaseConfigured ? "FIRESTORE" : "L M"}</span>
          </div>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            id="theme-toggler"
            aria-label="Toggle visual theme"
            className="flex h-10 w-10 items-center justify-center rounded-lg border text-slate-600 transition-all active:scale-95 hover:text-emerald-500 dark:text-slate-300 border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-emerald-500/20"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.div
                  key="dark-sun"
                  initial={{ rotate: -40, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 40, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="light-moon"
                  initial={{ rotate: 40, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -40, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile navigation button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border md:hidden border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 active:scale-95"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="border-t md:hidden border-slate-200/50 bg-white/95 dark:border-slate-800/40 dark:bg-slate-950/95 shadow-lg overflow-hidden"
          >
            <div className="space-y-1.5 px-4 py-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex w-full items-center px-4 py-3 font-display text-sm font-semibold rounded-lg transition-all ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-500 font-bold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="my-2 h-px bg-slate-200 dark:bg-slate-800" />
              
              <button
                onClick={() => handleNavClick(isAdmin ? 'admin' : 'admin-auth')}
                className={`flex w-full items-center justify-between px-4 py-3 font-display text-xs font-semibold rounded-lg border transition-all ${
                  activeSection === 'admin' || activeSection === 'admin-auth'
                    ? 'bg-emerald-500 text-white border-emerald-600'
                    : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Lock className="h-4 w-4" />
                  <span>{isAdmin ? 'Admin Dashboard' : 'Admin Login'}</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
