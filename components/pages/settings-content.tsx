'use client';

import { useState } from 'react';
import { Bell, Lock, Palette, Info, Download } from 'lucide-react';

export function SettingsContent() {
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState('dark');

  const handleExportData = () => {
    const data = {
      decks: localStorage.getItem('study-decks'),
      flashcards: localStorage.getItem('study-flashcards'),
      quizResults: localStorage.getItem('study-quiz-results'),
      mistakeLogs: localStorage.getItem('study-mistake-logs'),
      stats: localStorage.getItem('study-stats'),
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `study-assistant-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-foreground mb-8">Settings</h1>

      <div className="max-w-2xl space-y-6">
        {/* Notifications */}
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center gap-4 mb-4">
            <Bell className="w-5 h-5 text-accent-purple" />
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>

          <div className="space-y-4 ml-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Study Reminders</p>
                <p className="text-sm text-muted-foreground">Get reminded to study daily</p>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Sound Effects</p>
                <p className="text-sm text-muted-foreground">Play sounds on quiz completion</p>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  soundEnabled ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    soundEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Theme */}
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center gap-4 mb-4">
            <Palette className="w-5 h-5 text-accent-blue" />
            <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
          </div>

          <div className="ml-9">
            <p className="text-sm text-muted-foreground mb-4">Choose your preferred theme</p>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                <input
                  type="radio"
                  name="theme"
                  value="light"
                  checked={theme === 'light'}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-foreground font-medium">Light Mode</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                <input
                  type="radio"
                  name="theme"
                  value="dark"
                  checked={theme === 'dark'}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-foreground font-medium">Dark Mode</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                <input
                  type="radio"
                  name="theme"
                  value="system"
                  checked={theme === 'system'}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-foreground font-medium">System Default</span>
              </label>
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center gap-4 mb-4">
            <Lock className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-semibold text-foreground">Privacy & Data</h2>
          </div>

          <div className="space-y-4 ml-9">
            <button
              onClick={handleExportData}
              className="w-full flex items-center gap-3 px-4 py-3 bg-muted hover:bg-muted/80 rounded-lg transition-all duration-200 text-foreground font-medium"
            >
              <Download className="w-5 h-5" />
              Export Data
            </button>
            <p className="text-sm text-muted-foreground">
              Download all your study data, decks, and statistics as a JSON file for backup or transfer.
            </p>
          </div>
        </div>

        {/* About */}
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center gap-4 mb-4">
            <Info className="w-5 h-5 text-accent-purple" />
            <h2 className="text-lg font-semibold text-foreground">About</h2>
          </div>

          <div className="ml-9 space-y-3 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-foreground">Study Assistant</p>
              <p>v1.0.0</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Built with</p>
              <p>Next.js, React, Tailwind CSS, and Lucide Icons</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Features</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Interactive flashcard system</li>
                <li>Multiple-choice quizzes</li>
                <li>Mistake tracking and review</li>
                <li>Study statistics and analytics</li>
                <li>Dark mode support</li>
                <li>Local data persistence</li>
              </ul>
            </div>
          </div>
        </div>

        {/* AI Integration Note */}
        <div className="glass p-6 rounded-xl border border-white/10 bg-accent-purple/5">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-accent-purple">Coming Soon:</span> AI-powered content generation and adaptive learning paths. The app is ready to integrate LLMs for personalized learning experiences.
          </p>
        </div>
      </div>
    </div>
  );
}
