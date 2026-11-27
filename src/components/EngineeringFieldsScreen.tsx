'use client';

import React, { useState } from 'react';
import { ALL_ENGINEERING_FIELDS } from '@/data/engineeringFields';
import {
  Cpu,
  Search,
  Briefcase,
  DollarSign,
  TrendingUp,
  Building2,
  GraduationCap,
  Layers,
  ChevronRight,
} from 'lucide-react';

export function EngineeringFieldsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cs' | 'core' | 'emerging' | 'specialized'>('all');
  const [activeFieldId, setActiveFieldId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Branches' },
    { id: 'cs', label: 'CS, IT & Cloud' },
    { id: 'core', label: 'Core Engineering (Mech, Civil, EE)' },
    { id: 'emerging', label: 'Emerging & AI (Robotics, Mechatronics)' },
    { id: 'specialized', label: 'Specialized (Aerospace, Marine, Bio)' },
  ] as const;

  const filteredFields = ALL_ENGINEERING_FIELDS.filter((f) => {
    // category filter
    if (selectedCategory === 'cs') {
      const csIds = ['computer_engineering', 'information_technology', 'ai_ml_engineering', 'data_science_engineering', 'cybersecurity', 'cloud_computing'];
      if (!csIds.includes(f.id)) return false;
    } else if (selectedCategory === 'core') {
      const coreIds = ['mechanical_engineering', 'civil_engineering', 'electrical_engineering', 'ece_engineering', 'chemical_engineering'];
      if (!coreIds.includes(f.id)) return false;
    } else if (selectedCategory === 'emerging') {
      const emergingIds = ['robotics_engineering', 'mechatronics_engineering', 'environmental_engineering', 'automobile_engineering'];
      if (!emergingIds.includes(f.id)) return false;
    } else if (selectedCategory === 'specialized') {
      const specIds = ['aerospace_engineering', 'biomedical_engineering', 'petroleum_engineering', 'marine_engineering', 'industrial_engineering'];
      if (!specIds.includes(f.id)) return false;
    }

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      f.name.toLowerCase().includes(q) ||
      f.overview.toLowerCase().includes(q) ||
      f.careerRoles.some((r) => r.toLowerCase().includes(q)) ||
      f.toolsAndSoftware.some((t) => t.toLowerCase().includes(q))
    );
  });

  const activeField = ALL_ENGINEERING_FIELDS.find((f) => f.id === activeFieldId);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>Complete Engineering Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Explore Engineering Disciplines 🔬
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Comprehensive curriculum overviews, Indian & international compensation bands, top corporate employers, higher education pathways, and 2035 future scope.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search branches, tools, roles..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-white/10 bg-[#111827]/80 text-white placeholder-gray-500 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          />
        </div>
      </div>

      {/* Grid of Disciplines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredFields.map((field) => (
          <div
            key={field.id}
            onClick={() => setActiveFieldId(field.id)}
            className="rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-md p-6 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {field.name}
                </h3>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 shrink-0">
                  {field.difficultyLevel}
                </span>
              </div>

              <p className="text-xs text-gray-400 line-clamp-3 mb-4 leading-relaxed">
                {field.overview}
              </p>

              {/* Key metadata chips */}
              <div className="space-y-2 mb-4 bg-white/[0.02] p-3 rounded-xl border border-white/[0.04] text-xs">
                <div className="flex items-center gap-2 text-emerald-400">
                  <DollarSign className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-semibold text-gray-200">India:</span>
                  <span className="text-gray-400">{field.salaryIndia}</span>
                </div>
                <div className="flex items-center gap-2 text-cyan-400">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-semibold text-gray-200">Roles:</span>
                  <span className="text-gray-400 line-clamp-1">{field.careerRoles.slice(0, 3).join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-indigo-400 font-semibold group-hover:text-indigo-300">
              <span>View Full Branch Blueprint</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Field Detail Modal */}
      {activeField && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0e162e] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Engineering Branch Deep Dive
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {activeField.name}
                </h2>
              </div>
              <button
                onClick={() => setActiveFieldId(null)}
                className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed mb-6 bg-white/[0.03] p-4 rounded-2xl border border-white/[0.06]">
              {activeField.overview}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-400 mb-2">
                  <DollarSign className="w-4 h-4" />
                  <span>Compensation Spectrum</span>
                </div>
                <p className="text-xs text-gray-300 mb-1">
                  <strong>India:</strong> {activeField.salaryIndia}
                </p>
                <p className="text-xs text-gray-300">
                  <strong>Global:</strong> {activeField.salaryGlobal}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-400 mb-2">
                  <Building2 className="w-4 h-4" />
                  <span>Top Employers</span>
                </div>
                <p className="text-xs text-gray-300 mb-1">
                  <strong>India:</strong> {activeField.topCompaniesIndia.join(', ')}
                </p>
                <p className="text-xs text-gray-300">
                  <strong>Global:</strong> {activeField.topCompaniesGlobal.join(', ')}
                </p>
              </div>
            </div>

            {/* Core Subjects */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Core Subjects & Curriculum
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeField.coreSubjects.map((sub) => (
                  <span
                    key={sub}
                    className="text-xs px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Languages */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Tools, Software & Languages
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeField.programmingLanguages.concat(activeField.toolsAndSoftware).map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] text-gray-200 border border-white/[0.08]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Future Scope */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 to-indigo-950/40 border border-blue-500/20 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-300 mb-1.5">
                <TrendingUp className="w-4 h-4" />
                <span>2035 Industry Horizon & Future Scope</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">{activeField.futureScope}</p>
            </div>

            {/* Higher Studies & Government */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-300">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <strong className="block text-white font-semibold mb-1">Higher Study Pathways:</strong>
                {activeField.higherStudyOptions}
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <strong className="block text-white font-semibold mb-1">Government & PSU Opportunities:</strong>
                {activeField.governmentJobs}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
