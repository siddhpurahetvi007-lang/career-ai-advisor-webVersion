'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Career, CareerMatchResult, LearningPlan, UserPersistedState } from '@/types';
import { CAREER_DATA } from '@/data/careers';
import { ROADMAP_STEPS } from '@/data/roadmaps';

interface AppContextType {
  // Navigation / Tab
  activeTab: 'dashboard' | 'match' | 'favorites' | 'quiz' | 'planner' | 'prep' | 'fields' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'match' | 'favorites' | 'quiz' | 'planner' | 'prep' | 'fields' | 'settings') => void;
  selectedCareerId: string | null;
  setSelectedCareerId: (id: string | null) => void;

  // Onboarding
  hasOnboarded: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;

  // Font Scale
  fontScale: number;
  setFontScale: (scale: number) => void;

  // Skill Matching
  userSkillInput: string;
  setUserSkillInput: (input: string) => void;
  matchResults: CareerMatchResult[];
  isAnalyzing: boolean;
  analyzeSkills: (inputOverride?: string) => void;
  clearResults: () => void;

  // Favorites & Notes
  favorites: string[];
  toggleFavorite: (careerId: string) => void;
  isFavorite: (careerId: string) => boolean;
  notes: Record<string, string>;
  setNote: (careerId: string, text: string) => void;

  // Roadmap Checklists
  completedChecklistIds: string[];
  toggleChecklistItem: (id: string) => void;
  isChecklistItemCompleted: (id: string) => boolean;

  // Learning Plans
  plans: LearningPlan[];
  addPlan: (careerId: string, startDate: string, weeklyHours: number) => LearningPlan;
  deletePlan: (planId: string) => void;
  togglePlanTask: (planId: string, weekId: string, taskId: string) => void;

  // State stats
  lastAnalysisAt?: string;
}

