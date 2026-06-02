/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// @ts-nocheck

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Inbox, FileText, Briefcase, Trash2, Plus, LogOut, CheckCircle2, 
  Eye, Edit3, X, HelpCircle, Save, ArrowLeft, RefreshCw, Database 
} from 'lucide-react';
import { 
  getSubmissions, deleteSubmission, 
  getBlogs, addBlog, updateBlog, deleteBlog,
  getProjects, addProject, deleteProject 
} from '../portfolioService';
import { Submission, BlogPost, Project } from '../types';
import { isFirebaseConfigured } from '../firebase';
import { MarkdownRenderer } from './MarkdownRenderer';

interface AdminPanelProps {
  adminEmail: string;
  onLogout: () => void;
}

type TabType = 'submissions' | 'blogs' | 'projects';

export function AdminPanel({ adminEmail, onLogout }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('submissions');
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState('');

  // Editing structures
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  
  // New Blog form state
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    content: '',
    summary: '',
    category: 'Architecture',
    tagsString: '',
    published: true
  });

  // Project Drawer State
  const [projectDrawerOpen, setProjectDrawerOpen] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    longDescription: '',
    tagsString: '',
    category: 'Productivity',
    image: '',
    liveUrl: '',
    githubUrl: '',
    featured: true
  });

  // Data fetching initializer
  const loadData = async () => {
    setActionLoading(true);
    try {
      const [subsList, blogsList, projList] = await Promise.all([
        getSubmissions(),
        getBlogs(),
        getProjects()
      ]);
      setSubmissions(subsList);
      setBlogs(blogsList);
      setProjects(projList);
    } catch (error) {
      console.error("Failed to load dashboard records:", error);
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3500);
  };

  // Contacts
  const handleDeleteSubmission = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this submission?")) return;
    setActionLoading(true);
    try {
      await deleteSubmission(id);
      setSubmissions(submissions.filter(s => s.id !== id));
      triggerNotification("Submission record removed successfully.");
    } catch {
      alert("Failed to remove submission.");
    } finally {
      setActionLoading(false);
    }
  };

  // Projects
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) {
      alert("Please enter a title and summary description.");
      return;
    }
    setActionLoading(true);
    try {
      const tags = projectForm.tagsString.split(',').map(t => t.trim()).filter(Boolean);
      await addProject({
        title: projectForm.title,
        description: projectForm.description,
        longDescription: projectForm.longDescription,
        tags,
        category: projectForm.category,
        image: projectForm.image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        liveUrl: projectForm.liveUrl,
        githubUrl: projectForm.githubUrl,
        featured: projectForm.featured
      });
      
      setProjectForm({
        title: '',
        description: '',
        longDescription: '',
        tagsString: '',
        category: 'Productivity',
        image: '',
        liveUrl: '',
        githubUrl: '',
        featured: true
      });
      setProjectDrawerOpen(false);
      await loadData();
      triggerNotification("New project registry successfully created.");
    } catch {
      alert("Failed to add project.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm("Delete this project from your gallery page?")) return;
    setActionLoading(true);
    try {
      await deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
      triggerNotification("Project registry deleted.");
    } catch {
      alert("Failed to remove project.");
    } finally {
      setActionLoading(false);
    }
  };

  // Blogs write triggers
  const handleOpenBlogCreate = () => {
    setEditingBlog(null);
    setBlogForm({
      title: '',
      slug: '',
      content: '',
      summary: '',
      category: 'Architecture',
      tagsString: '',
      published: true
    });
    setBlogModalOpen(true);
  };

  const handleOpenBlogEdit = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      content: blog.content,
      summary: blog.summary,
      category: blog.category,
      tagsString: blog.tags.join(', '),
      published: blog.published
    });
    setBlogModalOpen(true);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content || !blogForm.summary) {
      alert("Please fill in Title, Description Summary, and Content.");
      return;
    }

    setActionLoading(true);
    try {
      const tags = blogForm.tagsString.split(',').map(t => t.trim()).filter(Boolean);
      const slugVal = blogForm.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 
                      blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      const payload = {
        title: blogForm.title,
        slug: slugVal,
        content: blogForm.content,
        summary: blogForm.summary,
        category: blogForm.category,
        tags,
        published: blogForm.published,
        authorId: "admin",
        authorName: "Administrator"
      };

      if (editingBlog) {
        // Edit Mode
        await updateBlog(editingBlog.id, payload);
        triggerNotification("Blog article updated.");
      } else {
        // Create Mode
        await addBlog(payload);
        triggerNotification("Blog article compiled.");
      }

      setBlogModalOpen(false);
      await loadData();
    } catch (error) {
      console.error(error);
      alert("Failed to write blog document. Ensure rules matches formatting parameters.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm("Are you sure you want to prune this blog article?")) return;
    setActionLoading(true);
    try {
      await deleteBlog(id);
      setBlogs(blogs.filter(b => b.id !== id));
      triggerNotification("Blog insight deleted successfully.");
    } catch {
      alert("Failed to prune blog.");
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (isoStr: any) => {
    if (!isoStr) return "Pending";
    try {
      return new Date(isoStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return String(isoStr);
    }
  };

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      
      {/* Action Notification Alert Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 z-50 flex items-center space-x-2 rounded-xl bg-slate-900 border border-slate-800 p-4 text-xs font-mono text-emerald-400 shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 animate-pulse" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard Brand Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200/50 pb-6 dark:border-slate-800/40 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="font-mono text-[9px] uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 px-2.5 py-0.5 rounded">
              SYSTEM CONSOLE
            </span>
            <div className="flex items-center space-x-1 font-mono text-[9px] text-slate-400">
              <Database className="h-3 w-3" />
              <span>{isFirebaseConfigured ? "FIRESTORE SYNC" : "OFFLINE CACHE"}</span>
            </div>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
            Control Station
          </h2>
          <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
            Authenticated as <span className="font-mono font-bold text-slate-850 dark:text-slate-250">{adminEmail}</span>
          </p>
        </div>

        <div className="flex flex-row gap-3">
          <button 
            onClick={loadData}
            title="Refresh database records"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 text-slate-500 hover:text-slate-850 dark:hover:text-white"
          >
            <RefreshCw className={`h-4 w-4 ${actionLoading ? 'animate-spin' : ''}`} />
          </button>
          
          <button
            onClick={onLogout}
            className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white hover:bg-red-50 hover:text-red-650 px-4 py-2 font-display text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-red-950/20"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Console Layout Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        
        {/* Navigation Tabs column left */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'submissions', label: 'Contact Submissions', count: submissions.length, icon: <Inbox className="h-4 w-4" /> },
            { id: 'blogs', label: 'Manage Insights', count: blogs.length, icon: <FileText className="h-4 w-4" /> },
            { id: 'projects', label: 'Portfolio Gallery', count: projects.length, icon: <Briefcase className="h-4 w-4" /> },
          ].map((item) => {
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as TabType)}
                className={`flex w-full cursor-pointer items-center justify-between p-3 rounded-xl font-display text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-white shadow shadow-emerald-500/10'
                    : 'text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                <span className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab content output right */}
        <div className="lg:col-span-9 rounded-2xl border border-slate-200 bg-white/70 dark:bg-slate-900/10 p-6 shadow-md backdrop-blur-md dark:border-slate-850 min-h-[400px]">
          
          <AnimatePresence mode="wait">
            
            {/* SUBMISSIONS TAB CONTENT */}
            {activeTab === 'submissions' && (
              <motion.div
                key="sub-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Visitor Feedbacks &amp; Proposals Inbox
                  </h3>
                  <p className="font-sans text-[11px] text-slate-500">
                    Form feeds recorded in secure collections, protected by ABAC read restrictions.
                  </p>
                </div>

                {submissions.length === 0 ? (
                  <div className="py-16 text-center">
                    <Inbox className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-700" />
                    <p className="mt-2 font-mono text-xs text-slate-400">0 records synced inside inbox.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-850">
                    {submissions.map((sub) => (
                      <div key={sub.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] font-mono">
                          <div className="flex flex-col text-left">
                            <span className="font-sans text-xs font-bold text-slate-900 dark:text-slate-100">{sub.name}</span>
                            <span className="text-slate-400 dark:text-slate-500">{sub.email}</span>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <span className="text-slate-400 select-none">{formatDate(sub.createdAt)}</span>
                            <button
                              onClick={() => handleDeleteSubmission(sub.id)}
                              aria-label="Delete Submission"
                              className="p-1 px-2 border rounded border-slate-200 dark:border-slate-800 hover:border-red-500/20 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-400 hover:text-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="text-left rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850/80 p-3.5">
                          <p className="font-display font-bold text-xs text-slate-800 dark:text-slate-250">
                            Subject: {sub.subject}
                          </p>
                          <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-650 dark:text-slate-400 whitespace-pre-wrap">
                            {sub.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* BLOGS TAB CONTENT */}
            {activeTab === 'blogs' && (
              <motion.div
                key="blogs-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4">
                  <div className="text-left">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Insight Publications
                    </h3>
                    <p className="font-sans text-[11px] text-slate-500">
                      Draft Markdown articles and commit them straight to the portfolio gallery.
                    </p>
                  </div>

                  <button
                    onClick={handleOpenBlogCreate}
                    className="flex items-center space-x-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-display text-xs font-bold text-white px-4.5 py-2.5 shadow shadow-emerald-500/10 cursor-pointer active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Write Article</span>
                  </button>
                </div>

                {blogs.length === 0 ? (
                  <div className="py-16 text-center">
                    <FileText className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-700" />
                    <p className="mt-2 font-mono text-xs text-slate-400">0 insights listed.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {blogs.map((b) => (
                      <div 
                        key={b.id} 
                        className="flex items-center justify-between p-4 rounded-xl border border-slate-150/40 bg-white/50 dark:bg-slate-900/30 text-left"
                      >
                        <div className="space-y-1 max-w-[70%]">
                          <span className={`inline-block font-mono text-[8px] px-2 py-0.5 rounded border uppercase tracking-wider font-bold ${
                            b.published 
                              ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/15' 
                              : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                          }`}>
                            {b.published ? 'Published' : 'Draft'}
                          </span>
                          <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-slate-50 leading-snug">
                            {b.title}
                          </h4>
                          <p className="font-sans text-[10px] text-slate-405 dark:text-slate-400 line-clamp-1">
                            {b.summary}
                          </p>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleOpenBlogEdit(b)}
                            title="Edit Article"
                            className="p-1.5 border rounded-lg border-slate-200/50 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-850 text-slate-400 hover:text-slate-800 dark:hover:text-white"
                          >
                            <Edit3 className="h-4.5 w-4.5" />
                          </button>
                          
                          <button
                            onClick={() => handleDeleteBlog(b.id)}
                            title="Prune Article"
                            className="p-1.5 border rounded-lg border-slate-200/50 hover:bg-red-50 dark:border-slate-800 dark:hover:bg-red-950/20 text-slate-400 hover:text-red-500"
                          >
                            <Trash2 className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* PROJECTS TAB CONTENT */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4">
                  <div className="text-left">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Portfolio Showcase Registries
                    </h3>
                    <p className="font-sans text-[11px] text-slate-500">
                      Add, feature, or manage layout cards shown inside client gallery sections.
                    </p>
                  </div>

                  <button
                    onClick={() => setProjectDrawerOpen(true)}
                    className="flex items-center space-x-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-display text-xs font-bold text-white px-4.5 py-2.5 shadow shadow-emerald-500/10 cursor-pointer active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Post Project</span>
                  </button>
                </div>

                {projects.length === 0 ? (
                  <div className="py-16 text-center">
                    <Briefcase className="mx-auto h-8 w-8 text-slate-300" />
                    <p className="mt-2 font-mono text-xs text-slate-400">No project items found.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {projects.map((p) => (
                      <div 
                        key={p.id} 
                        className="flex flex-col justify-between p-4 rounded-xl border border-slate-200 bg-white dark:border-slate-850 dark:bg-slate-900/30 text-left"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[8px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded uppercase tracking-wider text-slate-400 font-semibold">
                              {p.category}
                            </span>
                            {p.featured && (
                              <span className="font-mono text-[8px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase">
                                Featured
                              </span>
                            )}
                          </div>
                          <h4 className="mt-2 font-display font-extrabold text-sm text-slate-900 dark:text-slate-50">
                            {p.title}
                          </h4>
                          <p className="mt-1 font-sans text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                            {p.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-850/80 flex items-center justify-between">
                          <span className="font-mono text-[9px] text-slate-400">ID: {p.id}</span>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            className="font-mono text-[10px] text-red-500 flex items-center space-x-1.5 hover:underline"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>

      {/* BLOG INTERACTIVE EDITING MODAL (Side-by-Side Markdown Preview!) */}
      <AnimatePresence>
        {blogModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBlogModalOpen(false)}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl h-[85vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-850 p-4 shrink-0 bg-slate-50 dark:bg-slate-900">
                <div className="space-y-0.5">
                  <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50">
                    {editingBlog ? 'Commit Article Modifications' : 'Write New Insight Article'}
                  </h3>
                  <p className="font-sans text-[10px] text-slate-400">MD headers, code structures, list items validated automatically.</p>
                </div>
                
                <button
                  onClick={() => setBlogModalOpen(false)}
                  className="p-1 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-850 rounded"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body split screen view */}
              <form onSubmit={handleSaveBlog} className="flex-grow flex flex-col md:flex-row overflow-hidden min-h-0">
                
                {/* Scrollable Fields inputs left */}
                <div className="w-full md:w-1/2 p-6 overflow-y-auto custom-scrollbar border-b md:border-b-0 md:border-r border-slate-250/30 space-y-4">
                  
                  {/* Article Title */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Article Slogan Title</label>
                    <input
                      type="text"
                      required
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      placeholder="e.g. Robust State Isolation in React"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
                    />
                  </div>

                  {/* Slug / Category URL */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Category Type</label>
                      <select
                        value={blogForm.category}
                        onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                        className="w-full rounded-xl border border-slate-250 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                      >
                        <option value="Architecture">Architecture</option>
                        <option value="Cybersecurity">Cybersecurity</option>
                        <option value="Design Systems">Design Systems</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Custom URL Slug</label>
                      <input
                        type="text"
                        value={blogForm.slug}
                        onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                        placeholder="clean-architecture-react"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  {/* Overview summary */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Overview Snippet Summary</label>
                    <textarea
                      required
                      rows={2}
                      maxLength={500}
                      value={blogForm.summary}
                      onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                      placeholder="Enter a brief, eye-catching description describing the article context..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50 custom-scrollbar resize-none"
                    />
                  </div>

                  {/* Markdown Content writing space */}
                  <div className="space-y-1 flex-grow flex flex-col">
                    <div className="flex items-center justify-between">
                      <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Body Markdown Content</label>
                      <span className="font-mono text-[9px] text-slate-400">{blogForm.content.length} characters</span>
                    </div>
                    <textarea
                      required
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      placeholder="# The Main Header&#10;&#10;Use standard Markdown syntax like headings, Lists, and `code blocks` for layouts."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-900/50 flex-grow min-h-[180px] md:min-h-[220px] custom-scrollbar resize-none leading-relaxed"
                    />
                  </div>

                  {/* Tags and Published controls */}
                  <div className="grid grid-cols-2 gap-4 items-center">
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Hashtags (Comma list)</label>
                      <input
                        type="text"
                        value={blogForm.tagsString}
                        onChange={(e) => setBlogForm({ ...blogForm, tagsString: e.target.value })}
                        placeholder="React, Architecture, UI"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                      />
                    </div>

                    <div className="flex h-full items-center pl-3.5 mt-4">
                      <label className="flex items-center space-x-2 text-xs font-sans text-slate-600 dark:text-slate-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={blogForm.published}
                          onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
                          className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
                        />
                        <span className="font-bold select-none">Publish immediately</span>
                      </label>
                    </div>
                  </div>

                </div>

                {/* Live visual Markdown previewer right */}
                <div className="w-full md:w-1/2 p-6 overflow-y-auto custom-scrollbar bg-slate-50/40 dark:bg-slate-950/20 text-left">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 border px-2 py-0.5 rounded bg-white dark:bg-slate-900 dark:border-slate-800 select-none">Live Render Showcase</span>
                  
                  <div className="mt-6 border-b border-slate-200/50 dark:border-slate-800/40 pb-4 mb-4">
                    <p className="font-mono text-[10px] text-emerald-500 font-semibold">{blogForm.category}</p>
                    <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">{blogForm.title || "Untitled Article"}</h2>
                    <p className="mt-2.5 italic text-slate-500 text-xs">{blogForm.summary || "No overview specified yet."}</p>
                  </div>

                  <div>
                    {blogForm.content ? (
                      <MarkdownRenderer content={blogForm.content} />
                    ) : (
                      <p className="font-mono text-xs text-slate-450 mt-12 text-center">Write markdown body context to triggers dynamic rendering.</p>
                    )}
                  </div>
                </div>

              </form>

              {/* Commit Submit Footer */}
              <div className="p-4 border-t border-slate-250/30 bg-slate-50 dark:bg-slate-900 flex shrink-0 justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setBlogModalOpen(false)}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white px-5 py-2 text-xs font-semibold cursor-pointer dark:bg-slate-900 dark:text-slate-350 hover:text-slate-800 dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={handleSaveBlog}
                  className="rounded-xl bg-emerald-500 px-6 py-2 text-xs font-bold text-white shadow shadow-emerald-500/10 hover:bg-emerald-600 disabled:bg-slate-300"
                >
                  {actionLoading ? "Writing to Schema..." : "Save Article Document"}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PORTFOLIO PROJECT CREATION PANEL DRAWER */}
      <AnimatePresence>
        {projectDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProjectDrawerOpen(false)}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-md h-full bg-white dark:bg-slate-950 shadow-2xl overflow-y-auto custom-scrollbar p-6 flex flex-col justify-between"
            >
              <div className="text-left">
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <h3 className="font-display font-black text-lg text-slate-900 dark:text-slate-50">
                    Add Portfolio Project
                  </h3>
                  <button 
                    onClick={() => setProjectDrawerOpen(false)}
                    className="p-1 cursor-pointer hover:bg-slate-100 rounded"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleAddProject} className="space-y-4">
                  {/* Title */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Project Name</label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      placeholder="e.g. Helix Security Gate"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
                    />
                  </div>

                  {/* Summary */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Brief Description Summary</label>
                    <input
                      type="text"
                      required
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      placeholder="A short inline description for card views..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Work Category</label>
                    <select
                      value={projectForm.category}
                      onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                    >
                      <option value="Productivity">Productivity</option>
                      <option value="Data Visualization">Data Visualization</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                    </select>
                  </div>

                  {/* Long descriptive text */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Extended Project Details</label>
                    <textarea
                      rows={3}
                      value={projectForm.longDescription}
                      onChange={(e) => setProjectForm({ ...projectForm, longDescription: e.target.value })}
                      placeholder="Explain full architecture blueprints, backend implementations and results..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50 custom-scrollbar resize-none"
                    />
                  </div>

                  {/* Image Unsplash */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Cover Image Link (Unsplash source)</label>
                    <input
                      type="url"
                      value={projectForm.image}
                      onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                    />
                  </div>

                  {/* Stacks and Links */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Live URL Demo</label>
                      <input
                        type="url"
                        value={projectForm.liveUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                        placeholder="https://helix.demo"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Repository Link</label>
                      <input
                        type="url"
                        value={projectForm.githubUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                        placeholder="https://github.com/..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">Keywords Stack (Comma List)</label>
                    <input
                      type="text"
                      value={projectForm.tagsString}
                      onChange={(e) => setProjectForm({ ...projectForm, tagsString: e.target.value })}
                      placeholder="React, d3.js, WebSockets"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3.5 font-sans text-xs dark:border-slate-800 dark:bg-slate-900/50"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center space-x-2 text-xs font-sans text-slate-600 dark:text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={projectForm.featured}
                        onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                        className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
                      />
                      <span className="font-bold select-none">Set as Featured Badge work</span>
                    </label>
                  </div>

                </form>
              </div>

              {/* Drawer actions */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-850 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setProjectDrawerOpen(false)}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white px-5 py-2.5 text-xs font-semibold cursor-pointer dark:bg-slate-900 dark:text-slate-350 hover:text-slate-850 dark:hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={handleAddProject}
                  className="rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow shadow-emerald-500/10 hover:bg-emerald-600 active:scale-95 transition-transform"
                >
                  {actionLoading ? "Saving..." : "Commit Project"}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
