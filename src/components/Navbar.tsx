import React from 'react';
import { Shield, Search, Target, FileCheck2 } from 'lucide-react';
import { UserProgressState } from '../types/afcat';

interface NavbarProps {
  userProgress: UserProgressState;
  onNavigate: (tab: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ userProgress, onNavigate, onOpenSearch }) => {
  const totalSolved = Object.keys(userProgress.attempts).length;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md px-4 lg:px-8 py-3 flex items-center justify-between">
      {/* Brand & Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('practice')}>
        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <span className="font-extrabold text-base tracking-tight text-white font-['Outfit']">
            AFCAT PREP ENGINE
          </span>
          <p className="text-[11px] text-slate-400 font-medium">MCQs Practice & Full Mock Exams</p>
        </div>
      </div>

      {/* Global Search Bar */}
      <button 
        onClick={onOpenSearch}
        className="hidden sm:flex items-center gap-3 bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-4 py-2 text-xs text-slate-400 transition-all w-64 lg:w-80 cursor-pointer"
      >
        <Search className="w-4 h-4 text-cyan-400" />
        <span className="flex-1 text-left">Search 720+ MCQs & Topics...</span>
        <kbd className="bg-slate-800 text-slate-400 text-[10px] font-mono px-1.5 py-0.5 rounded border border-slate-700">Ctrl K</kbd>
      </button>

      {/* Simplified Header Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('practice')}
          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer"
        >
          <Target className="w-3.5 h-3.5 text-cyan-400" />
          <span>MCQs ({totalSolved} Solved)</span>
        </button>

        <button
          onClick={() => onNavigate('mocks')}
          className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-md shadow-cyan-500/20"
        >
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>10 Mock Tests</span>
        </button>
      </div>
    </header>
  );
};
