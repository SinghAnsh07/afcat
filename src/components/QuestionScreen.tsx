import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Bookmark, 
  Flag, 
  Lightbulb, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  Zap, 
  AlertTriangle, 
  HelpCircle, 
  FileText, 
  RotateCcw,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, ConfidenceLevel, QuestionAttempt, UserProgressState } from '../types/afcat';

interface QuestionScreenProps {
  questions: Question[];
  sessionTitle: string;
  isTimed?: boolean;
  userProgress: UserProgressState;
  onRecordAttempt: (attempt: QuestionAttempt) => void;
  onToggleBookmark: (qId: string) => void;
  onSaveNote: (qId: string, note: string) => void;
  onExitSession: () => void;
}

export const QuestionScreen: React.FC<QuestionScreenProps> = ({
  questions,
  sessionTitle,
  isTimed = false,
  userProgress,
  onRecordAttempt,
  onToggleBookmark,
  onSaveNote,
  onExitSession
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | 'c' | 'd' | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel>('High');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [activeExplTab, setActiveExplTab] = useState<'logic' | 'wrong' | 'shortcut' | 'memory' | 'mistakes' | 'thinking'>('logic');
  const [timerSec, setTimerSec] = useState(0);
  const [noteText, setNoteText] = useState('');

  const currentQ = questions[currentIndex];
  const isBookmarked = currentQ ? userProgress.bookmarkedIds.includes(currentQ.id) : false;
  const existingAttempt = currentQ ? userProgress.attempts[currentQ.id] : undefined;

  // Timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSec(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync state on question change
  useEffect(() => {
    if (currentQ) {
      if (existingAttempt) {
        setSelectedOption(existingAttempt.selectedOption);
        setConfidence(existingAttempt.confidence);
        setIsSubmitted(true);
      } else {
        setSelectedOption(null);
        setConfidence('High');
        setIsSubmitted(false);
      }
      setShowHint(false);
      setNoteText(userProgress.notes[currentQ.id] || '');
    }
  }, [currentIndex, currentQ?.id]);

  // Keyboard shortcut listener (1-4 for options, Enter for submit, N for next)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (!isSubmitted) {
        if (e.key === '1' || e.key === 'a' || e.key === 'A') setSelectedOption('a');
        if (e.key === '2' || e.key === 'b' || e.key === 'B') setSelectedOption('b');
        if (e.key === '3' || e.key === 'c' || e.key === 'C') setSelectedOption('c');
        if (e.key === '4' || e.key === 'd' || e.key === 'D') setSelectedOption('d');
        if (e.key === 'Enter' && selectedOption) handleSubmitAnswer();
      } else {
        if (e.key === 'n' || e.key === 'N' || e.key === 'ArrowRight') handleNextQuestion();
        if (e.key === 'p' || e.key === 'P' || e.key === 'ArrowLeft') handlePrevQuestion();
      }
      if (e.key === 'b' || e.key === 'B') {
        if (currentQ) onToggleBookmark(currentQ.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedOption, isSubmitted, currentQ?.id]);

  if (!currentQ) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-xl font-bold text-white">Session Completed!</h2>
        <button onClick={onExitSession} className="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  const handleSubmitAnswer = () => {
    if (!selectedOption || isSubmitted) return;

    const isCorrect = selectedOption === currentQ.correctAnswer;
    setIsSubmitted(true);

    if (isCorrect) {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    }

    onRecordAttempt({
      questionId: currentQ.id,
      selectedOption,
      isCorrect,
      timeSpentSec: timerSec,
      confidence,
      timestamp: Date.now()
    });
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onExitSession();
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Session Top Bar */}
      <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <button 
            onClick={onExitSession}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-sm font-bold text-white">{sessionTitle}</h2>
            <p className="text-xs text-slate-400">Question {currentIndex + 1} of {questions.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Live Timer */}
          <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono text-cyan-400 font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTimer(timerSec)}</span>
          </div>

          {/* Bookmark Button */}
          <button 
            onClick={() => onToggleBookmark(currentQ.id)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isBookmarked 
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' 
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>

          {/* Report Button */}
          <button 
            onClick={() => alert('Question reported for review!')}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-6">
        {/* Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold px-2.5 py-0.5 rounded-lg uppercase">
              {currentQ.subject}
            </span>
            <span className="bg-slate-800 text-slate-300 text-xs font-semibold px-2.5 py-0.5 rounded-lg">
              {currentQ.topic} • {currentQ.subtopic}
            </span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg ${
              currentQ.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
              currentQ.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
              'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}>
              {currentQ.difficulty}
            </span>
          </div>

          <span className="text-xs font-mono text-slate-400">
            ID: {currentQ.id} {currentQ.isPYQ ? `(${currentQ.year})` : '(Generated)'}
          </span>
        </div>

        {/* Question Text */}
        <div className="text-base md:text-lg font-medium text-slate-100 leading-relaxed font-sans">
          {currentQ.question}
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrectOpt = currentQ.correctAnswer === opt.id;

            let optionStyle = "border-slate-800 bg-slate-900/60 hover:bg-slate-900 hover:border-slate-700 text-slate-200";

            if (isSubmitted) {
              if (isCorrectOpt) {
                optionStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-300 font-bold shadow-md shadow-emerald-500/10";
              } else if (isSelected && !isCorrectOpt) {
                optionStyle = "border-rose-500 bg-rose-500/10 text-rose-300 font-bold";
              }
            } else if (isSelected) {
              optionStyle = "border-cyan-500 bg-cyan-500/10 text-cyan-300 font-bold shadow-md shadow-cyan-500/10";
            }

            return (
              <button
                key={opt.id}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(opt.id)}
                className={`w-full p-4 rounded-2xl border text-left flex items-start gap-4 transition-all cursor-pointer ${optionStyle}`}
              >
                <div className={`w-7 h-7 rounded-xl border font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                  isSubmitted && isCorrectOpt ? 'bg-emerald-500 text-slate-950 border-emerald-400' :
                  isSubmitted && isSelected && !isCorrectOpt ? 'bg-rose-500 text-white border-rose-400' :
                  isSelected ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'border-slate-700 bg-slate-800 text-slate-400'
                }`}>
                  {opt.id.toUpperCase()}
                </div>

                <div className="flex-1 text-sm font-medium pt-0.5">
                  {opt.text}
                </div>

                {isSubmitted && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                )}
                {isSubmitted && isSelected && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-1" />
                )}
              </button>
            );
          })}
        </div>

        {/* Confidence & Actions Bar */}
        {!isSubmitted ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-800">
            {/* Confidence Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400">Confidence:</span>
              {(['High', 'Medium', 'Low'] as ConfidenceLevel[]).map(level => (
                <button
                  key={level}
                  onClick={() => setConfidence(level)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    confidence === level 
                      ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            {/* Hint & Submit Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowHint(!showHint)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" />
                <span>{showHint ? 'Hide Hint' : 'Hint / Trick'}</span>
              </button>

              <button
                disabled={!selectedOption}
                onClick={handleSubmitAnswer}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                Submit Answer [Enter]
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2">
              {selectedOption === currentQ.correctAnswer ? (
                <div className="flex items-center gap-1.5 text-emerald-400 text-sm font-bold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Correct Answer! (+25 XP)</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-rose-400 text-sm font-bold bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-xl">
                  <XCircle className="w-4 h-4" />
                  <span>Incorrect. Correct Option: {currentQ.correctAnswer.toUpperCase()}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevQuestion}
                disabled={currentIndex === 0}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                onClick={handleNextQuestion}
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs flex items-center gap-1 transition-all cursor-pointer shadow-md shadow-cyan-500/20"
              >
                <span>Next Question [N]</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Hint Box */}
        {showHint && currentQ.explanation.shortcut && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1 animate-fadeIn">
            <p className="font-bold flex items-center gap-1.5 text-amber-400">
              <Lightbulb className="w-4 h-4" />
              <span>AFCAT Shortcut Hint:</span>
            </p>
            <p>{currentQ.explanation.shortcut}</p>
          </div>
        )}
      </div>

      {/* Explanation Drawer (When Submitted) */}
      {isSubmitted && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-5 animate-fadeIn">
          {/* Explanation Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
            {[
              { id: 'logic', label: 'Correct Logic', icon: CheckCircle2 },
              { id: 'wrong', label: 'Why Wrong Options', icon: HelpCircle },
              { id: 'shortcut', label: 'Shortcut', icon: Zap },
              { id: 'memory', label: 'Memory Trick', icon: Sparkles },
              { id: 'mistakes', label: 'Common Mistake', icon: AlertTriangle },
              { id: 'thinking', label: 'Exam Thinking', icon: Lightbulb }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeExplTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveExplTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation Tab Content */}
          <div className="text-sm text-slate-200 leading-relaxed font-sans">
            {activeExplTab === 'logic' && (
              <div className="space-y-2">
                <p className="font-bold text-cyan-400 text-xs uppercase tracking-wider">Step-by-Step Derivation:</p>
                <p className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 whitespace-pre-line text-slate-200">
                  {currentQ.explanation.correctLogic}
                </p>
              </div>
            )}

            {activeExplTab === 'wrong' && (
              <div className="space-y-2">
                <p className="font-bold text-cyan-400 text-xs uppercase tracking-wider">Options Breakdown:</p>
                <div className="grid grid-cols-1 gap-2">
                  {Object.entries(currentQ.explanation.whyWrongOptions).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                      <span className="font-bold text-amber-400 uppercase">Option {key}: </span>
                      <span className="text-slate-300">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeExplTab === 'shortcut' && (
              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs space-y-1">
                <p className="font-bold text-cyan-400">⚡ AFCAT Fast Calculation / Elimination Trick:</p>
                <p>{currentQ.explanation.shortcut || 'Eliminate extreme choices by checking parity and unit digits.'}</p>
              </div>
            )}

            {activeExplTab === 'memory' && (
              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs space-y-1">
                <p className="font-bold text-purple-400">✨ Memory Trick / Mnemonic:</p>
                <p>{currentQ.explanation.memoryTrick || 'Associate keyword roots with primary IAF terminology.'}</p>
              </div>
            )}

            {activeExplTab === 'mistakes' && (
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs space-y-1">
                <p className="font-bold text-rose-400">⚠️ Common Mistake to Avoid:</p>
                <p>{currentQ.explanation.commonMistake || 'Avoid misreading negative constraints like NOT or EXCEPT.'}</p>
              </div>
            )}

            {activeExplTab === 'thinking' && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs space-y-1">
                <p className="font-bold text-emerald-400">🧠 Expected Exam Thinking Mindset:</p>
                <p>{currentQ.explanation.expectedExamThinking || 'First identify the core pattern, eliminate choices with reverse polarity, and verify.'}</p>
              </div>
            )}
          </div>

          {/* Student Discussion Notes / Scratchpad */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <label className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Personal Notes for Question #{currentQ.id}:</span>
            </label>
            <textarea
              rows={2}
              value={noteText}
              onChange={e => {
                setNoteText(e.target.value);
                onSaveNote(currentQ.id, e.target.value);
              }}
              placeholder="Type personal tricks, formulas, or reminders for this question..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>
      )}
    </div>
  );
};
