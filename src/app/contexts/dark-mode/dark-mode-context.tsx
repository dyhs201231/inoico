"use client";

import { createContext, useEffect, useState } from "react";

export const DarkModeContext = createContext<{
  isDarkMode: boolean;
  onDarkMode: (mode: boolean) => void;
} | null>(null);

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const add = () => document.documentElement.classList.add("dark");
  const remove = () => document.documentElement.classList.remove("dark");

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");

    if (savedMode === "dark") {
      add();
      setIsDarkMode(true);
    } else {
      remove();
      setIsDarkMode(false);
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "mode") {
        const newMode = e.newValue;

        if (newMode === "dark") {
          add();
          setIsDarkMode(true);
        } else {
          remove();
          setIsDarkMode(false);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const onDarkMode = (mode: boolean) => {
    if (mode) {
      add();
      setIsDarkMode(true);
      localStorage.setItem("mode", "dark");
    } else {
      remove();
      setIsDarkMode(false);
      localStorage.removeItem("mode");
    }

    window.dispatchEvent(new Event("dark-mode-toggle"));
  };

  return (
    <DarkModeContext.Provider value={{ isDarkMode, onDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}
