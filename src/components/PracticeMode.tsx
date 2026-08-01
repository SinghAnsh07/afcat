import React, { useState } from 'react';
import { 
  Target, 
  BookOpen, 
  Shuffle, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Bookmark, 
  XCircle, 
  Zap, 
  Infinity, 
  CheckCircle2, 
  Filter, 
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { Question, UserProgressState, SubjectType } from '../types/afcat';

interface PracticeModeProps {
  allQuestions: Question[];
  userProgress: UserProgressState;
  onStartSession: (sessionQuestions: Question[], modeTitle: string, isTimed: boolean) => void;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({ allQuestions, userProgress, onStartSession }) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectType | 'All'>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  // Helper to filter questions
  const getFilteredQuestions = (extraFilter?: (q: Question) => boolean) => {
    return allQuestions.filter(q => {
      if (selectedSubject !== 'All' && q.subject !== selectedSubject) return false;
      if (selectedYear !== 'All' && q.year !== selectedYear) return false;
      if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) return false;
      if (extraFilter && !extraFilter(q)) return false;
      return true;
    });
  };

  const handleLaunchMode = (modeKey: string, title: string, count: number, timed: boolean = false, extraFilter?: (q: Question) => boolean) => {
    let pool = getFilteredQuestions(extraFilter);
    if (pool.length === 0) pool = allQuestions; // fallback
    
    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);

    onStartSession(selected, title, timed);
  };

  const practiceModesList = [
    {
      id: 'quick_10',
      title: 'Quick 10 Sprint',
      desc: '10 questions for a fast 5-minute study session.',
      icon: Zap,
      color: 'from-amber-500/20 to-amber-600/10 text-amber-400 border-amber-500/30',
      action: () => handleLaunchMode('quick_10', 'Quick 10 Sprint', 10, true)
    },
    {
      id: 'quick_20',
      title: 'Quick 20 Practice',
      desc: '20 questions covering mixed subjects.',
      icon: Zap,
      color: 'from-cyan-500/20 to-blue-600/10 text-cyan-400 border-cyan-500/30',
      action: () => handleLaunchMode('quick_20', 'Quick 20 Practice', 20, true)
    },
    {
      id: 'quick_50',
      title: 'Quick 50 Half-Mock',
      desc: '50 questions across all subjects.',
      icon: Zap,
      color: 'from-blue-500/20 to-indigo-600/10 text-blue-400 border-blue-500/30',
      action: () => handleLaunchMode('quick_50', 'Quick 50 Half-Mock', 50, true)
    },
    {
      id: 'pyq_2025',
      title: '2025 Solved PYQ Paper',
      desc: 'Authentic previous year paper questions from 2025.',
      icon: Calendar,
      color: 'from-emerald-500/20 to-teal-600/10 text-emerald-400 border-emerald-500/30',
      action: () => handleLaunchMode('pyq_2025', 'AFCAT 2025 Solved Paper', 30, false, q => q.year === '2025')
    },
    {
      id: 'pyq_2024',
      title: '2024 Solved PYQ Paper',
      desc: 'Authentic previous year paper questions from 2024.',
      icon: Calendar,
      color: 'from-teal-500/20 to-cyan-600/10 text-teal-400 border-teal-500/30',
      action: () => handleLaunchMode('pyq_2024', 'AFCAT 2024 Solved Paper', 30, false, q => q.year === '2024')
    },
    {
      id: 'pyq_2023',
      title: '2023 Solved PYQ Paper',
      desc: 'Authentic previous year paper questions from 2023.',
      icon: Calendar,
      color: 'from-cyan-500/20 to-sky-600/10 text-cyan-400 border-cyan-500/30',
      action: () => handleLaunchMode('pyq_2023', 'AFCAT 2023 Solved Paper', 30, false, q => q.year === '2023')
    },
    {
      id: 'pyq_2022',
      title: '2022 Solved PYQ Paper',
      desc: 'Authentic previous year paper questions from 2022.',
      icon: Calendar,
      color: 'from-indigo-500/20 to-blue-600/10 text-indigo-400 border-indigo-500/30',
      action: () => handleLaunchMode('pyq_2022', 'AFCAT 2022 Solved Paper', 30, false, q => q.year === '2022')
    },
    {
      id: 'weak_topic',
      title: 'Weak Topic Practice',
      desc: 'Targets questions from topics where accuracy is < 60%.',
      icon: AlertTriangle,
      color: 'from-rose-500/20 to-red-600/10 text-rose-400 border-rose-500/30',
      action: () => handleLaunchMode('weak_topic', 'Weak Topic Target Practice', 15, false)
    },
    {
      id: 'bookmarked',
      title: 'Bookmarked Questions',
      desc: `Practice your ${userProgress.bookmarkedIds.length} saved bookmarked items.`,
      icon: Bookmark,
      color: 'from-purple-500/20 to-fuchsia-600/10 text-purple-400 border-purple-500/30',
      action: () => handleLaunchMode('bookmarked', 'Bookmarked Revision', 20, false, q => userProgress.bookmarkedIds.includes(q.id))
    },
    {
      id: 'incorrect',
      title: 'Incorrect Questions Review',
      desc: `Retry ${userProgress.incorrectIds.length} previously missed questions.`,
      icon: XCircle,
      color: 'from-rose-500/20 to-pink-600/10 text-rose-400 border-rose-500/30',
      action: () => handleLaunchMode('incorrect', 'Incorrect Questions Review', 20, false, q => userProgress.incorrectIds.includes(q.id))
    },
    {
      id: 'adaptive',
      title: 'Adaptive Smart Practice',
      desc: 'Dynamically scales difficulty up or down as you answer.',
      icon: TrendingUp,
      color: 'from-violet-500/20 to-purple-600/10 text-violet-400 border-violet-500/30',
      action: () => handleLaunchMode('adaptive', 'Adaptive Practice Engine', 20, true)
    },
    {
      id: 'marathon',
      title: 'Endless Marathon Mode',
      desc: 'Continuous question stream without timer until you stop.',
      icon: Infinity,
      color: 'from-cyan-500/20 to-emerald-600/10 text-cyan-300 border-cyan-500/30',
      action: () => handleLaunchMode('marathon', 'Endless AFCAT Marathon', 100, false)
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 font-['Outfit']">
            <Target className="w-6 h-6 text-cyan-400" />
            <span>AFCAT Practice Modes</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Choose from 18 specialized practice modes tailored to your study schedule and weak areas.
          </p>
        </div>

        {/* Global Quick Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Subject Filter */}
          <select 
            value={selectedSubject} 
            onChange={e => setSelectedSubject(e.target.value as any)}
            className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-cyan-500 cursor-pointer"
          >
            <option value="All">All Subjects</option>
            <option value="English">English</option>
            <option value="Numerical Ability">Numerical Ability</option>
            <option value="Reasoning">Reasoning</option>
            <option value="Military Aptitude">Military Aptitude</option>
            <option value="General Awareness">General Awareness</option>
          </select>

          {/* Difficulty Filter */}
          <select 
            value={selectedDifficulty} 
            onChange={e => setSelectedDifficulty(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-cyan-500 cursor-pointer"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Practice Modes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {practiceModesList.map((mode) => {
          const Icon = mode.icon;

          return (
            <div 
              key={mode.id}
              onClick={mode.action}
              className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800 cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${mode.color} border flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-cyan-400 transition-colors">
                    {mode.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {mode.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <span className="text-[11px] font-bold text-slate-400">
                  {getFilteredQuestions().length} Qs Available
                </span>
                <span className="text-xs font-bold text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Start Mode</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subject Wise Topic Drills */}
      <div className="space-y-4 pt-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <span>Subject Topic Drills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { subject: 'English', topics: 'Synonyms, Antonyms, Idioms, Errors', count: 88, color: 'text-sky-400' },
            { subject: 'Numerical Ability', topics: 'Speed, Time & Work, Profit/Loss, CI/SI', count: 97, color: 'text-amber-400' },
            { subject: 'Reasoning', topics: 'Coding, Blood Relations, Series, Direction', count: 31, color: 'text-purple-400' },
            { subject: 'General Awareness', topics: 'Defence Systems, Polity, History, Science', count: 230, color: 'text-emerald-400' }
          ].map((subj, idx) => (
            <div 
              key={idx}
              onClick={() => handleLaunchMode(`subj_${idx}`, `${subj.subject} Topic Drill`, 25, false, q => q.subject === subj.subject)}
              className="glass-panel glass-panel-hover p-4 rounded-2xl border border-slate-800 cursor-pointer space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-extrabold uppercase tracking-wider ${subj.color}`}>
                  {subj.subject}
                </span>
                <span className="text-[10px] font-bold bg-slate-800 px-2 py-0.5 rounded text-slate-400">
                  {subj.count} Qs
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium">{subj.topics}</p>
              <div className="text-[11px] font-bold text-cyan-400 flex items-center gap-1 pt-1">
                <span>Start Subject Drill</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
