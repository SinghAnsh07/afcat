export type SubjectType = 
  | 'English' 
  | 'Numerical Ability' 
  | 'Reasoning' 
  | 'Military Aptitude' 
  | 'General Awareness' 
  | 'Current Affairs' 
  | 'Engineering Knowledge';

export type DifficultyType = 'Easy' | 'Medium' | 'Hard';

export interface Option {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
}

export interface Explanation {
  correctLogic: string;
  whyWrongOptions: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  shortcut?: string;
  memoryTrick?: string;
  commonMistake?: string;
  expectedExamThinking?: string;
}

export interface Question {
  id: string;
  qnum: number;
  year: string;
  shift: string;
  sourcePdf: string;
  isPYQ: boolean;
  question: string;
  options: Option[];
  correctAnswer: 'a' | 'b' | 'c' | 'd';
  subject: SubjectType;
  topic: string;
  subtopic: string;
  microtopic: string;
  difficulty: DifficultyType;
  estimatedTimeSec: number;
  importance: 'High' | 'Critical' | 'Medium';
  frequency: string;
  revisionPriority: number;
  tags: string[];
  explanation: Explanation;
}

export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface QuestionAttempt {
  questionId: string;
  selectedOption: 'a' | 'b' | 'c' | 'd' | null;
  isCorrect: boolean;
  timeSpentSec: number;
  confidence: ConfidenceLevel;
  timestamp: number;
}

export interface MockTestSection {
  name: string;
  count: number;
  marks: number;
}

export interface MockTestBlueprint {
  id: string;
  title: string;
  description: string;
  totalQuestions: number;
  totalMarks: number;
  durationMinutes: number;
  passingMarks: number;
  cutoffEstimate: number;
  questionIds: string[];
  sections: MockTestSection[];
}

export interface MockTestResult {
  id: string;
  mockId: string;
  completedAt: number;
  timeSpentSec: number;
  score: number;
  totalMarks: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracyPercentage: number;
  percentileEstimate: number;
  sectionalBreakdown: Record<string, { correct: number; incorrect: number; unattempted: number; score: number }>;
  attempts: Record<string, QuestionAttempt>;
}

export interface FlashcardItem {
  id: string;
  category: string;
  subject: SubjectType;
  front: string;
  back: string;
  mnemonic?: string;
  box?: number; // Leitner box 1 to 5
  nextReviewDate?: number;
}

export interface CurrentAffairsItem {
  id: string;
  month: string;
  category: string;
  title: string;
  summary: string;
  oneLiner: string;
  difficulty: DifficultyType;
  afcatImportance: 'High' | 'Critical';
  mcq: {
    question: string;
    options: string[];
    correctAnswer: 'a' | 'b' | 'c' | 'd';
    explanation: string;
  };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface UserProgressState {
  xp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalQuestions: number;
  todaySolvedCount: number;
  bookmarkedIds: string[];
  incorrectIds: string[];
  notes: Record<string, string>; // questionId -> note
  attempts: Record<string, QuestionAttempt>;
  mockResults: MockTestResult[];
  flashcardBoxes: Record<string, { box: number; nextReview: number }>;
}
