'use client';

import React, { useState } from 'react';
import {
  MessageSquareQuote,
  Lightbulb,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Brain,
  Smartphone,
  BookOpen,
} from 'lucide-react';

interface FlashcardGroup {
  id: string;
  title: string;
  icon: any;
  color: string;
  items: {
    question: string;
    tip: string;
  }[];
}

export function InterviewPrepScreen() {
  const [expandedIndices, setExpandedIndices] = useState<Record<string, boolean>>({});

  const toggleExpand = (key: string) => {
    setExpandedIndices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sections: FlashcardGroup[] = [
    {
      id: 'general',
      title: 'General Technical & Behavioral',
      icon: MessageSquareQuote,
      color: 'text-blue-400',
      items: [
        {
          question: 'Tell me about a recent project where you had to learn something new quickly.',
          tip: 'Highlight your self-learning workflow (docs, quick prototypes, asking domain mentors) and measure the outcome.',
        },
        {
          question: 'Describe a time you disagreed with a teammate or code reviewer. What happened?',
          tip: 'Focus on objective technical trade-offs (performance vs maintainability), active listening, and committing to the consensus.',
        },
        {
          question: 'How do you decide what technical concept or framework to learn next?',
          tip: 'Show that you look at industry demand, system bottlenecks, and foundational concepts rather than just chasing hype.',
        },
      ],
    },
    {
      id: 'data_ml',
      title: 'Data & Machine Learning Focus',
      icon: Brain,
      color: 'text-purple-400',
      items: [
        {
          question: 'Explain the bias–variance tradeoff in simple terms to a non-technical manager.',
          tip: 'Use an analogy like target archery or student memorization vs general understanding. Explain the cost of underfitting and overfitting.',
        },
        {
          question: 'Walk me through how you would debug a model that performs well offline but poorly in production.',
          tip: 'Talk about data leakage, distribution drift / concept drift, latency bottlenecks, and feature discrepancies between train/test pipelines.',
        },
        {
          question: 'How would you explain your favorite machine learning project and its business value?',
          tip: 'Start with the problem: who was impacted, what baseline existed, what metrics you improved, and what failure modes you solved.',
        },
      ],
    },
    {
      id: 'frontend_mobile',
      title: 'Frontend & Native App Focus',
      icon: Smartphone,
      color: 'text-cyan-400',
      items: [
        {
          question: 'Describe a time you improved runtime performance or UX in a web or mobile application.',
          tip: 'Mention profiling tools (React DevTools, Instruments), identifying re-renders or main-thread blockages, and the measurable result.',
        },
        {
          question: 'How do you prioritize accessibility and responsive design when architecting UI?',
          tip: 'Mention semantic elements, keyboard navigation, dynamic type sizing, contrast ratios, and screen-reader labels.',
        },
        {
          question: 'What is a software interface or app you deeply admire, and why from an engineering standpoint?',
          tip: 'Pick an app with delightful micro-interactions, robust offline support, or zero-latency state sync (e.g. Linear, Apple Notes).',
        },
      ],
    },
    {
      id: 'storytelling',
      title: 'STAR Storytelling Prompts',
      icon: BookOpen,
      color: 'text-amber-400',
      items: [
        {
          question: 'A complex project you are most proud of building and the biggest technical hurdle.',
          tip: 'Structure via STAR (Situation -> Task -> Action -> Result). Dedicate 60% of your time to the specific Action you took.',
        },
        {
          question: 'A time something broke in production or a demo failed, and how you recovered.',
          tip: 'Demonstrate composure, root-cause post-mortem culture, fast rollback, and adding tests to prevent recurrence.',
        },
        {
          question: 'A situation where you mentored or unblocked a peer to help them succeed.',
          tip: 'Shows high emotional intelligence and team multiplier effect — highly valued for mid and senior engineering roles.',
        },
      ],
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold mb-3">
          <MessageSquareQuote className="w-3.5 h-3.5" />
          <span>Interview Readiness</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Interview Flashcards & Storytelling 💬
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Curated interview scenarios, behavioral frameworks, and technical drill-downs to help you communicate your project work with confidence.
        </p>
      </div>

      {/* Pro tip card */}
      <div className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-5 flex items-start gap-3.5">
        <Lightbulb className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          <strong className="text-white font-semibold">The STAR Framework Secret: </strong>
          Interviewers want to see your personal agency. For any project story, clearly separate what the <em>team</em> did versus what <em>you personally</em> designed, implemented, and verified.
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.id}
              className="rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-blue-500/5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] ${section.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-white">{section.title}</h2>
              </div>

              <div className="space-y-3">
                {section.items.map((item, idx) => {
                  const key = `${section.id}_${idx}`;
                  const isExpanded = expandedIndices[key];
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all overflow-hidden"
                    >
                      <button
                        onClick={() => toggleExpand(key)}
                        className="w-full text-left p-4.5 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${section.color}`} />
                          <span className="text-sm font-semibold text-gray-100">{item.question}</span>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-5 pt-1 text-xs text-gray-300 border-t border-white/[0.04] bg-[#0b1026]/40 leading-relaxed flex items-start gap-2.5">
                          <span className="font-bold text-blue-400 uppercase tracking-wide shrink-0 font-mono text-[11px] mt-0.5">
                            Answer Strategy:
                          </span>
                          <span>{item.tip}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
