import React, { useState } from 'react';
import { 
  BrainCircuit, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  Zap, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Lightbulb,
  Shield
} from 'lucide-react';
import { FlashcardItem } from '../types/afcat';

interface RevisionSystemProps {
  flashcards: FlashcardItem[];
}

export const RevisionSystem: React.FC<RevisionSystemProps> = ({ flashcards }) => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'sheets'>('flashcards');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeSheetSubject, setActiveSheetSubject] = useState<'Quant' | 'English' | 'Reasoning' | 'GA'>('Quant');

  const currentCard = flashcards[cardIndex % flashcards.length];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex(prev => prev + 1);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex(prev => (prev > 0 ? prev - 1 : flashcards.length - 1));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 font-['Outfit']">
            <BrainCircuit className="w-6 h-6 text-cyan-400" />
            <span>Revision & Spaced Repetition System</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Master high-frequency concepts, formulas, and vocabulary using 3D Leitner flashcards and quick revision sheets.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'flashcards'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            3D Flashcards
          </button>
          <button
            onClick={() => setActiveTab('sheets')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'sheets'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Formula & Cheat Sheets
          </button>
        </div>
      </div>

      {activeTab === 'flashcards' ? (
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Card Counter */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Card {cardIndex + 1} of {flashcards.length} ({currentCard?.subject})</span>
            <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded-full uppercase">
              {currentCard?.category}
            </span>
          </div>

          {/* 3D Interactive Flip Card */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="perspective-1000 w-full min-h-[300px] cursor-pointer"
          >
            <div className={`relative w-full h-full min-h-[300px] duration-500 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}>
              {/* Front Side */}
              <div className="absolute inset-0 w-full h-full glass-panel p-8 rounded-3xl border border-slate-800 flex flex-col justify-between items-center text-center backface-hidden shadow-2xl">
                <div className="w-full flex justify-end">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Click to Flip 🔄</span>
                </div>
                <div className="space-y-3 my-auto">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">{currentCard?.category}</span>
                  <h2 className="text-3xl font-black text-white font-['Outfit']">{currentCard?.front}</h2>
                </div>
                <p className="text-xs text-slate-400">Tap card to reveal definition & mnemonics</p>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 w-full h-full glass-panel p-8 rounded-3xl border border-purple-500/30 bg-purple-950/20 flex flex-col justify-between items-center text-center rotate-y-180 backface-hidden shadow-2xl">
                <div className="w-full flex justify-end">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Solution / Formula 💡</span>
                </div>
                <div className="space-y-3 my-auto text-left w-full">
                  <p className="text-base text-slate-100 font-medium whitespace-pre-line leading-relaxed">{currentCard?.back}</p>
                  {currentCard?.mnemonic && (
                    <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-300">
                      <span className="font-bold text-purple-400">💡 Mnemonic: </span>
                      {currentCard.mnemonic}
                    </div>
                  )}
                </div>
                <p className="text-xs text-slate-400">Tap to flip back</p>
              </div>
            </div>
          </div>

          {/* Flashcard Action Buttons */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrevCard}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleNextCard}
                className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold text-xs hover:bg-rose-500/20 transition-all cursor-pointer"
              >
                Hard (Again Soon)
              </button>
              <button
                onClick={handleNextCard}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition-all cursor-pointer shadow-md shadow-emerald-500/20"
              >
                Easy (Got It!)
              </button>
            </div>

            <button
              onClick={handleNextCard}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Quick Revision Cheat Sheets */
        <div className="space-y-6">
          {/* Subject Switcher */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            {[
              { id: 'Quant', label: 'Numerical Ability Formulas' },
              { id: 'English', label: 'English Vocab & Grammar Rules' },
              { id: 'Reasoning', label: 'Reasoning & Non-Verbal Tricks' },
              { id: 'GA', label: 'General Awareness & IAF Commands' }
            ].map(sheet => (
              <button
                key={sheet.id}
                onClick={() => setActiveSheetSubject(sheet.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSheetSubject === sheet.id
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {sheet.label}
              </button>
            ))}
          </div>

          {activeSheetSubject === 'Quant' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="font-bold text-cyan-400 text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>Speed Time Distance & Relative Speed</span>
                </h3>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>Speed (m/s) = Speed (km/h) × (5/18)</li>
                  <li>Speed (km/h) = Speed (m/s) × (18/5)</li>
                  <li><strong>Opposite Direction:</strong> Relative Speed = S₁ + S₂</li>
                  <li><strong>Same Direction:</strong> Relative Speed = |S₁ - S₂|</li>
                  <li>Time to cross train & platform = (Length_train + Length_platform) / Speed</li>
                </ul>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>Profit, Loss & Successive Discounts</span>
                </h3>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>Gain % = (Gain / Cost Price) × 100</li>
                  <li>Loss % = (Loss / Cost Price) × 100</li>
                  <li><strong>Single Equivalent Discount:</strong> d = d₁ + d₂ - (d₁ × d₂ / 100)</li>
                  <li>If Price increases by R%, % reduction in consumption = [R / (100 + R)] × 100</li>
                </ul>
              </div>
            </div>
          )}

          {activeSheetSubject === 'GA' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                <h3 className="font-bold text-emerald-400 text-sm flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>IAF Command Headquarters</span>
                </h3>
                <div className="text-xs text-slate-300 space-y-2">
                  <p>• <strong>Western Air Command:</strong> New Delhi</p>
                  <p>• <strong>Eastern Air Command:</strong> Shillong (Meghalaya)</p>
                  <p>• <strong>Central Air Command:</strong> Prayagraj (Allahabad, UP)</p>
                  <p>• <strong>Southern Air Command:</strong> Thiruvananthapuram (Kerala)</p>
                  <p>• <strong>South Western Air Command:</strong> Gandhinagar (Gujarat)</p>
                  <p>• <strong>Training Command:</strong> Bengaluru (Karnataka)</p>
                  <p>• <strong>Maintenance Command:</strong> Nagpur (Maharashtra)</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
