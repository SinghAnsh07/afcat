import { UserProgressState, QuestionAttempt, MockTestResult } from '../types/afcat';

const STORAGE_KEY = 'afcat_platform_progress_v1';

export const OFFICER_RANKS = [
  { minXp: 0, title: 'Flight Cadet', level: 1 },
  { minXp: 500, title: 'Flying Officer', level: 2 },
  { minXp: 1500, title: 'Flight Lieutenant', level: 3 },
  { minXp: 3000, title: 'Squadron Leader', level: 4 },
  { minXp: 5000, title: 'Wing Commander', level: 5 },
  { minXp: 8000, title: 'Group Captain', level: 6 },
  { minXp: 12000, title: 'Air Commodore', level: 7 },
  { minXp: 17000, title: 'Air Vice Marshal', level: 8 },
  { minXp: 23000, title: 'Air Marshal', level: 9 },
  { minXp: 30000, title: 'Air Chief Marshal', level: 10 }
];

export function getRankForXp(xp: number) {
  let rank = OFFICER_RANKS[0];
  for (const r of OFFICER_RANKS) {
    if (xp >= r.minXp) {
      rank = r;
    }
  }
  return rank;
}

export const initialProgress: UserProgressState = {
  xp: 1250,
  level: 2,
  rankTitle: 'Flying Officer',
  streakDays: 5,
  lastActiveDate: new Date().toISOString().split('T')[0],
  dailyGoalQuestions: 20,
  todaySolvedCount: 14,
  bookmarkedIds: ['PYQ_2022_Q001', 'PYQ_2024_Q015'],
  incorrectIds: ['PYQ_2023_Q004'],
  notes: {},
  attempts: {},
  mockResults: [],
  flashcardBoxes: {}
};

export function loadUserProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialProgress;
    const data = JSON.parse(raw);
    
    // Streak calculation check
    const today = new Date().toISOString().split('T')[0];
    if (data.lastActiveDate !== today) {
      const last = new Date(data.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - last.getTime()) / (1000 * 3600 * 24));
      
      if (diffDays === 1) {
        // maintained streak
      } else if (diffDays > 1) {
        data.streakDays = 0; // reset streak if missed a day
      }
      data.todaySolvedCount = 0;
      data.lastActiveDate = today;
    }
    
    return { ...initialProgress, ...data };
  } catch (err) {
    console.error("Failed loading user progress", err);
    return initialProgress;
  }
}

export function saveUserProgress(progress: UserProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error("Failed saving user progress", err);
  }
}

export function recordQuestionAttempt(
  prev: UserProgressState,
  attempt: QuestionAttempt
): UserProgressState {
  const updated = { ...prev };
  const existing = updated.attempts[attempt.questionId];
  
  updated.attempts = {
    ...updated.attempts,
    [attempt.questionId]: attempt
  };

  // Update today solved count if new attempt today
  const today = new Date().toISOString().split('T')[0];
  if (updated.lastActiveDate !== today) {
    updated.lastActiveDate = today;
    updated.todaySolvedCount = 1;
  } else if (!existing) {
    updated.todaySolvedCount += 1;
  }

  // Handle XP award
  if (attempt.isCorrect) {
    const baseXP = attempt.confidence === 'High' ? 25 : (attempt.confidence === 'Medium' ? 20 : 15);
    updated.xp += baseXP;
    // Remove from incorrect list if corrected
    updated.incorrectIds = updated.incorrectIds.filter(id => id !== attempt.questionId);
  } else {
    // Add to incorrect list if missed
    if (!updated.incorrectIds.includes(attempt.questionId)) {
      updated.incorrectIds.push(attempt.questionId);
    }
  }

  // Update rank & level
  const rankInfo = getRankForXp(updated.xp);
  updated.level = rankInfo.level;
  updated.rankTitle = rankInfo.title;

  saveUserProgress(updated);
  return updated;
}

export function toggleBookmark(prev: UserProgressState, qId: string): UserProgressState {
  const updated = { ...prev };
  if (updated.bookmarkedIds.includes(qId)) {
    updated.bookmarkedIds = updated.bookmarkedIds.filter(id => id !== qId);
  } else {
    updated.bookmarkedIds = [...updated.bookmarkedIds, qId];
  }
  saveUserProgress(updated);
  return updated;
}

export function saveQuestionNote(prev: UserProgressState, qId: string, note: string): UserProgressState {
  const updated = { ...prev };
  updated.notes = { ...updated.notes, [qId]: note };
  saveUserProgress(updated);
  return updated;
}

export function saveMockResult(prev: UserProgressState, mockResult: MockTestResult): UserProgressState {
  const updated = { ...prev };
  updated.mockResults = [mockResult, ...updated.mockResults];
  updated.xp += 100 + Math.round(mockResult.score * 0.5); // bonus XP for completing mock
  
  const rankInfo = getRankForXp(updated.xp);
  updated.level = rankInfo.level;
  updated.rankTitle = rankInfo.title;

  saveUserProgress(updated);
  return updated;
}
