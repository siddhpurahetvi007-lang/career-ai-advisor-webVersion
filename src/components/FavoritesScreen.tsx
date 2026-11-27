'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CAREER_DATA } from '@/data/careers';
import { Star, Search, ArrowRight, Trash2, StickyNote } from 'lucide-react';

export function FavoritesScreen() {
  const { favorites, toggleFavorite, notes, setSelectedCareerId, setActiveTab } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const savedCareers = CAREER_DATA.filter((c) => favorites.includes(c.id));
  const filteredCareers = savedCareers.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return c.title.toLowerCase().includes(q) || c.shortDescription.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-xs font-semibold mb-3">
          <Star className="w-3.5 h-3.5 fill-yellow-400" />
          <span>Saved Roles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Your Favorite Careers 🌟
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Quickly revisit your bookmarked roles, personal notes, roadmaps, and interview preparations.
        </p>
      </div>

      {/* Search */}
      {savedCareers.length > 0 && (
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved favorites..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#111827]/80 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
          />
        </div>
      )}

      {/* List */}
      {savedCareers.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#111827]/50 backdrop-blur-md p-10 text-center max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center mx-auto mb-4 border border-yellow-500/20">
            <Star className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No Favorites Yet</h3>
          <p className="text-sm text-gray-400 mb-6">
            Star careers from the Skill Matcher or from any career's detail page to keep track of them here.
          </p>
          <button
            onClick={() => setActiveTab('match')}
            className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all inline-flex items-center gap-2"
          >
            <span>Analyze Skills Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : filteredCareers.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#111827]/50 p-8 text-center text-gray-400 text-sm">
          No saved careers matched "{searchQuery}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCareers.map((career) => {
            const note = notes[career.id];
            return (
              <div
                key={career.id}
                className="rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-md p-6 hover:border-yellow-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3
                      onClick={() => setSelectedCareerId(career.id)}
                      className="text-lg font-bold text-white hover:text-yellow-300 transition-colors cursor-pointer"
                    >
                      {career.title}
                    </h3>
                    <button
                      onClick={() => toggleFavorite(career.id)}
                      className="p-1.5 rounded-lg text-yellow-400 hover:text-red-400 hover:bg-white/[0.04] transition-colors"
                      title="Remove from favorites"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-gray-400 mb-4">{career.shortDescription}</p>

                  {/* Note snippet if user wrote one */}
                  {note && (
                    <div className="mb-4 p-3 rounded-xl bg-yellow-500/[0.06] border border-yellow-500/20 text-xs text-yellow-200/90 flex items-start gap-2">
                      <StickyNote className="w-3.5 h-3.5 text-yellow-400 shrink-0 mt-0.5" />
                      <p className="line-clamp-2 italic font-mono">{note}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {career.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] text-gray-300 border border-white/[0.06]"
                      >
                        {skill}
                      </span>
                    ))}
                    {career.skills.length > 4 && (
                      <span className="text-[11px] px-1.5 py-0.5 text-gray-500">
                        +{career.skills.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCareerId(career.id)}
                  className="w-full py-2 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Roadmap & Insights</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
