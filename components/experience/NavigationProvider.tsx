"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface NavigationContextValue {
  currentSection: number;
  direction: number; // 1 = forward, -1 = backward
  goNext: () => void;
  goBack: () => void;
  goTo: (section: number) => void;
}

const NavigationContext = createContext<NavigationContextValue>({
  currentSection: 0,
  direction: 1,
  goNext: () => {},
  goBack: () => {},
  goTo: () => {},
});

export const TOTAL_SECTIONS = 6;

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentSection((s) => Math.min(s + 1, TOTAL_SECTIONS - 1));
  }, []);

  const goBack = useCallback(() => {
    setDirection(-1);
    setCurrentSection((s) => Math.max(s - 1, 0));
  }, []);

  const goTo = useCallback((section: number) => {
    setDirection(section > currentSection ? 1 : -1);
    setCurrentSection(section);
  }, [currentSection]);

  return (
    <NavigationContext.Provider value={{ currentSection, direction, goNext, goBack, goTo }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
