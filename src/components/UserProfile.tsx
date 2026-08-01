import React from 'react';
import { 
  User, 
  Award, 
  Flame, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles,
  Zap,
  BookOpen
} from 'lucide-react';
import { UserProgressState } from '../types/afcat';
import { getRankForXp, OFFICER_RANKS } from '../services/storage';

interface UserProfileProps {
  userProgress: UserProgressState;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userProgress }) => {
  const currentRank = getRankForXp(userProgress.xp);
  const nextRank = OFFICER_RANKS.find(r => r.level === currentRank.level + 1) || currentRank;

  const currentXpBase = currentRank.minXp;
  const nextXpBase = nextRank.minXp;
  const xpNeeded = Math.max(1, nextXpBase - currentXpBase);
  const xpEarnedInLevel = userProgress.xp - currentXpBase;
  const levelProgressPct = Math.min(100, Math.round((xpEarnedInLevel / xpNeeded) * 100));

  const badges = [
    { id: 'b1', title: 'Vocab Wizard', desc: 'Solved 20+ English vocabulary questions.', icon: '📚', unlocked: true },
    { id: 'b2', title: 'Quant Specialist', desc: 'Achieved >75% accuracy in Numerical Ability.', icon: '⚡', unlocked: true },
    { id: 'b3', title: 'Streak Warrior', desc: 'Maintained a 5-day active study streak.', icon: '🔥', unlocked: true },
    { id: 'b4', title: 'Mock Exam Simulator', desc: 'Completed a full 100-question AFCAT Mock.', icon: '🎯', unlocked: userProgress.mockResults.length > 0 },
    { id: 'b5', title: 'Defence Expert', desc: 'Mastered IAF weapons systems & commands.', icon: '🛡️', unlocked: true },
    { id: 'b6', title: 'Air Chief Marshal', desc: 'Reach Level 10 Air Chief Marshal rank.', icon: '👑', unlocked: false }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Profile Header Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-cyan-500 to-blue-600 border-2 border-cyan-400/50 flex items-center justify-center text-white font-black text-3xl shadow-xl shadow-cyan-500/20">
            {userProgress.rankTitle.charAt(0)}
          </div>

          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold px-3 py-0.5 rounded-full uppercase">
                Level {userProgress.level} Officer
              </span>
              <span className="text-xs text-slate-400">• IAF Air Cadets Division</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white font-['Outfit']">
              {userProgress.rankTitle}
            </h1>
            <p className="text-xs text-slate-400">Total Score Points: <strong className="text-cyan-400 font-bold">{userProgress.xp} XP</strong></p>
          </div>
        </div>

        {/* Level Progression Bar */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-300">Progress to {nextRank.title} (Level {nextRank.level})</span>
            <span className="text-cyan-400">{xpEarnedInLevel} / {xpNeeded} XP ({levelProgressPct}%)</span>
          </div>
          <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div 
              className="bg-gradient-to-r from-cyan-500 via-blue-500 to-amber-400 h-full rounded-full transition-all duration-700" 
              style={{ width: `${levelProgressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Badges & Achievements Gallery */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Officer Badges & Achievements</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map(badge => (
            <div 
              key={badge.id}
              className={`p-5 rounded-2xl border flex items-start gap-4 transition-all ${
                badge.unlocked 
                  ? 'glass-panel border-slate-800' 
                  : 'bg-slate-950/40 border-slate-900 opacity-60'
              }`}
            >
              <div className="text-3xl p-3 rounded-2xl bg-slate-900 border border-slate-800 shrink-0">
                {badge.icon}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-white text-sm">{badge.title}</h3>
                  {badge.unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{badge.desc}</p>
                <span className={`text-[10px] font-bold inline-block pt-1 ${badge.unlocked ? 'text-amber-400' : 'text-slate-600'}`}>
                  {badge.unlocked ? 'UNLOCKED' : 'LOCKED'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
