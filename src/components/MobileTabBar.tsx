'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  LayoutGrid,
  Sparkles,
  Star,
  CheckSquare,
  Calendar,
  MessageSquareQuote,
  Settings,
} from 'lucide-react';

export function MobileTabBar() {
  const { activeTab, setActiveTab, favorites, setSelectedCareerId } = useApp();

  interface TabItem {
    id: 'dashboard' | 'match' | 'favorites' | 'quiz' | 'planner' | 'prep' | 'settings';
    label: string;
    icon: any;
    badge?: string | number;
  }

  const tabs: TabItem[] = [
    { id: 'dashboard', label: 'Home', icon: LayoutGrid },
    { id: 'match', label: 'Match', icon: Sparkles },
    { id: 'favorites', label: 'Saved', icon: Star, badge: favorites.length > 0 ? favorites.length : undefined },
    { id: 'quiz', label: 'Quiz', icon: CheckSquare },
    { id: 'planner', label: 'Plan', icon: Calendar },
    { id: 'prep', label: 'Prep', icon: MessageSquareQuote },
    { id: 'settings', label: 'More', icon: Settings },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.08] bg-[#070b1a]/95 backdrop-blur-lg px-2 py-1.5 flex items-center justify-around safe-area-pb">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSelectedCareerId(null);
            }}
            className={`flex flex-col items-center justify-center py-1 px-2 relative transition-colors ${
              isActive ? 'text-blue-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {tab.badge !== undefined && (
                <span className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-blue-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
