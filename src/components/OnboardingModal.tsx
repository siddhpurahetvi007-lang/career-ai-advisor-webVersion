'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { GraduationCap, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export function OnboardingModal() {
  const { hasOnboarded, completeOnboarding } = useApp();

  if (hasOnboarded) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-[#0e162e] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-blue-500/10 overflow-hidden text-center">
        {/* Glow backdrop */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Icon */}
        <div className="relative mx-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 shadow-xl shadow-cyan-500/20 flex items-center justify-center mb-6">
          <div className="w-full h-full bg-[#0b1026] rounded-[14px] flex items-center justify-center">
            <GraduationCap className="w-10 h-10 text-cyan-400" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
          Career AI Advisor 🎓
        </h2>
        <p className="text-sm sm:text-base text-gray-300 mb-6">
          An intelligent offline-capable platform built to guide, match, and accelerate your engineering & tech career journey.
        </p>

        {/* Value props */}
        <div className="space-y-3 text-left mb-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-white">Smart Skill Matching</p>
              <p className="text-xs text-gray-400">Enter your tools, frameworks, or past projects to instantly discover high-match roles.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-white">Interactive Step-by-Step Roadmaps</p>
              <p className="text-xs text-gray-400">Check off milestone tasks and track your completion progress percentage.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-white">100% Offline & Private</p>
              <p className="text-xs text-gray-400">All 24 careers, salaries, guides, and career mentor chats run locally in your browser.</p>
            </div>
          </div>
        </div>

        <button
          onClick={completeOnboarding}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
