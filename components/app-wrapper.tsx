'use client';

import { ReactNode, useEffect, useState } from 'react';
import { Sidebar } from './sidebar';
import { initializeStorage, getDarkMode, setDarkMode } from '@/lib/storage';

interface AppWrapperProps {
  children: ReactNode;
}

export function AppWrapper({ children }: AppWrapperProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initializeStorage();
    const darkMode = getDarkMode();
    setIsDark(darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    }
    setMounted(true);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  if (!mounted) {
    return (
      <div className="flex h-screen bg-background text-foreground">
        <div className="flex-1" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar isDark={isDark} onToggleDarkMode={toggleDarkMode} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
