'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Navbar } from './Navbar';
import { MobileTabBar } from './MobileTabBar';
import { GalaxyBackground } from './GalaxyBackground';
import { OnboardingModal } from './OnboardingModal';
import { CareerDetailModal } from './CareerDetailModal';
import { DashboardScreen } from './DashboardScreen';
import { MatchScreen } from './MatchScreen';
import { FavoritesScreen } from './FavoritesScreen';
import { QuizScreen } from './QuizScreen';
import { PlannerScreen } from './PlannerScreen';
import { InterviewPrepScreen } from './InterviewPrepScreen';
import { EngineeringFieldsScreen } from './EngineeringFieldsScreen';
import { SettingsScreen } from './SettingsScreen';

export function MainAppContent() {
  const { activeTab, fontScale } = useApp();

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        fontSize: `${fontScale}rem`,
      }}
    >
      <GalaxyBackground />
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12">
        {activeTab === 'dashboard' && <DashboardScreen />}
        {activeTab === 'match' && <MatchScreen />}
        {activeTab === 'favorites' && <FavoritesScreen />}
        {activeTab === 'quiz' && <QuizScreen />}
        {activeTab === 'planner' && <PlannerScreen />}
        {activeTab === 'prep' && <InterviewPrepScreen />}
        {activeTab === 'fields' && <EngineeringFieldsScreen />}
        {activeTab === 'settings' && <SettingsScreen />}
      </main>

      <MobileTabBar />
      <OnboardingModal />
      <CareerDetailModal />
    </div>
  );
}
