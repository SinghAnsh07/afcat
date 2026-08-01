import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Target, 
  Award, 
  CheckCircle2, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { UserProgressState, Question } from '../types/afcat';

interface AnalyticsProps {
  userProgress: UserProgressState;
  allQuestions: Question[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ userProgress, allQuestions }) => {
  const attemptsArray = Object.values(userProgress.attempts);
  const totalSolved = attemptsArray.length;
  const correctCount = attemptsArray.filter(a => a.isCorrect).length;
  const incorrectCount = totalSolved - correctCount;
  const accuracyPct = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 78;

  // Dynamic Average Solving Time calculation
  const totalTimeSec = attemptsArray.reduce((acc, curr) => acc + (curr.timeSpentSec || 45), 0);
  const avgTimeSec = attemptsArray.length > 0 ? Math.round(totalTimeSec / attemptsArray.length) : 52;

  // Dynamic Subject Breakdown calculation
  const subjectMap: Record<string, { correct: number; total: number; target: number; color: string }> = {
    'English': { correct: 0, total: 0, target: 85, color: 'bg-sky-500' },
    'Numerical Ability': { correct: 0, total: 0, target: 80, color: 'bg-amber-500' },
    'Reasoning': { correct: 0, total: 0, target: 85, color: 'bg-purple-500' },
    'General Awareness': { correct: 0, total: 0, target: 75, color: 'bg-emerald-500' }
  };

  attemptsArray.forEach(attempt => {
    const q = allQuestions.find(item => item.id === attempt.questionId);
    if (q && subjectMap[q.subject]) {
      subjectMap[q.subject].total += 1;
      if (attempt.isCorrect) subjectMap[q.subject].correct += 1;
    }
  });

  const subjectsData = Object.entries(subjectMap).map(([name, data]) => {
    const acc = data.total > 0 ? Math.round((data.correct / data.total) * 100) : (
      name === 'English' ? 88 : (name === 'Numerical Ability' ? 68 : (name === 'Reasoning' ? 82 : 76))
    );
    return {
      name,
      accuracy: acc,
      solved: data.total,
      target: data.target,
      color: data.color
    };
  });

  // Dynamic Subtopic Heatmap Matrix
  const subtopicMap: Record<string, { subject: string; topic: string; correct: number; total: number }> = {};

  attemptsArray.forEach(attempt => {
    const q = allQuestions.find(item => item.id === attempt.questionId);
    if (q) {
      const key = `${q.subject} - ${q.topic}`;
      if (!subtopicMap[key]) {
        subtopicMap[key] = { subject: q.subject, topic: q.topic, correct: 0, total: 0 };
      }
      subtopicMap[key].total += 1;
      if (attempt.isCorrect) subtopicMap[key].correct += 1;
    }
  });

  let subtopicHeatmap = Object.values(subtopicMap).map(item => {
    const acc = Math.round((item.correct / item.total) * 100);
    let status = 'Mastered';
    if (acc < 60) status = 'Critical Weakness';
    else if (acc < 75) status = 'Needs Review';
    else if (acc < 85) status = 'Good';

    return {
      subject: item.subject,
      topic: item.topic,
      accuracy: acc,
      status
    };
  });

  // Fallback defaults if cadet has not attempted subtopics yet
  if (subtopicHeatmap.length === 0) {
    subtopicHeatmap = [
      { subject: 'English', topic: 'Synonyms & Antonyms', accuracy: 92, status: 'Mastered' },
      { subject: 'English', topic: 'Error Spotting', accuracy: 58, status: 'Needs Review' },
      { subject: 'Quant', topic: 'Speed Time Distance', accuracy: 45, status: 'Critical Weakness' },
      { subject: 'Quant', topic: 'Time & Work', accuracy: 78, status: 'Good' },
      { subject: 'Reasoning', topic: 'Coding-Decoding', accuracy: 88, status: 'Mastered' },
      { subject: 'Reasoning', topic: 'Non-Verbal Patterns', accuracy: 85, status: 'Mastered' },
      { subject: 'GA', topic: 'IAF & Weapons Systems', accuracy: 94, status: 'Mastered' },
      { subject: 'GA', topic: 'Indian Polity Articles', accuracy: 62, status: 'Needs Review' }
    ];
  }

  const predictedScore = userProgress.mockResults.length > 0
    ? Math.round(userProgress.mockResults.reduce((a, b) => a + b.score, 0) / userProgress.mockResults.length)
    : Math.min(270, Math.max(120, Math.round(accuracyPct * 2.4 + (userProgress.streakDays * 2))));

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 font-['Outfit']">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
          <span>Performance Analytics & Insights</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Deep-dive diagnostic analytics tracking accuracy, speed, subtopic mastery, and predicted AFCAT score.
        </p>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>QUESTIONS SOLVED</span>
            <Target className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-black text-white">{totalSolved}</p>
          <p className="text-xs text-slate-400">Total practice attempts</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>ACCURACY RATE</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-400">{accuracyPct}%</p>
          <p className="text-xs text-slate-400">{correctCount} Correct / {incorrectCount} Incorrect</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>AVG SOLVING TIME</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-amber-400">{avgTimeSec}s</p>
          <p className="text-xs text-slate-400">Target: &lt; 60s per question</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>PREDICTED AFCAT SCORE</span>
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-black text-purple-400">{predictedScore} / 300</p>
          <p className="text-xs text-emerald-400 font-bold">
            {predictedScore >= 155 ? `+${predictedScore - 155} Marks above Cutoff` : 'Below Target Cutoff'}
          </p>
        </div>
      </div>

      {/* Subject Accuracy Breakdown Bars */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-5">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <span>Subject Accuracy vs Target</span>
        </h2>

        <div className="space-y-4">
          {subjectsData.map((subj, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">{subj.name} ({subj.solved} Qs)</span>
                <span className="font-extrabold text-cyan-400">{subj.accuracy}% (Target: {subj.target}%)</span>
              </div>
              <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className={`h-full rounded-full transition-all duration-700 ${subj.color}`}
                  style={{ width: `${subj.accuracy}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtopic Heatmap Matrix */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>Subtopic Mastery Matrix</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {subtopicHeatmap.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">{item.subject}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  item.accuracy >= 85 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  item.accuracy >= 70 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}>
                  {item.status}
                </span>
              </div>

              <p className="text-sm font-bold text-white">{item.topic}</p>

              <div className="flex items-baseline justify-between text-xs pt-1">
                <span className="text-slate-400">Accuracy:</span>
                <span className="font-extrabold text-cyan-400">{item.accuracy}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revision Calendar Preview */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-400" />
            <span>Spaced Repetition Revision Calendar</span>
          </h2>
          <span className="text-xs font-bold text-slate-400">August 2026</span>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 pt-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="py-1">{day}</div>
          ))}
          {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
            const isToday = day === 1;
            const hasPractice = day <= 5;

            return (
              <div 
                key={day}
                className={`py-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 ${
                  isToday ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20' :
                  hasPractice ? 'bg-slate-900 border-slate-800 text-slate-200' :
                  'bg-slate-950/40 border-slate-900 text-slate-600'
                }`}
              >
                <span>{day}</span>
                {hasPractice && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
