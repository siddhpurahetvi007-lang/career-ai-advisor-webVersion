'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CAREER_DATA } from '@/data/careers';
import { LearningPlan } from '@/types';
import {
  Calendar,
  Clock,
  Wand2,
  CheckCircle2,
  Circle,
  Download,
  Trash2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export function PlannerScreen() {
  const { plans, addPlan, deletePlan, togglePlanTask } = useApp();

  const [selectedCareerId, setSelectedCareerId] = useState(CAREER_DATA[0]?.id || 'data_scientist');
  const [weeklyHours, setWeeklyHours] = useState<number>(6);
  const [startDate, setStartDate] = useState<string>('2026-01-01');
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);

  React.useEffect(() => {
    setStartDate(new Date().toISOString().split('T')[0]);
  }, []);

  const handleCreatePlan = () => {
    const newPlan = addPlan(selectedCareerId, startDate, weeklyHours);
    setExpandedPlanId(newPlan.id);
  };

  const handleExportText = (plan: LearningPlan) => {
    let text = `=========================================\n`;
    text += `CAREER AI ADVISOR - LEARNING PLAN\n`;
    text += `Target: ${plan.title}\n`;
    text += `Start Date: ${plan.startDate}\n`;
    text += `Commitment: ${plan.weeklyHours} hours/week\n`;
    text += `=========================================\n\n`;

    plan.weeks.forEach((week) => {
      text += `[${week.focus}]\n`;
      week.tasks.forEach((t) => {
        text += `  ${t.isDone ? '[X]' : '[ ]'} ${t.title}\n`;
      });
      text += `\n`;
    });

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${plan.title.replace(/\s+/g, '_')}_Plan.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <span>Curriculum & Time Management</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Personalized Learning Planner 📅
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Convert career roadmaps into actionable, week-by-week study milestones calibrated to your available free time.
        </p>
      </div>

      {/* Plan Builder Card */}
      <div className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-blue-500/5">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-blue-400" />
          <span>Generate a New Milestone Plan</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Career select */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Target Career Role
            </label>
            <select
              value={selectedCareerId}
              onChange={(e) => setSelectedCareerId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b1026] text-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer"
            >
              {CAREER_DATA.map((c) => (
                <option key={c.id} value={c.id} className="bg-[#0b1026] text-white">
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Weekly hours slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Weekly Time Commitment
              </label>
              <span className="text-sm font-bold text-blue-400 font-mono">{weeklyHours} hrs/week</span>
            </div>
            <input
              type="range"
              min={3}
              max={20}
              step={1}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-2"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>3h (Casual)</span>
              <span>10h (Balanced)</span>
              <span>20h (Intensive)</span>
            </div>
          </div>

          {/* Start date */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b1026] text-white p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleCreatePlan}
            className="py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2"
          >
            <Wand2 className="w-4 h-4" />
            <span>Generate Study Schedule</span>
          </button>
        </div>
      </div>

      {/* Your Plans */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Your Active Study Plans</h2>

        {plans.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111827]/40 p-8 text-center text-gray-400 text-sm">
            No study plans created yet. Use the generator above to map out your study weeks!
          </div>
        ) : (
          <div className="space-y-4">
            {plans.map((plan) => {
              const isExpanded = expandedPlanId === plan.id;
              const allTasks = plan.weeks.flatMap((w) => w.tasks);
              const doneTasks = allTasks.filter((t) => t.isDone).length;
              const progressPct = allTasks.length > 0 ? Math.round((doneTasks / allTasks.length) * 100) : 0;

              return (
                <div
                  key={plan.id}
                  className="rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-md overflow-hidden transition-all"
                >
                  {/* Plan Header */}
                  <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06]">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <h3 className="text-lg font-bold text-white">{plan.title}</h3>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {plan.weeks.length} Weeks
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 flex items-center gap-3">
                        <span>Starts: {plan.startDate}</span>
                        <span>•</span>
                        <span>{plan.weeklyHours} hours/week</span>
                        <span>•</span>
                        <span>{doneTasks}/{allTasks.length} tasks completed ({progressPct}%)</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleExportText(plan)}
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 hover:text-white border border-white/[0.06] transition-colors"
                        title="Download text export"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deletePlan(plan.id)}
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 text-gray-400 hover:text-red-400 border border-white/[0.06] transition-colors"
                        title="Delete plan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setExpandedPlanId(isExpanded ? null : plan.id)}
                        className="py-2 px-3 rounded-xl bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <span>{isExpanded ? 'Hide Weeks' : 'View Tasks'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Progress bar line */}
                  <div className="w-full h-1.5 bg-white/[0.05]">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  {/* Expanded Weeks */}
                  {isExpanded && (
                    <div className="p-6 space-y-4 bg-[#0b1026]/40">
                      {plan.weeks.map((week) => (
                        <div
                          key={week.id}
                          className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                        >
                          <h4 className="text-sm font-bold text-white mb-3 text-cyan-300">
                            {week.focus}
                          </h4>
                          <div className="space-y-2">
                            {week.tasks.map((task) => (
                              <button
                                key={task.id}
                                onClick={() => togglePlanTask(plan.id, week.id, task.id)}
                                className="w-full text-left flex items-start gap-3 p-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                              >
                                {task.isDone ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                ) : (
                                  <Circle className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                                )}
                                <span
                                  className={`text-xs sm:text-sm ${
                                    task.isDone ? 'line-through text-gray-500' : 'text-gray-200'
                                  }`}
                                >
                                  {task.title}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
