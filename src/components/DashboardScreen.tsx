'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { CAREER_DATA } from '@/data/careers';
import { ALL_ENGINEERING_FIELDS } from '@/data/engineeringFields';
import {
  Sparkles,
  Star,
  Clock,
  ArrowRight,
  TrendingUp,
  Award,
  Layers,
  CheckCircle2,
} from 'lucide-react';

export function DashboardScreen() {
  const { setActiveTab, setSelectedCareerId, favorites, lastAnalysisAt, matchResults } = useApp();

  const formattedDate = lastAnalysisAt
    ? new Date(lastAnalysisAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-blue-900/40 via-indigo-950/40 to-slate-900/50 p-6 sm:p-10 backdrop-blur-md shadow-xl shadow-blue-500/5">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Career Guidance Suite</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
            Shape Your Tech & Engineering Journey
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
            Explore 24+ engineering branches, analyze your personal technical abilities, generate personalized weekly study roadmaps, and practice targeted interview questions.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('match')}
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all flex items-center gap-2 group"
            >
              <span>Analyze My Skills</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className="py-3 px-6 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white font-semibold text-sm transition-all"
            >
              Take Career Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Stats & Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Last Analysis */}
        <div className="rounded-2xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 hover:border-blue-500/30 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Analysis Status</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">
            {formattedDate ? 'Last Evaluated' : 'Ready to Start'}
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            {formattedDate
              ? `Completed on ${formattedDate} (${matchResults.length} matches found)`
              : 'Run your first skill analysis to find your closest matching career paths.'}
          </p>
          <button
            onClick={() => setActiveTab('match')}
            className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors"
          >
            <span>{matchResults.length > 0 ? 'View match results' : 'Start analysis'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 2: Favorites */}
        <div className="rounded-2xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 hover:border-yellow-500/30 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Saved Paths</span>
            <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400">
              <Star className="w-5 h-5 fill-yellow-400/20" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">
            {favorites.length} Saved {favorites.length === 1 ? 'Role' : 'Roles'}
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            {favorites.length > 0
              ? 'Quickly revisit your bookmarked roles, personal notes, and roadmaps.'
              : 'Star careers from the Match screen or role details to bookmark them here.'}
          </p>
          <button
            onClick={() => setActiveTab('favorites')}
            className="text-sm font-semibold text-yellow-400 hover:text-yellow-300 flex items-center gap-1.5 transition-colors"
          >
            <span>View favorites</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 3: Engineering Disciplines */}
        <div className="rounded-2xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 hover:border-indigo-500/30 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Knowledge Base</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">
            {ALL_ENGINEERING_FIELDS.length} Disciplines
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            In-depth overviews, global salaries, government job eligibility, top recruiting firms, and future scope.
          </p>
          <button
            onClick={() => setActiveTab('fields')}
            className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors"
          >
            <span>Explore disciplines</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Featured Roles Shelf */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Popular High-Demand Careers</h2>
            <p className="text-xs text-gray-400">Curated technical paths with top industry placement</p>
          </div>
          <button
            onClick={() => setActiveTab('match')}
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            <span>Match your skills</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAREER_DATA.slice(0, 6).map((career) => (
            <div
              key={career.id}
              onClick={() => setSelectedCareerId(career.id)}
              className="cursor-pointer group rounded-2xl border border-white/[0.08] bg-[#111827]/60 hover:bg-[#111827] p-5 transition-all hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-white group-hover:text-blue-300 transition-colors">
                  {career.title}
                </h4>
                <div className="p-1 rounded-md bg-white/[0.04] text-gray-400 group-hover:text-blue-400 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2 mb-3">{career.shortDescription}</p>

              <div className="flex flex-wrap gap-1.5">
                {career.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.05] text-gray-300 border border-white/[0.06]"
                  >
                    {skill}
                  </span>
                ))}
                {career.skills.length > 3 && (
                  <span className="text-[11px] px-1.5 py-0.5 text-gray-500">
                    +{career.skills.length - 3} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
