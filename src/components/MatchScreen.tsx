'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  Sparkles,
  RotateCcw,
  Star,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

export function MatchScreen() {
  const {
    userSkillInput,
    setUserSkillInput,
    matchResults,
    isAnalyzing,
    analyzeSkills,
    clearResults,
    setSelectedCareerId,
    toggleFavorite,
    isFavorite,
  } = useApp();

  const presetStacks = [
    'Python, Pandas, Machine Learning, PyTorch, SQL',
    'React, TypeScript, HTML, CSS, Next.js, Git',
    'Swift, SwiftUI, iOS, UIKit, Xcode, Combine',
    'Docker, Kubernetes, AWS, Linux, CI/CD, Python',
    'C++, Embedded Systems, Linux, Digital Logic',
  ];

  const handlePreset = (preset: string) => {
    setUserSkillInput(preset);
    analyzeSkills(preset);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Skill Analyzer</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Discover Roles That Fit You 🌟
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Enter your current tech stack, tools, frameworks, or past course projects. Our engine compares your competencies against 24 engineering disciplines to find your closest matches.
        </p>
      </div>

      {/* Input Section */}
      <div className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-blue-500/5">
        <label className="block text-base font-semibold text-white mb-2">
          Your Technical Abilities 💡
        </label>
        <p className="text-xs text-gray-400 mb-3">
          Separate tools with commas or spaces (e.g. <span className="text-blue-300 font-mono">React, Python, SQL, Docker, Machine Learning</span>).
        </p>

        <textarea
          value={userSkillInput}
          onChange={(e) => setUserSkillInput(e.target.value)}
          placeholder="e.g. Python, pandas, machine learning, scikit-learn, SQL, git..."
          rows={4}
          className="w-full rounded-2xl border border-white/10 bg-[#0b1026]/80 text-white placeholder-gray-500 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-y"
        />

        {/* Quick presets */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-400 mr-1">Quick presets:</span>
          {presetStacks.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handlePreset(preset)}
              className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 border border-white/[0.06] transition-colors"
            >
              {preset.split(',')[0]} stack
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => analyzeSkills()}
            disabled={!userSkillInput.trim() || isAnalyzing}
            className="py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Analyzing Skills...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Analyze Skills ✨</span>
              </>
            )}
          </button>

          {userSkillInput && (
            <button
              onClick={clearResults}
              className="py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-gray-300 hover:text-white text-sm font-medium transition-all flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Section */}
      {matchResults.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span>Top Matching Roles</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {matchResults.length} Found
                </span>
              </h2>
              <p className="text-xs text-gray-400">Ranked by overall skill coverage</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchResults.map((result) => {
              const favorite = isFavorite(result.career.id);
              const isTop = result.matchPercentage >= 70;
              return (
                <div
                  key={result.id}
                  className="rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-md p-6 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-white hover:text-blue-300 transition-colors cursor-pointer"
                              onClick={() => setSelectedCareerId(result.career.id)}>
                            {result.career.title}
                          </h3>
                          {isTop && (
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              High Fit
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{result.career.shortDescription}</p>
                      </div>

                      <button
                        onClick={() => toggleFavorite(result.career.id)}
                        className={`p-2 rounded-xl border transition-colors ${
                          favorite
                            ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                            : 'bg-white/[0.04] border-white/[0.08] text-gray-400 hover:text-white'
                        }`}
                        title={favorite ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Star className={`w-4 h-4 ${favorite ? 'fill-yellow-400' : ''}`} />
                      </button>
                    </div>

                    {/* Match percentage meter */}
                    <div className="space-y-1.5 mb-5 bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">Match score</span>
                        <span className={`font-bold ${isTop ? 'text-emerald-400' : 'text-blue-400'}`}>
                          {result.matchPercentage}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            isTop
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                              : 'bg-gradient-to-r from-blue-600 to-cyan-400'
                          }`}
                          style={{ width: `${result.matchPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Matched skills */}
                    {result.matchedSkills.length > 0 && (
                      <div className="mb-3">
                        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mb-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Matched Skills ({result.matchedSkills.length})</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {result.matchedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Missing skills */}
                    {result.missingSkills.length > 0 && (
                      <div className="mb-4">
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold mb-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-blue-400" />
                          <span>Skills to Build ({result.missingSkills.length})</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {result.missingSkills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                            >
                              + {skill}
                            </span>
                          ))}
                          {result.missingSkills.length > 4 && (
                            <span className="text-[11px] px-1.5 py-0.5 text-gray-500">
                              +{result.missingSkills.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card footer CTA */}
                  <button
                    onClick={() => setSelectedCareerId(result.career.id)}
                    className="w-full mt-2 py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors group"
                  >
                    <span>Explore Roadmaps & Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 group-hover:text-white transition-all" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
