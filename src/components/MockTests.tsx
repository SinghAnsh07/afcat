import React, { useState, useEffect } from 'react';
import { 
  FileCheck2, 
  Clock, 
  Target, 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  TrendingUp, 
  Play,
  Sparkles
} from 'lucide-react';
import { MockTestBlueprint, Question, UserProgressState, MockTestResult, QuestionAttempt } from '../types/afcat';

interface MockTestsProps {
  mockBlueprints: MockTestBlueprint[];
  allQuestions: Question[];
  userProgress: UserProgressState;
  onSaveMockResult: (result: MockTestResult) => void;
}

export const MockTests: React.FC<MockTestsProps> = ({
  mockBlueprints,
  allQuestions,
  userProgress,
  onSaveMockResult
}) => {
  const [selectedMock, setSelectedMock] = useState<MockTestBlueprint | null>(null);
  const [isExamActive, setIsExamActive] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'a' | 'b' | 'c' | 'd' | null>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [timeRemainingSec, setTimeRemainingSec] = useState(120 * 60); // 2 hours
  const [activeSection, setActiveSection] = useState<string>('English');
  const [examResult, setExamResult] = useState<MockTestResult | null>(null);

  // Filtered mock questions
  const mockQuestions = selectedMock 
    ? selectedMock.questionIds.map(id => allQuestions.find(q => q.id === id)!).filter(Boolean)
    : [];

  // Timer countdown
  useEffect(() => {
    if (!isExamActive) return;
    const interval = setInterval(() => {
      setTimeRemainingSec(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isExamActive]);

  const handleStartExam = (mock: MockTestBlueprint) => {
    setSelectedMock(mock);
    setIsExamActive(true);
    setCurrentQIndex(0);
    setUserAnswers({});
    setMarkedReview({});
    setTimeRemainingSec(mock.durationMinutes * 60);
    setExamResult(null);
  };

  const handleFinalSubmit = () => {
    if (!selectedMock) return;

    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    const attemptsRecord: Record<string, QuestionAttempt> = {};

    mockQuestions.forEach(q => {
      const ans = userAnswers[q.id];
      if (!ans) {
        unattempted += 1;
      } else if (ans === q.correctAnswer) {
        correct += 1;
      } else {
        incorrect += 1;
      }

      attemptsRecord[q.id] = {
        questionId: q.id,
        selectedOption: ans || null,
        isCorrect: ans === q.correctAnswer,
        timeSpentSec: 72,
        confidence: 'High',
        timestamp: Date.now()
      };
    });

    const score = (correct * 3) - (incorrect * 1);
    const accuracy = (correct + incorrect) > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;
    const percentile = Math.min(99.9, Math.max(50, Math.round(50 + (score / 300) * 49.9)));

    const result: MockTestResult = {
      id: `RESULT_${Date.now()}`,
      mockId: selectedMock.id,
      completedAt: Date.now(),
      timeSpentSec: (selectedMock.durationMinutes * 60) - timeRemainingSec,
      score,
      totalMarks: selectedMock.totalMarks,
      correctCount: correct,
      incorrectCount: incorrect,
      unattemptedCount: unattempted,
      accuracyPercentage: accuracy,
      percentileEstimate: percentile,
      sectionalBreakdown: {},
      attempts: attemptsRecord
    };

    setExamResult(result);
    setIsExamActive(false);
    onSaveMockResult(result);
  };

  const formatTimer = (sec: number) => {
    const hours = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${hours}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const currentQ = mockQuestions[currentQIndex];

  // Post-Test Review Screen
  if (examResult && selectedMock) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-16">
        {/* Result Header Card */}
        <div className="relative overflow-hidden glass-panel p-8 rounded-3xl border border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center mx-auto shadow-lg">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white font-['Outfit']">
              {selectedMock.title} Scorecard
            </h1>
            <p className="text-sm text-slate-400 mt-1">Submitted on {new Date(examResult.completedAt).toLocaleDateString()}</p>
          </div>

          {/* Score & Cutoff comparison */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <p className="text-xs font-bold text-slate-400">Total Score</p>
              <p className="text-2xl font-black text-amber-400 mt-1">{examResult.score} / 300</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <p className="text-xs font-bold text-slate-400">Cutoff Status</p>
              <p className={`text-lg font-extrabold mt-1 ${examResult.score >= selectedMock.cutoffEstimate ? 'text-emerald-400' : 'text-rose-400'}`}>
                {examResult.score >= selectedMock.cutoffEstimate ? 'Qualified 🎉' : 'Below Cutoff'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <p className="text-xs font-bold text-slate-400">Accuracy</p>
              <p className="text-2xl font-black text-cyan-400 mt-1">{examResult.accuracyPercentage}%</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <p className="text-xs font-bold text-slate-400">Percentile</p>
              <p className="text-2xl font-black text-purple-400 mt-1">{examResult.percentileEstimate}%</p>
            </div>
          </div>

          <button
            onClick={() => setExamResult(null)}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition-all cursor-pointer shadow-md shadow-cyan-500/20"
          >
            Back to Mock Tests
          </button>
        </div>

        {/* Detailed Question Review List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Question-by-Question Solution Review</h2>
          <div className="space-y-4">
            {mockQuestions.map((q, idx) => {
              const attempt = examResult.attempts[q.id];
              const isCorrect = attempt?.isCorrect;
              const isUnattempted = !attempt?.selectedOption;

              return (
                <div key={q.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">Q{idx + 1}. {q.subject} • {q.topic}</span>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg ${
                      isCorrect ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      isUnattempted ? 'bg-slate-800 text-slate-400' :
                      'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      {isCorrect ? 'Correct (+3)' : isUnattempted ? 'Unattempted (0)' : 'Incorrect (-1)'}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-200">{q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map(opt => (
                      <div key={opt.id} className={`p-2.5 rounded-xl border ${
                        opt.id === q.correctAnswer ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold' :
                        attempt?.selectedOption === opt.id ? 'bg-rose-500/10 border-rose-500/40 text-rose-300 font-bold' :
                        'bg-slate-900 border-slate-800 text-slate-400'
                      }`}>
                        {opt.id.toUpperCase()}. {opt.text}
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1">
                    <p className="font-bold text-cyan-400">Solution:</p>
                    <p>{q.explanation.correctLogic}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Authentic AFCAT Exam Player
  if (isExamActive && selectedMock && currentQ) {
    return (
      <div className="max-w-6xl mx-auto space-y-4 pb-16">
        {/* Official Exam Header Bar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-extrabold text-white">{selectedMock.title}</h2>
            <p className="text-xs text-slate-400">100 Questions • +3 for Correct, -1 for Incorrect</p>
          </div>

          {/* Section Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {selectedMock.sections.map(sec => (
              <button
                key={sec.name}
                onClick={() => setActiveSection(sec.name)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSection === sec.name 
                    ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {sec.name}
              </button>
            ))}
          </div>

          {/* Exam Timer & Submit Button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 text-cyan-400 font-mono font-bold text-sm">
              <Clock className="w-4 h-4" />
              <span>{formatTimer(timeRemainingSec)}</span>
            </div>
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to submit your AFCAT Mock Test?")) {
                  handleFinalSubmit();
                }
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
            >
              Submit Test
            </button>
          </div>
        </div>

        {/* Main Grid Layout: Question Player + Palette */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Display Column */}
          <div className="lg:col-span-3 glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                Question {currentQIndex + 1} of {mockQuestions.length} ({currentQ.subject})
              </span>
              <span className="text-xs font-bold text-slate-400">Marks: +3, -1</span>
            </div>

            <div className="text-base md:text-lg font-medium text-slate-100 leading-relaxed font-sans">
              {currentQ.question}
            </div>

            <div className="grid grid-cols-1 gap-3">
              {currentQ.options.map(opt => {
                const isSelected = userAnswers[currentQ.id] === opt.id;

                return (
                  <button
                    key={opt.id}
                    onClick={() => setUserAnswers(prev => ({ ...prev, [currentQ.id]: opt.id }))}
                    className={`w-full p-4 rounded-2xl border text-left flex items-start gap-4 transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300 font-bold shadow-md shadow-cyan-500/10' 
                        : 'border-slate-800 bg-slate-900/60 hover:bg-slate-900 text-slate-200'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-xl border font-bold text-xs flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'border-slate-700 bg-slate-800 text-slate-400'
                    }`}>
                      {opt.id.toUpperCase()}
                    </div>
                    <div className="flex-1 text-sm font-medium pt-0.5">{opt.text}</div>
                  </button>
                );
              })}
            </div>

            {/* Exam Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUserAnswers(prev => ({ ...prev, [currentQ.id]: null }))}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 font-bold text-xs cursor-pointer"
                >
                  Clear Response
                </button>
                <button
                  onClick={() => setMarkedReview(prev => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))}
                  className={`px-3.5 py-2 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    markedReview[currentQ.id]
                      ? 'bg-purple-500/20 border-purple-500/40 text-purple-400'
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  {markedReview[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={currentQIndex === 0}
                  onClick={() => setCurrentQIndex(prev => prev - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-bold text-xs cursor-pointer"
                >
                  Previous
                </button>
                <button
                  onClick={() => {
                    if (currentQIndex < mockQuestions.length - 1) {
                      setCurrentQIndex(prev => prev + 1);
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs cursor-pointer shadow-md shadow-cyan-500/20"
                >
                  Save & Next
                </button>
              </div>
            </div>
          </div>

          {/* Question Palette Sidebar */}
          <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Question Palette</h3>
            
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-400 border-b border-slate-800 pb-3">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Answered</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Unanswered</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Marked</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-700" /> Not Visited</span>
            </div>

            {/* Grid of 100 Qs */}
            <div className="grid grid-cols-5 gap-2 max-h-96 overflow-y-auto pr-1">
              {mockQuestions.map((mq, idx) => {
                const isAns = !!userAnswers[mq.id];
                const isMarked = !!markedReview[mq.id];
                const isCurrent = currentQIndex === idx;

                let paletteColor = "bg-slate-900 border-slate-800 text-slate-400";
                if (isAns && isMarked) paletteColor = "bg-purple-600 text-white border-purple-400 font-bold";
                else if (isAns) paletteColor = "bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold";
                else if (isMarked) paletteColor = "bg-purple-500/30 text-purple-300 border-purple-500 font-bold";
                else if (isCurrent) paletteColor = "border-cyan-400 bg-cyan-500/20 text-cyan-300 font-bold";

                return (
                  <button
                    key={mq.id}
                    onClick={() => setCurrentQIndex(idx)}
                    className={`h-8 rounded-lg border text-xs flex items-center justify-center transition-all cursor-pointer ${paletteColor}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mock Tests List Screen
  return (
    <div className="space-y-6 pb-12">
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 font-['Outfit']">
          <FileCheck2 className="w-6 h-6 text-cyan-400" />
          <span>Full AFCAT Mock Examination Series</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          10 Full 100-Question Timed AFCAT Exam Simulations (300 Marks, 120 Mins) matching official exam patterns.
        </p>
      </div>

      {/* Mock Test Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockBlueprints.map((mock) => {
          const pastResult = userProgress.mockResults.find(r => r.mockId === mock.id);

          return (
            <div key={mock.id} className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                    100 Questions • 300 Marks
                  </span>
                  <span className="text-xs font-bold text-slate-400">120 Minutes</span>
                </div>

                <div>
                  <h3 className="font-extrabold text-white text-lg">{mock.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{mock.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Target Cutoff</span>
                    <p className="font-bold text-amber-400 mt-0.5">~{mock.cutoffEstimate} Marks</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Sections</span>
                    <p className="font-bold text-slate-200 mt-0.5">Eng, GA, Reas, Quant</p>
                  </div>
                </div>

                {pastResult && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center justify-between">
                    <span>Last Attempt Score: <strong className="text-white">{pastResult.score} / 300</strong></span>
                    <span>{pastResult.accuracyPercentage}% Accuracy</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleStartExam(mock)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{pastResult ? 'Retake Full Mock' : 'Start Full Mock Exam'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
