'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { QUIZ_QUESTIONS } from '@/data/quiz';
import { CAREER_DATA } from '@/data/careers';
import {
  CheckSquare,
  Sparkles,
  RotateCcw,
  Trophy,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function QuizScreen() {
  const { setSelectedCareerId } = useApp();
  const [answers, setAnswers] = useState<Record<string, string>>({}); // questionId -> optionId
  const [showResults, setShowResults] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === QUIZ_QUESTIONS.length;

  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleCalculate = () => {
    setShowResults(true);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setAnswers({});
    setShowResults(false);
  };

  // Compute career scores
  const scoreMap: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    const selectedOptionId = answers[q.id];
    if (!selectedOptionId) continue;
    const opt = q.options.find((o) => o.id === selectedOptionId);
    if (!opt) continue;

    for (const [careerId, scoreDelta] of Object.entries(opt.scores)) {
      scoreMap[careerId] = (scoreMap[careerId] || 0) + scoreDelta;
    }
  }

  const sortedCareers = Object.entries(scoreMap)
    .map(([careerId, score]) => ({
      career: CAREER_DATA.find((c) => c.id === careerId),
      score,
    }))
    .filter((item): item is { career: (typeof CAREER_DATA)[number]; score: number } => !!item.career)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold mb-3">
          <CheckSquare className="w-3.5 h-3.5" />
          <span>Aptitude & Interest Assessment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
          Career Direction Quiz 🎯
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
          Answer 10 short scenario questions to uncover engineering tracks that fit your natural problem-solving instincts. Works 100% offline.
        </p>

        {/* Progress bar */}
        <div className="mt-4 max-w-md bg-white/[0.04] p-3 rounded-2xl border border-white/[0.08]">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
            <span>Progress: {answeredCount} of {QUIZ_QUESTIONS.length} answered</span>
            <span className="font-semibold text-cyan-400">{Math.round((answeredCount / QUIZ_QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
              style={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {QUIZ_QUESTIONS.map((q, index) => {
          const selected = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-white/10 bg-[#111827]/70 backdrop-blur-md p-6 hover:border-cyan-500/30 transition-all"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                <span>Question {index + 1}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-4">{q.prompt}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const isChecked = selected === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(q.id, opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'bg-cyan-500/15 border-cyan-500/50 text-white shadow-md shadow-cyan-500/10'
                          : 'bg-white/[0.03] border-white/[0.06] text-gray-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium">{opt.title}</span>
                      <div
                        className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center border transition-all ${
                          isChecked
                            ? 'border-cyan-400 bg-cyan-400 text-[#0b1026]'
                            : 'border-white/30 bg-transparent'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-4 h-4 fill-cyan-400 text-slate-900" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={handleCalculate}
          disabled={!isComplete}
          className="py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-2"
        >
          <Trophy className="w-4 h-4" />
          <span>See Recommendations</span>
        </button>

        {answeredCount > 0 && (
          <button
            onClick={handleReset}
            className="py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-gray-300 text-sm font-medium transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Quiz</span>
          </button>
        )}
      </div>

      {/* Results Card */}
      {showResults && (
        <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 via-[#111827] to-blue-950/40 backdrop-blur-md p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Recommended Career Matches</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            Your Aptitude Profile Analysis
          </h2>
          <p className="text-sm text-gray-300 mb-6">
            Based on your responses across intelligence, architecture, hardware, and systems thinking, these disciplines align most closely with your strengths:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sortedCareers.map((item, idx) => (
              <div
                key={item.career.id}
                className="rounded-2xl border border-white/10 bg-[#0b1026]/80 p-5 flex flex-col justify-between hover:border-cyan-500/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Rank #{idx + 1}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">Score: {item.score} pts</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">{item.career.title}</h4>
                  <p className="text-xs text-gray-400 mb-4">{item.career.shortDescription}</p>
                </div>

                <button
                  onClick={() => setSelectedCareerId(item.career.id)}
                  className="w-full py-2 px-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View Career Roadmap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
