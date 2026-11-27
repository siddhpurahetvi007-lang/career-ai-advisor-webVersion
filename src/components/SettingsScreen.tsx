'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  Settings,
  Type,
  RotateCcw,
  ShieldCheck,
  Download,
  Trash2,
  Database,
} from 'lucide-react';

export function SettingsScreen() {
  const { fontScale, setFontScale, resetOnboarding } = useApp();

  const handleExportData = () => {
    const raw = localStorage.getItem('career_ai_advisor_state_v1');
    const blob = new Blob([raw || '{}'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `career_ai_data_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to reset all favorites, notes, and study plans?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold mb-3">
          <Settings className="w-3.5 h-3.5" />
          <span>App Preferences</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Settings ⚙️
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Customize reading preferences, manage local state backups, or replay the onboarding guide.
        </p>
      </div>

      <div className="space-y-6 max-w-3xl">
        {/* Font Scale */}
        <div className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <Type className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-bold text-white">Font Size Scaling</h2>
            </div>
            <span className="text-sm font-bold text-blue-400 font-mono">
              {Math.round(fontScale * 100)}%
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-4">
            Adjust global text scaling across career blueprints and roadmap checklists.
          </p>

          <input
            type="range"
            min={1.0}
            max={1.5}
            step={0.05}
            value={fontScale}
            onChange={(e) => setFontScale(parseFloat(e.target.value))}
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
            <span>Compact (100%)</span>
            <span>Standard (120%)</span>
            <span>Large (150%)</span>
          </div>
        </div>

        {/* Onboarding */}
        <div className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <RotateCcw className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">App Onboarding</h2>
            </div>
            <p className="text-xs text-gray-400">
              Revisit the introductory feature guide and core principles.
            </p>
          </div>
          <button
            onClick={resetOnboarding}
            className="py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition-all shrink-0"
          >
            Show Onboarding
          </button>
        </div>

        {/* Offline & Architecture */}
        <div className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Offline-First Architecture</h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">
            All 24 career matrices, 20 engineering disciplines, offline AI guidance patterns, quizzes, and personal notes are stored locally in your browser. No account registration, telemetry, or external API keys are required.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Ready for offline execution (PWA compatible)</span>
          </div>
        </div>

        {/* Data Backup & Reset */}
        <div className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Database className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white">Data Management</h2>
          </div>
          <p className="text-xs text-gray-400 mb-5">
            Export a JSON snapshot of your favorites, custom notes, and study plans, or reset your local workspace.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleExportData}
              className="py-2.5 px-4 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export Local Backup (.json)</span>
            </button>
            <button
              onClick={handleClearData}
              className="py-2.5 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset All Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
