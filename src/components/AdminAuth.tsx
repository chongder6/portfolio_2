/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase';
import { Shield, Mail, Key, ArrowRight, AlertCircle, Database, Lock, LogIn } from 'lucide-react';

interface AdminAuthProps {
  onLoginSuccess: (email: string) => void;
}

export function AdminAuth({ onLoginSuccess }: AdminAuthProps) {
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // True Google Provider Signin (if Firebase is up and running!)
  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const email = result.user?.email || "";
      
      // Enforce strict email restriction to bootstrapped administrator
      if (email === '21mcs007@lnmiit.ac.in') {
        onLoginSuccess(email);
      } else {
        await signOut(auth);
        setErrorMsg('Access Denied: Only bootstrapped administrator email is authorized.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed authentication with Google credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Local Demo Authentication Pipeline (allowing tests of backend features in offline development!)
  const handleLocalSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (emailInput.trim() !== '21mcs007@lnmiit.ac.in') {
      setErrorMsg("Unauthorized Email: Enter the requested administrative email address to proceed.");
      return;
    }

    if (passwordInput !== 'admin123') {
      setErrorMsg("Invalid credentials. Hint: Enter local development passcode");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(emailInput.trim());
    }, 800);
  };

  return (
    <section className="py-16 md:py-24 flex items-center justify-center" id="admin-auth-section">
      <div className="w-full max-w-md mx-auto px-4">
        
        {/* Sign in core wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xl dark:border-slate-800 dark:bg-slate-950/70 backdrop-blur-md text-left"
        >
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-inner">
              <Shield className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              Administrative Gateway
            </h2>
            <p className="font-sans text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Only authorized operators can access system submissions or draft core articles.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            
            {/* Display Firebase availability notice */}
            <div className={`p-3 rounded-lg border flex items-center space-x-2.5 text-[11px] font-mono leading-tight ${
              isFirebaseConfigured
                ? 'bg-emerald-500/5 border-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'bg-amber-500/5 border-amber-500/15 text-amber-600 dark:text-amber-400'
            }`}>
              <Database className="h-4 w-4 shrink-0" />
              <span>
                {isFirebaseConfigured 
                  ? "Firebase Online - Signing in uses live Google authentication with verified rules."
                  : "Local Sandbox Mode"
                }
              </span>
            </div>

            {isFirebaseConfigured ? (
              /* Scenario A: Live Auth with Google Signin button */
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-850 p-3.5 font-display text-xs font-bold transition-all shadow-sm"
              >
                <LogIn className="h-4 w-4 text-emerald-500" />
                <span>{loading ? "Authorizing Google Session..." : "Sign in using Google Provider"}</span>
              </button>
            ) : (
              /* Scenario B: Offline/Local Bypass Auth Forms */
              <form onSubmit={handleLocalSignIn} className="space-y-4">
                
                {/* Email Address */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-slate-400 uppercase">
                    Admin Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center">
                      <Mail className="h-4 w-4 text-slate-400" />
                    </span>
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="email@email.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-5 w-full py-2.5 pl-10 pr-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                {/* Password / Development PassKey */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-[10px] font-bold text-slate-400 uppercase">
                      Admin Passcode
                    </label>
                    <span className="font-mono text-[9px] text-emerald-500 font-semibold select-none">
                      Sandbox Hint: think
                    </span>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center">
                      <Key className="h-4 w-4 text-slate-400" />
                    </span>
                    <input
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-xl border border-slate-200 bg-slate-5 w-full py-2.5 pl-10 pr-3.5 font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full group flex items-center justify-center space-x-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-350 text-white p-3.5 font-display text-xs font-bold transition-all shadow-md shadow-emerald-500/10 active:scale-98"
                >
                  <span>{loading ? "Connecting Registry..." : "Unlock Security Dashboard"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>

              </form>
            )}

            {/* Error notifications */}
            <AnimatePresence>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-start space-x-2 p-3 bg-red-50 border border-red-200 text-red-650 rounded-lg text-[10.5px] font-mono leading-tight dark:bg-red-950/15 dark:border-red-900/30"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-500" />
                  <div className="text-left">{errorMsg}</div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </motion.div>
        
      </div>
    </section>
  );
}
