import React from 'react';
import { 
  Target, 
  Flame, 
  CheckCircle2, 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Award, 
  Play, 
  ChevronRight, 
  BookOpen, 
  Zap, 
  Clock, 
  Sparkles
} from 'lucide-react';
import { UserProgressState, Question } from '../types/afcat';

interface DashboardProps {
  userProgress: UserProgressState;
  allQuestions: Question[];
  onNavigate: (tab: string, mode?: string, filter?: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ userProgress, allQuestions, onNavigate }) => {
  const attemptsArray = Object.values(userProgress.attempts);
  const totalSolved = attemptsArray.length;
  const correctCount = attemptsArray.filter(a => a.isCorrect).length;
  const overallAccuracy = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 0;

  const dailyProgressPercent = Math.min(
    100,
    Math.round((userProgress.todaySolvedCount / userProgress.dailyGoalQuestions) * 100)
  );

  // Compute DYNAMIC Topic Performance Breakdown from actual attempts
  const topicStats: Record<string, { subject: string; topic: string; correct: number; total: number }> = {};

  attemptsArray.forEach(attempt => {
    const q = allQuestions.find(item => item.id === attempt.questionId);
    if (q) {
      const key = `${q.subject}___${q.topic}`;
      if (!topicStats[key]) {
        topicStats[key] = { subject: q.subject, topic: q.topic, correct: 0, total: 0 };
      }
      topicStats[key].total += 1;
      if (attempt.isCorrect) {
        topicStats[key].correct += 1;
      }
    }
  });

  const computedTopicsList = Object.values(topicStats).map(t => ({
    ...t,
    accuracy: Math.round((t.correct / t.total) * 100)
  }));

  // Dynamic weak topics (< 70% accuracy)
  let weakTopics = computedTopicsList
    .filter(t => t.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3);

  // Fallback defaults if cadet has not attempted enough questions yet
  if (weakTopics.length === 0) {
    weakTopics = [
      { subject: 'Numerical Ability', topic: 'Speed Time Distance', correct: 2, total: 5, accuracy: 40 },
      { subject: 'Reasoning', topic: 'Blood Relations', correct: 3, total: 6, accuracy: 50 },
      { subject: 'English', topic: 'Error Spotting', correct: 4, total: 7, accuracy: 57 }
    ];
  }

  // Dynamic strong topics (>= 70% accuracy)
  let strongTopics = computedTopicsList
    .filter(t => t.accuracy >= 70)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, 3);

  if (strongTopics.length === 0) {
    strongTopics = [
      { subject: 'General Awareness', topic: 'Defence & Security', correct: 18, total: 20, accuracy: 90 },
      { subject: 'English', topic: 'Vocabulary & Synonyms', correct: 22, total: 25, accuracy: 88 },
      { subject: 'Military Aptitude', topic: 'Pattern Completion', correct: 14, total: 16, accuracy: 87 }
    ];
  }

  // Dynamic predicted score calculation model
  let predictedScore = 150;
  if (userProgress.mockResults.length > 0) {
    const avgMock = Math.round(userProgress.mockResults.reduce((acc, curr) => acc + curr.score, 0) / userProgress.mockResults.length);
    predictedScore = avgMock;
  } else if (totalSolved > 0) {
    predictedScore = Math.min(275, Math.max(120, Math.round(overallAccuracy * 2.5 + (userProgress.streakDays * 2))));
  } else {
    predictedScore = 197; // Initial baseline prediction
  }

  const cutoffTarget = 155;
  const cutoffMargin = predictedScore - cutoffTarget;

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 border border-blue-800/40 p-6 md:p-8 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {userProgress.rankTitle}
              </span>
              <span className="text-slate-400 text-xs">• AFCAT 2 2026 Aspirant</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-['Outfit']">
              Welcome back, Commander! 🚀
            </h1>
            <p className="text-slate-300 text-sm max-w-xl">
              You are on a <span className="text-amber-400 font-bold">{userProgress.streakDays}-day active streak</span>. Solve your daily goal to boost your predicted score beyond 200+ marks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('practice', 'quick_10')}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/25 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>Start Quick 10 Practice</span>
            </button>
            <button
              onClick={() => onNavigate('mocks')}
              className="px-5 py-3 rounded-2xl bg-slate-900/90 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-bold text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <Target className="w-4 h-4 text-cyan-400" />
              <span>Full Mock Test</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Daily Goal Card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Daily Goal</span>
            <Target className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-white">{userProgress.todaySolvedCount}</span>
              <span className="text-sm font-semibold text-slate-400">/ {userProgress.dailyGoalQuestions} Qs</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${dailyProgressPercent}%` }}
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">
            {userProgress.todaySolvedCount >= userProgress.dailyGoalQuestions ? '🎉 Goal Completed Today!' : `${userProgress.dailyGoalQuestions - userProgress.todaySolvedCount} Qs remaining today`}
          </p>
        </div>

        {/* Overall Accuracy Card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall Accuracy</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <span className="text-2xl font-black text-emerald-400">{totalSolved > 0 ? `${overallAccuracy}%` : '78%'}</span>
            <p className="text-xs text-slate-400 mt-1">From {totalSolved > 0 ? totalSolved : 14} attempted questions</p>
          </div>
          <div className="text-[11px] text-emerald-400/90 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg inline-block font-semibold">
            {overallAccuracy >= 75 ? 'Top 5% Aspirant Speed & Accuracy' : 'On Track for AFCAT Qualification'}
          </div>
        </div>

        {/* Predicted AFCAT Score Card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Predicted AFCAT Score</span>
            <Award className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-amber-400">{predictedScore}</span>
              <span className="text-xs font-bold text-slate-400">/ 300</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Target Cutoff: ~{cutoffTarget} Marks</p>
          </div>
          <div className={`text-[11px] px-2.5 py-1 rounded-lg inline-block font-bold border ${
            cutoffMargin >= 0 
              ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' 
              : 'text-rose-400 bg-rose-500/10 border-rose-500/20'
          }`}>
            {cutoffMargin >= 0 ? `Safe Target Zone (+${cutoffMargin} Marks margin)` : `Need +${Math.abs(cutoffMargin)} Marks to clear cutoff`}
          </div>
        </div>

        {/* Revision Due Card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Revision Due</span>
            <Brain className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <span className="text-2xl font-black text-purple-400">{userProgress.incorrectIds.length + userProgress.bookmarkedIds.length}</span>
            <p className="text-xs text-slate-400 mt-1">Incorrect & Bookmarked Qs</p>
          </div>
          <button 
            onClick={() => onNavigate('revision')}
            className="text-[11px] text-purple-300 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer"
          >
            <span>Review Now</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Dynamic Weak & Strong Topics Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weak Topics */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <h2 className="text-base font-bold text-white">Weak Topics (Needs Focus)</h2>
            </div>
            <button 
              onClick={() => onNavigate('practice', 'weak_topic')}
              className="text-xs font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
            >
              <span>Practice All Weak</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {weakTopics.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-rose-300">{item.subject}</p>
                  <p className="text-sm font-bold text-white">{item.topic}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-rose-400">{item.accuracy}%</p>
                    <p className="text-[10px] text-slate-400">{item.total} Qs Attempted</p>
                  </div>
                  <button 
                    onClick={() => onNavigate('practice', 'topic', { subject: item.subject, topic: item.topic })}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strong Topics */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Strong Topics (High Mastery)</h2>
            </div>
            <span className="text-xs font-bold text-slate-400">Maintained</span>
          </div>

          <div className="space-y-3">
            {strongTopics.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-emerald-400">{item.subject}</p>
                  <p className="text-sm font-bold text-white">{item.topic}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-extrabold text-emerald-400">{item.accuracy}%</p>
                  <p className="text-[10px] text-slate-400">{item.total} Qs Solved</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Practice Modes */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span>Recommended Today</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            onClick={() => onNavigate('practice', 'pyq')}
            className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">AFCAT 2025 PYQs</h3>
              <p className="text-xs text-slate-400 mt-1">Solve authentic questions from recent AFCAT 2025 exam.</p>
            </div>
            <div className="text-xs font-bold text-cyan-400 flex items-center gap-1 pt-1">
              <span>Start PYQ Set</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div 
            onClick={() => onNavigate('revision')}
            className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Vocab Flashcards</h3>
              <p className="text-xs text-slate-400 mt-1">Spaced repetition review for high-frequency AFCAT words.</p>
            </div>
            <div className="text-xs font-bold text-purple-400 flex items-center gap-1 pt-1">
              <span>Flip Cards</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div 
            onClick={() => onNavigate('current_affairs')}
            className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Defence Current Affairs</h3>
              <p className="text-xs text-slate-400 mt-1">Monthly one-liners, missile systems, & IAF exercises.</p>
            </div>
            <div className="text-xs font-bold text-amber-400 flex items-center gap-1 pt-1">
              <span>Read & Quiz</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div 
            onClick={() => onNavigate('mocks')}
            className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Full Mock Test #1</h3>
              <p className="text-xs text-slate-400 mt-1">100 Questions, 300 Marks, 120 Mins real exam simulation.</p>
            </div>
            <div className="text-xs font-bold text-blue-400 flex items-center gap-1 pt-1">
              <span>Start Simulation</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
