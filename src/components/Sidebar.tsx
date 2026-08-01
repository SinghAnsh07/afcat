import React from 'react';
import { 
  Target, 
  FileCheck2, 
  Search,
  Zap
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const navItems = [
    { id: 'practice', label: 'MCQ Practice', icon: Target, badge: '720+ Qs' },
    { id: 'mocks', label: 'Full Mock Tests', icon: FileCheck2, badge: '10 Mocks' },
    { id: 'search', label: 'Search & Filters', icon: Search }
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0 hidden md:flex min-h-[calc(100vh-61px)]">
      <div className="space-y-1">
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2">Main Navigation</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isActive 
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span className="font-bold">{item.label}</span>
              </div>

              {item.badge && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
          <Zap className="w-4 h-4" />
          <span>AFCAT 2026 Ready</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Practice 720+ authentic PYQs & 10 timed full length mock exams.
        </p>
      </div>
    </aside>
  );
};
