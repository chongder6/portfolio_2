/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// @ts-nocheck

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, ArrowLeft, Clock, Tag } from 'lucide-react';
import { getBlogs } from '../portfolioService';
import { BlogPost } from '../types';
import { MarkdownRenderer } from './MarkdownRenderer';

export function BlogSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingBlog, setReadingBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    getBlogs().then((data) => {
      // Only show published articles to users
      const published = data.filter(b => b.published === true);
      setBlogs(published);
    });
  }, [readingBlog]);

  const categories = ['All', 'Architecture', 'AI', 'Product' , 'Case Studies'];

  // Filter conditions
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const formatDate = (isoStr: any) => {
    if (!isoStr) return "";
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return String(isoStr);
    }
  };

  const calculateReadTime = (text: string) => {
    const words = text.split(/\s+/).length;
    const wpm = 200; // average typing reading speed
    const mins = Math.ceil(words / wpm);
    return `${mins} min read`;
  };

  return (
    <section className="py-16" id="blog-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {!readingBlog ? (
            
            /* VIEW A: LISTING PANELS */
            <motion.div
              key="list-panel"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
            >
              {/* Section Header */}
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
                  Insights &amp; Publications
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-500 dark:text-slate-400">
                  Sharing system architectural notes, defensive guidelines, and lessons gathered writing clean software.
                </p>
              </div>

              {/* Filters / Toolbar */}
              <div className="mt-10 flex flex-col items-center justify-between gap-4 border-b border-slate-200/50 pb-6 dark:border-slate-800/40 sm:flex-row">
                
                {/* Categories */}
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

                {/* Search */}
                <div className="relative w-full max-w-xs order-1 sm:order-2">
                  <span className="absolute inset-y-0 left-3 flex items-center pr-1.5">
                    <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search posts or topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white/70 py-2.5 pl-10 pr-4 font-sans text-xs transition-colors focus:border-emerald-500 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              {/* Blog articles Grid */}
              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.map((blog, idx) => (
                  <motion.article
                    key={blog.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    onClick={() => setReadingBlog(blog)}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/50 bg-white dark:bg-slate-900/40 p-6 shadow-sm hover:shadow-lg dark:border-slate-800/40 backdrop-blur-md cursor-pointer transition-shadow"
                  >
                    <div>
                      {/* Meta top bar */}
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 dark:text-slate-500">
                        <span className="text-emerald-500 font-semibold">{blog.category}</span>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{calculateReadTime(blog.content)}</span>
                        </div>
                      </div>

                      {/* Post Heading */}
                      <h3 className="mt-3.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug group-hover:text-emerald-500 transition-colors">
                        {blog.title}
                      </h3>

                      {/* Excerpt Summary */}
                      <p className="mt-2.5 font-sans text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {blog.summary}
                      </p>
                    </div>

                    {/* Meta Footer */}
                    <div className="mt-6 border-t border-slate-150/40 pt-4 flex items-center justify-between text-[11px] text-slate-500">
                      <div className="flex items-center space-x-1.5">
                        <User className="h-3 w-3" />
                        <span className="font-semibold">{blog.authorName}</span>
                      </div>
                      <div className="flex items-center space-x-1 font-mono">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(blog.publishedAt)}</span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              {filteredBlogs.length === 0 && (
                <div className="mt-16 text-center border rounded-2l border-dashed border-slate-200 p-12 dark:border-slate-850">
                  <p className="font-mono text-xs text-slate-500">
                    No articles found matching search criteria.
                  </p>
                </div>
              )}

            </motion.div>
          ) : (
            
            /* VIEW B: ACTIVE READING CANVAS */
            <motion.div
              key="read-panel"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto"
            >
              {/* Back Button and breadcrumb */}
              <button
                onClick={() => setReadingBlog(null)}
                className="group flex items-center space-x-2 rounded-lg border border-slate-200 bg-white/70 px-4 py-2 font-display text-xs font-bold text-slate-700 hover:border-emerald-500 hover:text-emerald-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:text-white mb-8 cursor-pointer transition-all"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>Back to Insights</span>
              </button>

              {/* Title Header Blocks */}
              <article className="border-b border-slate-200/50 dark:border-slate-800/40 pb-6 mb-8 text-left">
                <div className="flex flex-wrap gap-2 items-center text-[11px] font-mono mb-4 text-emerald-500">
                  <span className="bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                    {readingBlog.category}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <div className="flex items-center space-x-1.5 text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{calculateReadTime(readingBlog.content)}</span>
                  </div>
                </div>

                <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                  {readingBlog.title}
                </h1>

                {/* Profile authors line */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-slate-500 text-xs font-sans">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 font-display font-bold text-xs">
                      {readingBlog.authorName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">{readingBlog.authorName}</p>
                      <p className="text-[10px] text-slate-400">Senior Content Lead</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-[11px] font-mono text-slate-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{formatDate(readingBlog.publishedAt)}</span>
                    </div>
                  </div>
                </div>
              </article>

              {/* Dynamic Markdown Content */}
              <div className="text-left">
                <MarkdownRenderer content={readingBlog.content} />
              </div>

              {/* Article Footer tag summary */}
              <div className="mt-12 border-t border-slate-200 dark:border-slate-850 pt-6 text-left">
                <div className="flex items-center space-x-2">
                  <Tag className="h-4 w-4 text-slate-400" />
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-widest font-bold">Tags:</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {readingBlog.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="font-mono text-[10px] bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-650 dark:text-slate-350 px-3 py-1 rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
