'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CAREER_DATA } from '@/data/careers';
import { CAREER_INSIGHTS } from '@/data/insights';
import { ROADMAP_STEPS } from '@/data/roadmaps';
import { PROJECT_IDEAS } from '@/data/projects';
import { ProjectIdea, ChatMessage } from '@/types';
import { ProjectDetailModal } from './ProjectDetailModal';
import {
  Sparkles,
  Star,
  X,
  ListFilter,
  Building2,
  Trophy,
  Map,
  Hammer,
  MessageSquare,
  CheckCircle2,
  ExternalLink,
  Send,
  StickyNote,
  AlertCircle,
  Flag,
  Flame,
  CheckSquare,
  Square,
} from 'lucide-react';

export function CareerDetailModal() {
  const {
    selectedCareerId,
    setSelectedCareerId,
    matchResults,
    favorites,
    toggleFavorite,
    isFavorite,
    notes,
    setNote,
    isChecklistItemCompleted,
    toggleChecklistItem,
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'skills' | 'companies' | 'hackathons' | 'competitions' | 'roadmap' | 'projects' | 'chat'
  >('overview');

  const [activeProject, setActiveProject] = useState<ProjectIdea | null>(null);

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      role: 'assistant',
      text: 'Ask me how to start, what to learn next, or how to use your matched and missing skills to grow in this career.',
      timestamp: 'just now',
    },
  ]);

  if (!selectedCareerId) return null;

  const career = CAREER_DATA.find((c) => c.id === selectedCareerId);
  if (!career) return null;

  const match = matchResults.find((r) => r.career.id === career.id);
  const insights = CAREER_INSIGHTS[career.id];
  const roadmapSteps = ROADMAP_STEPS[career.id] || [];
  const projectIdeas = PROJECT_IDEAS[career.id] || [];
  const favorite = isFavorite(career.id);
  const currentNote = notes[career.id] || '';

  // Calculate Roadmap Progress
  const allTasks: { id: string; text: string }[] = [];
  roadmapSteps.forEach((step, stepIndex) => {
    const lines = step.split('\n');
    const bullets = lines.slice(1).map((b) => b.trim()).filter(Boolean);
    bullets.forEach((bullet, bIndex) => {
      allTasks.push({
        id: `${career.id}_step${stepIndex}_b${bIndex}`,
        text: bullet.startsWith('•') ? bullet.replace('•', '').trim() : bullet,
      });
    });
  });

  const completedCount = allTasks.filter((t) => isChecklistItemCompleted(t.id)).length;
  const roadmapProgressPct =
    allTasks.length > 0 ? Math.round((completedCount / allTasks.length) * 100) : 0;

  // Guidance Chat logic
  const chatSuggestions = [
    'What should I learn first for this career?',
    'How do I use my missing skills to grow?',
    'Give me a project idea I can finish in 2–3 weeks.',
    'How should I talk about my projects in interviews?',
  ];

  const handleSendChat = (textToSend?: string) => {
    const text = (textToSend || chatInput).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: 'msg_' + Math.random().toString(36).substring(2, 9),
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    const replyText = makeGuidanceReply(text);
    const assistantMsg: ChatMessage = {
      id: 'msg_' + Math.random().toString(36).substring(2, 9),
      role: 'assistant',
      text: replyText,
      timestamp: new Date().toISOString(),
    };

    setChatMessages((prev) => [...prev, userMsg, assistantMsg]);
    setChatInput('');
  };

  const makeGuidanceReply = (question: string): string => {
    const lower = question.toLowerCase();
    if (lower.includes('start') || lower.includes('begin')) {
      return `For ${career.title}, start with Phase 1 in the Roadmap tab. Master foundational concepts and build 1 tiny prototype before jumping into complex frameworks.`;
    }
    if (lower.includes('skill') || lower.includes('missing')) {
      return `Review the recommended skills under the Skills tab. Treat them as a prioritized backlog: pick 1–2 skills at a time, build a micro-feature with them, and mark your progress.`;
    }
    if (lower.includes('project') || lower.includes('projects')) {
      return `Check out the Projects tab above! Pick one end-to-end problem that bridges your existing strengths with 1 new tool, and write thorough documentation in your GitHub repository.`;
    }
    if (lower.includes('interview')) {
      return `Structure your interview stories using the STAR method (Situation, Task, Action, Result). Interviewers in ${career.title} want to hear about the trade-offs you evaluated and how you tested your solution.`;
    }
    return `Combine the Overview, Skills, and Roadmap tabs: understand industry expectations, map your skills, then execute the roadmap phases sequentially. Keep your focus narrow for a few weeks at a time!`;
  };

  interface DetailTabItem {
    id: 'overview' | 'skills' | 'companies' | 'hackathons' | 'competitions' | 'roadmap' | 'projects' | 'chat';
    label: string;
    icon: any;
    badge?: string | number;
  }

  const tabs: DetailTabItem[] = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'skills', label: 'Skills', icon: ListFilter },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'hackathons', label: 'Hackathons', icon: Flag },
    { id: 'competitions', label: 'Competitions', icon: Trophy },
    { id: 'roadmap', label: 'Roadmap', icon: Map, badge: allTasks.length > 0 ? `${roadmapProgressPct}%` : undefined },
    { id: 'projects', label: 'Projects', icon: Hammer, badge: projectIdeas.length > 0 ? projectIdeas.length : undefined },
    { id: 'chat', label: 'AI Mentor', icon: MessageSquare },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c1226] border border-white/10 rounded-3xl flex flex-col shadow-2xl shadow-blue-500/10 overflow-hidden">
        {/* Header Bar */}
        <div className="p-6 border-b border-white/[0.08] bg-[#0c1226] shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {career.title}
                </h2>
                {match && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-mono">
                    {match.matchPercentage}% Match
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-gray-400 max-w-2xl">{career.shortDescription}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleFavorite(career.id)}
                className={`p-2.5 rounded-xl border transition-colors ${
                  favorite
                    ? 'bg-yellow-500/15 border-yellow-500/40 text-yellow-400'
                    : 'bg-white/[0.04] border-white/[0.08] text-gray-400 hover:text-white'
                }`}
                title={favorite ? 'Saved to favorites' : 'Save to favorites'}
              >
                <Star className={`w-5 h-5 ${favorite ? 'fill-yellow-400' : ''}`} />
              </button>
              <button
                onClick={() => setSelectedCareerId(null)}
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Notes Accordion */}
          <div className="mt-4 pt-3 border-t border-white/[0.06]">
            <div className="flex items-center gap-2 text-xs font-semibold text-yellow-400 mb-2">
              <StickyNote className="w-3.5 h-3.5" />
              <span>Personal Notes & Target Goals (Auto-saved)</span>
            </div>
            <textarea
              value={currentNote}
              onChange={(e) => setNote(career.id, e.target.value)}
              placeholder="Jot down company targets, learning goals, or study reminders for this career..."
              rows={2}
              className="w-full text-xs rounded-xl border border-white/10 bg-[#070b1a] p-2.5 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-yellow-500/50 resize-y"
            />
          </div>

          {/* Tab Strip */}
          <div className="mt-4 flex gap-1.5 overflow-x-auto no-scrollbar pt-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-white/[0.03] text-gray-400 hover:text-gray-200 hover:bg-white/[0.06] border border-white/[0.04]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-blue-500/20 text-blue-300'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {insights ? (
                <>
                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Role Blueprint & Overview</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{insights.overview}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                      <Flag className="w-4 h-4" />
                      <span>Getting Started</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{insights.gettingStarted}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                      <Hammer className="w-4 h-4" />
                      <span>Skill Building Strategies</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{insights.skillBuilding}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
                      <Flame className="w-4 h-4" />
                      <span>Advanced Growth & Specialization</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{insights.advancedGrowth}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">
                      <Trophy className="w-4 h-4" />
                      <span>Interview & Placement Tips</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{insights.interviewTips}</p>
                  </div>
                </>
              ) : (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Insights for this discipline are being compiled. You can still use the Skills, Companies, and Roadmap tabs!
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              {match && match.matchedSkills.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Your Matched Skills ({match.matchedSkills.length})</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {match.matchedSkills.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-medium"
                      >
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold text-blue-400 flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4" />
                  <span>Recommended Skills to Master ({career.skills.length})</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {career.skills.map((s) => {
                    const isMatched = match?.matchedSkills.includes(s);
                    return (
                      <span
                        key={s}
                        className={`text-xs px-3 py-1.5 rounded-xl font-medium border ${
                          isMatched
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                            : 'bg-white/[0.04] text-gray-300 border-white/[0.08]'
                        }`}
                      >
                        {isMatched ? '✓ ' : '+ '}
                        {s}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COMPANIES */}
          {activeTab === 'companies' && (
            <div className="space-y-3">
              {career.companies.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Search top companies hiring in this domain.
                </div>
              ) : (
                career.companies.map((company) => (
                  <div
                    key={company.id}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-white text-base mb-1">{company.name}</h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{company.description}</p>
                    </div>
                    {company.url && (
                      <a
                        href={company.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-400 hover:text-white transition-colors shrink-0"
                        title="Visit career portal"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 4: HACKATHONS */}
          {activeTab === 'hackathons' && (
            <div className="space-y-3">
              {career.hackathons.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Join weekend hackathons on platforms like Devpost or Major League Hacking to accelerate your project experience.
                </div>
              ) : (
                career.hackathons.map((h) => (
                  <div
                    key={h.id}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-white text-base mb-1">{h.name}</h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{h.description}</p>
                    </div>
                    {h.url && (
                      <a
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-400 hover:text-white transition-colors shrink-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 5: COMPETITIONS */}
          {activeTab === 'competitions' && (
            <div className="space-y-3">
              {career.competitions.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Compete on platforms like Kaggle, LeetCode, or Imagine Cup to hone your practical problem-solving.
                </div>
              ) : (
                career.competitions.map((c) => (
                  <div
                    key={c.id}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-white text-base mb-1">{c.name}</h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{c.description}</p>
                    </div>
                    {c.url && (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-400 hover:text-white transition-colors shrink-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 6: ROADMAP WITH INTERACTIVE CHECKBOXES */}
          {activeTab === 'roadmap' && (
            <div className="space-y-6">
              {/* Overall Progress Meter */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <div className="flex items-center justify-between text-xs text-gray-300 mb-2 font-semibold">
                  <span>Interactive Progress Tracker</span>
                  <span className="text-cyan-400 font-mono">
                    {completedCount} of {allTasks.length} tasks completed ({roadmapProgressPct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-500"
                    style={{ width: `${roadmapProgressPct}%` }}
                  />
                </div>
              </div>

              {roadmapSteps.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Roadmap steps are being compiled. Build your foundational 3-month schedule under the Planner tab!
                </div>
              ) : (
                roadmapSteps.map((step, stepIndex) => {
                  const lines = step.split('\n');
                  const title = lines[0];
                  const bullets = lines.slice(1).map((b) => b.trim()).filter(Boolean);

                  return (
                    <div
                      key={stepIndex}
                      className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3"
                    >
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs font-mono">
                          {stepIndex + 1}
                        </span>
                        <span>{title}</span>
                      </h4>

                      <div className="space-y-2 pl-8">
                        {bullets.map((bullet, bulletIndex) => {
                          const taskId = `${career.id}_step${stepIndex}_b${bulletIndex}`;
                          const isDone = isChecklistItemCompleted(taskId);
                          const cleanText = bullet.startsWith('•') ? bullet.replace('•', '').trim() : bullet;

                          return (
                            <button
                              key={bulletIndex}
                              onClick={() => toggleChecklistItem(taskId)}
                              className="w-full text-left flex items-start gap-3 p-1.5 rounded-lg hover:bg-white/[0.04] transition-colors"
                            >
                              {isDone ? (
                                <CheckSquare className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                              ) : (
                                <Square className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                              )}
                              <span
                                className={`text-xs sm:text-sm leading-relaxed ${
                                  isDone ? 'line-through text-gray-500' : 'text-gray-300'
                                }`}
                              >
                                {cleanText}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 7: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-3">
              {projectIdeas.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">
                  Design 1-2 end-to-end projects implementing the tools in the Skills tab.
                </div>
              ) : (
                projectIdeas.map((idea) => (
                  <div
                    key={idea.id}
                    onClick={() => setActiveProject(idea)}
                    className="p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] hover:border-blue-500/40 cursor-pointer transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-white text-base">{idea.title}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/[0.08] text-white">
                          {idea.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 mb-3">{idea.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {idea.skills.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] text-gray-300 border border-white/[0.06]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 8: GUIDANCE CHAT */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-[460px]">
              {/* Chat messages */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
                {chatMessages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          isUser
                            ? 'bg-blue-600 text-white rounded-br-sm'
                            : 'bg-[#111827] text-gray-200 border border-white/[0.08] rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Suggestions chips */}
              <div className="mb-3 flex flex-wrap gap-1.5">
                {chatSuggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendChat(s)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 border border-white/[0.06] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input bar */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder={`Ask questions about transitioning into ${career.title}...`}
                  className="flex-1 rounded-xl border border-white/10 bg-[#070b1a] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => handleSendChat()}
                  className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Project detail modal sheet */}
      <ProjectDetailModal
        idea={activeProject}
        careerTitle={career.title}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
