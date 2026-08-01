import React, { useState } from 'react';
import { 
  Globe2, 
  Shield, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  Bookmark,
  Award,
  Zap
} from 'lucide-react';
import { CurrentAffairsItem } from '../types/afcat';

interface CurrentAffairsProps {
  currentAffairs: CurrentAffairsItem[];
}

export const CurrentAffairs: React.FC<CurrentAffairsProps> = ({ currentAffairs }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [quizAttempts, setQuizAttempts] = useState<Record<string, 'a' | 'b' | 'c' | 'd'>>({});

  const categories = ['All', 'Defence', 'Space', 'Science', 'National', 'International', 'Sports', 'Awards'];
  const months = ['All', 'August 2026', 'July 2026', 'June 2026'];

  const filtered = currentAffairs.filter(item => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (selectedMonth !== 'All' && item.month !== selectedMonth) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 font-['Outfit']">
            <Globe2 className="w-6 h-6 text-cyan-400" />
            <span>AFCAT Current Affairs & Defence News</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Curated monthly defence news, ISRO space missions, military exercises, and one-liners with attached AFCAT MCQs.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.slice(0, 5).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Current Affairs Cards Feed */}
      <div className="space-y-6">
        {filtered.map(item => {
          const userAns = quizAttempts[item.id];
          const isCorrect = userAns === item.mcq.correctAnswer;

          return (
            <div key={item.id} className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-5">
              {/* Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold px-2.5 py-0.5 rounded-lg uppercase">
                    {item.category}
                  </span>
                  <span className="bg-slate-800 text-slate-300 text-xs font-semibold px-2.5 py-0.5 rounded-lg">
                    {item.month}
                  </span>
                </div>

                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold px-2.5 py-0.5 rounded-lg">
                  {item.afcatImportance} AFCAT Priority
                </span>
              </div>

              {/* Title & Summary */}
              <div>
                <h2 className="text-xl font-bold text-white font-['Outfit']">{item.title}</h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{item.summary}</p>
              </div>

              {/* One-Liner Box */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider">Exam One-Liner Fact</span>
                  <p className="text-xs font-semibold text-slate-200 mt-0.5">{item.oneLiner}</p>
                </div>
              </div>

              {/* Attached AFCAT MCQ */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
                <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider">AFCAT Exam MCQ Check:</p>
                <p className="text-sm font-medium text-white">{item.mcq.question}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.mcq.options.map((optText, idx) => {
                    const optId = ['a', 'b', 'c', 'd'][idx] as 'a' | 'b' | 'c' | 'd';
                    const isSelected = userAns === optId;
                    const isCorrectOpt = item.mcq.correctAnswer === optId;

                    let optStyle = "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800";
                    if (userAns) {
                      if (isCorrectOpt) optStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold";
                      else if (isSelected) optStyle = "bg-rose-500/20 border-rose-500 text-rose-300 font-bold";
                    }

                    return (
                      <button
                        key={optId}
                        disabled={!!userAns}
                        onClick={() => setQuizAttempts(prev => ({ ...prev, [item.id]: optId }))}
                        className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer ${optStyle}`}
                      >
                        <span className="font-bold uppercase mr-2">{optId}.</span>
                        <span>{optText}</span>
                      </button>
                    );
                  })}
                </div>

                {userAns && (
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 mt-2">
                    <span className="font-bold text-emerald-400">Explanation: </span>
                    {item.mcq.explanation}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
