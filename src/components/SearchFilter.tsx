import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Calendar, 
  Bookmark, 
  CheckCircle2, 
  XCircle, 
  Play, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Question, UserProgressState, SubjectType, DifficultyType } from '../types/afcat';

interface SearchFilterProps {
  allQuestions: Question[];
  userProgress: UserProgressState;
  onStartSession: (sessionQuestions: Question[], modeTitle: string, isTimed: boolean) => void;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
  allQuestions,
  userProgress,
  onStartSession
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedDiff, setSelectedDiff] = useState<string>('All');
  const [pyqOnly, setPyqOnly] = useState<boolean>(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState<boolean>(false);
  const [incorrectOnly, setIncorrectOnly] = useState<boolean>(false);

  const filteredQuestions = allQuestions.filter(q => {
    // Text search matching
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchText = (
        q.question + ' ' + 
        q.topic + ' ' + 
        q.subtopic + ' ' + 
        q.explanation.correctLogic + ' ' + 
        q.tags.join(' ')
      ).toLowerCase();
      if (!matchText.includes(term)) return false;
    }

    if (selectedSubject !== 'All' && q.subject !== selectedSubject) return false;
    if (selectedYear !== 'All' && q.year !== selectedYear) return false;
    if (selectedDiff !== 'All' && q.difficulty !== selectedDiff) return false;
    if (pyqOnly && !q.isPYQ) return false;
    if (bookmarkedOnly && !userProgress.bookmarkedIds.includes(q.id)) return false;
    if (incorrectOnly && !userProgress.incorrectIds.includes(q.id)) return false;

    return true;
  });

  const handleLaunchFilteredSession = () => {
    if (filteredQuestions.length === 0) return;
    onStartSession(filteredQuestions.slice(0, 30), `Search Results Practice (${filteredQuestions.length} Qs)`, false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 font-['Outfit']">
          <Search className="w-6 h-6 text-cyan-400" />
          <span>Global Search & Filter Engine</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Search across 720+ AFCAT questions, topics, shortcuts, and explanations with instant multi-faceted filters.
        </p>
      </div>

      {/* Main Search Bar Input */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search by keyword, e.g. 'INS Vikrant', 'Speed Time Distance', 'Ubiquitous', 'Article 32'..."
          className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none shadow-inner transition-all"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')}
            className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {/* Filter Options Grid */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span>Filter Options</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Subject Filter */}
          <div>
            <label className="text-[11px] font-bold text-slate-400 block mb-1">Subject</label>
            <select
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl p-2.5 outline-none focus:border-cyan-500"
            >
              <option value="All">All Subjects</option>
              <option value="English">English</option>
              <option value="Numerical Ability">Numerical Ability</option>
              <option value="Reasoning">Reasoning</option>
              <option value="Military Aptitude">Military Aptitude</option>
              <option value="General Awareness">General Awareness</option>
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="text-[11px] font-bold text-slate-400 block mb-1">Year / Source</label>
            <select
              value={selectedYear}
              onChange={e => setSelectedYear(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl p-2.5 outline-none focus:border-cyan-500"
            >
              <option value="All">All Years</option>
              <option value="2025">2025 PYQ</option>
              <option value="2024">2024 PYQ</option>
              <option value="2023">2023 PYQ</option>
              <option value="2022">2022 PYQ</option>
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="text-[11px] font-bold text-slate-400 block mb-1">Difficulty</label>
            <select
              value={selectedDiff}
              onChange={e => setSelectedDiff(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl p-2.5 outline-none focus:border-cyan-500"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Toggle Switches */}
          <div className="flex flex-col justify-end space-y-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
              <input 
                type="checkbox" 
                checked={pyqOnly} 
                onChange={e => setPyqOnly(e.target.checked)}
                className="rounded accent-cyan-500"
              />
              <span>Real PYQ Only</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
              <input 
                type="checkbox" 
                checked={bookmarkedOnly} 
                onChange={e => setBookmarkedOnly(e.target.checked)}
                className="rounded accent-purple-500"
              />
              <span>Bookmarked Only ({userProgress.bookmarkedIds.length})</span>
            </label>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-300">
          Found <span className="text-cyan-400 font-extrabold">{filteredQuestions.length}</span> matching questions
        </p>

        {filteredQuestions.length > 0 && (
          <button
            onClick={handleLaunchFilteredSession}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Practice These {Math.min(30, filteredQuestions.length)} Qs</span>
          </button>
        )}
      </div>

      {/* Results List */}
      <div className="space-y-3">
        {filteredQuestions.slice(0, 50).map(q => (
          <div 
            key={q.id}
            onClick={() => onStartSession([q], `Question ${q.id}`, false)}
            className="glass-panel glass-panel-hover p-4 rounded-2xl border border-slate-800 space-y-2 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded">
                  {q.subject}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {q.topic} • {q.subtopic}
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">ID: {q.id} ({q.year})</span>
            </div>

            <p className="text-sm font-medium text-slate-200 line-clamp-2">{q.question}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
