'use client';

import React from 'react';
import { ProjectIdea } from '@/types';
import { Hammer, Sparkles, X, CheckCircle2 } from 'lucide-react';

interface ProjectDetailModalProps {
  idea: ProjectIdea | null;
  careerTitle: string;
  onClose: () => void;
}

export function ProjectDetailModal({ idea, careerTitle, onClose }: ProjectDetailModalProps) {
  if (!idea) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0e162e] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                {careerTitle} Project
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/[0.08] text-white">
                {idea.difficulty}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {idea.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-gray-300 leading-relaxed mb-6 bg-white/[0.03] p-4 rounded-2xl border border-white/[0.06]">
          {idea.summary}
        </p>

        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
            Key Technologies & Skills
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {idea.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3 h-3 text-blue-400" />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-blue-500/[0.06] border border-blue-500/20 p-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-300 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Portfolio & Interview Advice</span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            When completing this project, write a clear README detailing your architectural decisions, data flow, performance benchmarks, and what trade-offs you made. Interviewers value this documentation above raw lines of code.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs transition-all hover:brightness-110"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