const STORAGE_KEY = 'career_ai_advisor_state_v1';

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'match' | 'favorites' | 'quiz' | 'planner' | 'prep' | 'fields' | 'settings'>('dashboard');
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);

  const [hasOnboarded, setHasOnboarded] = useState<boolean>(true);
  const [fontScale, setFontScale] = useState<number>(1.2);

  const [userSkillInput, setUserSkillInput] = useState<string>('');
  const [matchResults, setMatchResults] = useState<CareerMatchResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [completedChecklistIds, setCompletedChecklistIds] = useState<string[]>([]);
  const [plans, setPlans] = useState<LearningPlan[]>([]);
  const [lastAnalysisAt, setLastAnalysisAt] = useState<string | undefined>(undefined);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: UserPersistedState = JSON.parse(stored);
        if (Array.isArray(parsed.favorites)) setFavorites(parsed.favorites);
        if (parsed.notesByCareerId) setNotes(parsed.notesByCareerId);
        if (Array.isArray(parsed.completedChecklistItemIds)) setCompletedChecklistIds(parsed.completedChecklistItemIds);
        if (Array.isArray(parsed.plans)) setPlans(parsed.plans);
        if (parsed.lastAnalysisAt) setLastAnalysisAt(parsed.lastAnalysisAt);
        if (parsed.lastUserSkillInput) setUserSkillInput(parsed.lastUserSkillInput);
      }

      const storedOnboarding = localStorage.getItem('career_ai_has_onboarded');
      if (storedOnboarding !== null) {
        setHasOnboarded(storedOnboarding === 'true');
      }

      const storedFontScale = localStorage.getItem('career_ai_font_scale');
      if (storedFontScale) {
        setFontScale(parseFloat(storedFontScale));
      }
    } catch (e) {
      console.warn('Failed to load persisted state:', e);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      const stateToSave: UserPersistedState = {
        favorites,
        notesByCareerId: notes,
        completedChecklistItemIds: completedChecklistIds,
        plans,
        lastAnalysisAt,
        lastUserSkillInput: userSkillInput,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }, [favorites, notes, completedChecklistIds, plans, lastAnalysisAt, userSkillInput]);

  useEffect(() => {
    localStorage.setItem('career_ai_has_onboarded', hasOnboarded ? 'true' : 'false');
  }, [hasOnboarded]);

  useEffect(() => {
    localStorage.setItem('career_ai_font_scale', fontScale.toString());
  }, [fontScale]);

  // Skill Matching
  const normalize = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[,;/]/g, ' ')
      .trim();
  };

  const tokenizedSkills = (input: string) => {
    const normalized = input.toLowerCase();
    const tokens = normalized
      .split(/[\s,;/]+/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0);
    return Array.from(new Set(tokens));
  };

  const analyzeSkills = (inputOverride?: string) => {
    const rawInput = inputOverride !== undefined ? inputOverride : userSkillInput;
    const tokens = tokenizedSkills(rawInput);
    if (tokens.length === 0) {
      setMatchResults([]);
      return;
    }

    setIsAnalyzing(true);

    setTimeout(() => {
      const matches: CareerMatchResult[] = [];

      for (const career of CAREER_DATA) {
        const required = career.skills;
        const matched: string[] = [];

        for (const reqSkill of required) {
          const normReq = normalize(reqSkill);
          for (const userToken of tokens) {
            if (userToken.includes(normReq) || normReq.includes(userToken)) {
              matched.push(reqSkill);
            }
          }
        }

        const uniqueMatched = Array.from(new Set(matched));
        if (required.length === 0) continue;

        const matchPercent = Math.round((uniqueMatched.length / required.length) * 100);
        if (matchPercent <= 0) continue;

        const missing = required.filter((s) => !uniqueMatched.includes(s));

        matches.push({
          id: 'res_' + career.id,
          career,
          matchPercentage: Math.min(100, matchPercent),
          matchedSkills: uniqueMatched.sort(),
          missingSkills: missing.sort(),
        });
      }

      matches.sort((a, b) => {
        if (a.matchPercentage === b.matchPercentage) {
          return a.career.title.localeCompare(b.career.title);
        }
        return b.matchPercentage - a.matchPercentage;
      });

      const topMatches = matches.slice(0, 8);
      setMatchResults(topMatches);
      setLastAnalysisAt(new Date().toISOString());
      setIsAnalyzing(false);
    }, 300);
  };

  const clearResults = () => {
    setUserSkillInput('');
    setMatchResults([]);
  };

  // Favorites
  const toggleFavorite = (careerId: string) => {
    setFavorites((prev) =>
      prev.includes(careerId) ? prev.filter((id) => id !== careerId) : [...prev, careerId]
    );
  };

  const isFavorite = (careerId: string) => favorites.includes(careerId);

  // Notes
  const setNote = (careerId: string, text: string) => {
    setNotes((prev) => ({ ...prev, [careerId]: text }));
  };

  // Checklist
  const toggleChecklistItem = (id: string) => {
    setCompletedChecklistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isChecklistItemCompleted = (id: string) => completedChecklistIds.includes(id);

  // Plans
  const addPlan = (careerId: string, startDate: string, weeklyHours: number): LearningPlan => {
    const steps = ROADMAP_STEPS[careerId] || [];
    const allTaskTitles: string[] = [];

    steps.forEach((step) => {
      const lines = step.split('\n').map((l) => l.trim()).filter(Boolean);
      lines.forEach((line) => {
        if (line.startsWith('•')) {
          allTaskTitles.push(line.replace('•', '').trim());
        } else if (!line.startsWith('PHASE')) {
          allTaskTitles.push(line);
        }
      });
    });

    const tasksToUse = allTaskTitles.length > 0 ? allTaskTitles : [
      'Learn core fundamentals',
      'Build first small prototype',
      'Study industry tools & frameworks',
      'Deploy an end-to-end portfolio project',
      'Practice interview technical concepts'
    ];

    const weeksCount = Math.max(4, Math.min(8, Math.ceil((tasksToUse.length + 3) / 4)));
    const chunkSize = Math.max(1, Math.ceil(tasksToUse.length / weeksCount));

    const weeks = [];
    for (let i = 0; i < weeksCount; i++) {
      const start = i * chunkSize;
      const end = Math.min(tasksToUse.length, start + chunkSize);
      const chunk = tasksToUse.slice(start, end);

      weeks.push({
        id: 'week_' + (i + 1) + '_' + Math.random().toString(36).substring(2, 7),
        weekIndex: i + 1,
        focus: `Week ${i + 1}: Milestone & Implementation`,
        tasks: chunk.map((title) => ({
          id: 'task_' + Math.random().toString(36).substring(2, 9),
          title,
          isDone: false,
        })),
      });
    }

    const career = CAREER_DATA.find((c) => c.id === careerId);
    const newPlan: LearningPlan = {
      id: 'plan_' + Math.random().toString(36).substring(2, 9),
      careerId,
      title: career ? `${career.title} Mastery Plan` : 'Learning Plan',
      startDate,
      weeklyHours,
      weeks,
    };

    setPlans((prev) => [newPlan, ...prev]);
    return newPlan;
  };

  const deletePlan = (planId: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== planId));
  };

  const togglePlanTask = (planId: string, weekId: string, taskId: string) => {
    setPlans((prev) =>
      prev.map((plan) => {
        if (plan.id !== planId) return plan;
        return {
          ...plan,
          weeks: plan.weeks.map((week) => {
            if (week.id !== weekId) return week;
            return {
              ...week,
              tasks: week.tasks.map((task) => {
                if (task.id !== taskId) return task;
                return { ...task, isDone: !task.isDone };
              }),
            };
          }),
        };
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedCareerId,
        setSelectedCareerId,
        hasOnboarded,
        completeOnboarding: () => setHasOnboarded(true),
        resetOnboarding: () => setHasOnboarded(false),
        fontScale,
        setFontScale,
        userSkillInput,
        setUserSkillInput,
        matchResults,
        isAnalyzing,
        analyzeSkills,
        clearResults,
        favorites,
        toggleFavorite,
        isFavorite,
        notes,
        setNote,
        completedChecklistIds,
        toggleChecklistItem,
        isChecklistItemCompleted,
        plans,
        addPlan,
        deletePlan,
        togglePlanTask,
        lastAnalysisAt,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
