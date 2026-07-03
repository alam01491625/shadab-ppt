"use client";

import React, { createContext, useContext, useState } from "react";

type TeacherModeContextType = {
  isTeacherMode: boolean;
  toggleTeacherMode: () => void;
};

const TeacherModeContext = createContext<TeacherModeContextType | undefined>(undefined);

export function TeacherModeProvider({ children }: { children: React.ReactNode }) {
  const [isTeacherMode, setIsTeacherMode] = useState(false);

  const toggleTeacherMode = () => setIsTeacherMode(prev => !prev);

  return (
    <TeacherModeContext.Provider value={{ isTeacherMode, toggleTeacherMode }}>
      {children}
    </TeacherModeContext.Provider>
  );
}

export function useTeacherMode() {
  const context = useContext(TeacherModeContext);
  if (context === undefined) {
    throw new Error("useTeacherMode must be used within a TeacherModeProvider");
  }
  return context;
}

export function TeacherInsight({ children, title = "Teacher Insight" }: { children: React.ReactNode, title?: string }) {
  const { isTeacherMode } = useTeacherMode();

  if (!isTeacherMode) return null;

  return (
    <div className="my-6 p-4 border-l-4 border-yellow-500 bg-yellow-500/10 rounded-r-md animate-in fade-in slide-in-from-left-4">
      <h4 className="text-sm font-bold text-yellow-500 mb-2 uppercase tracking-wider">{title}</h4>
      <div className="text-sm text-foreground/90">{children}</div>
    </div>
  );
}
