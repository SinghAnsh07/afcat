import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { PracticeMode } from './components/PracticeMode';
import { QuestionScreen } from './components/QuestionScreen';
import { MockTests } from './components/MockTests';
import { SearchFilter } from './components/SearchFilter';

import allQuestionsRaw from './data/afcat_questions.json';
import mockBlueprintsRaw from './data/mock_tests.json';

import { Question, MockTestBlueprint, QuestionAttempt, MockTestResult } from './types/afcat';
import { 
  loadUserProgress, 
  recordQuestionAttempt, 
  toggleBookmark, 
  saveQuestionNote, 
  saveMockResult 
} from './services/storage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('practice');
  const [userProgress, setUserProgress] = useState(loadUserProgress());

  // Active practice session state
  const [activeSessionQs, setActiveSessionQs] = useState<Question[] | null>(null);
  const [activeSessionTitle, setActiveSessionTitle] = useState<string>('');
  const [activeSessionIsTimed, setActiveSessionIsTimed] = useState<boolean>(false);

  const allQuestions = allQuestionsRaw as Question[];
  const mockBlueprints = mockBlueprintsRaw as MockTestBlueprint[];

  // Global search modal keyboard shortcut (Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setActiveTab('search');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleStartSession = (questions: Question[], modeTitle: string, isTimed: boolean = false) => {
    setActiveSessionQs(questions);
    setActiveSessionTitle(modeTitle);
    setActiveSessionIsTimed(isTimed);
  };

  const handleExitSession = () => {
    setActiveSessionQs(null);
  };

  const handleRecordAttempt = (attempt: QuestionAttempt) => {
    setUserProgress(prev => recordQuestionAttempt(prev, attempt));
  };

  const handleToggleBookmark = (qId: string) => {
    setUserProgress(prev => toggleBookmark(prev, qId));
  };

  const handleSaveNote = (qId: string, note: string) => {
    setUserProgress(prev => saveQuestionNote(prev, qId, note));
  };

  const handleSaveMockResult = (result: MockTestResult) => {
    setUserProgress(prev => saveMockResult(prev, result));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar 
        userProgress={userProgress} 
        onNavigate={tab => {
          handleExitSession();
          setActiveTab(tab);
        }}
        onOpenSearch={() => {
          handleExitSession();
          setActiveTab('search');
        }}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar 
          activeTab={activeTab} 
          onNavigate={tab => {
            handleExitSession();
            setActiveTab(tab);
          }}
        />

        <main className="flex-1 p-4 md:p-8 min-w-0 overflow-y-auto">
          {/* Active Question Player Session */}
          {activeSessionQs ? (
            <QuestionScreen
              questions={activeSessionQs}
              sessionTitle={activeSessionTitle}
              isTimed={activeSessionIsTimed}
              userProgress={userProgress}
              onRecordAttempt={handleRecordAttempt}
              onToggleBookmark={handleToggleBookmark}
              onSaveNote={handleSaveNote}
              onExitSession={handleExitSession}
            />
          ) : (
            /* Main Streamlined Navigation Screens */
            <>
              {activeTab === 'practice' && (
                <PracticeMode 
                  allQuestions={allQuestions}
                  userProgress={userProgress}
                  onStartSession={handleStartSession}
                />
              )}

              {activeTab === 'mocks' && (
                <MockTests 
                  mockBlueprints={mockBlueprints}
                  allQuestions={allQuestions}
                  userProgress={userProgress}
                  onSaveMockResult={handleSaveMockResult}
                />
              )}

              {activeTab === 'search' && (
                <SearchFilter 
                  allQuestions={allQuestions}
                  userProgress={userProgress}
                  onStartSession={handleStartSession}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
