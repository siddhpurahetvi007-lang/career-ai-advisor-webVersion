'use client';

import React from 'react';

export function GalaxyBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#070b1a]">
      {/* Radial ambient glow orbs */}
      <div 
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full blur-[140px] opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, rgba(37, 99, 235, 0.1) 70%, transparent 100%)'
        }}
      />
      <div 
        className="absolute top-[40%] -right-[15%] w-[55vw] h-[55vw] rounded-full blur-[160px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(99, 102, 241, 0.1) 70%, transparent 100%)'
        }}
      />
      <div 
        className="absolute -bottom-[20%] left-[25%] w-[50vw] h-[50vw] rounded-full blur-[150px] opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, rgba(20, 184, 166, 0.1) 70%, transparent 100%)'
        }}
      />

      {/* Subtle star particle overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
}
