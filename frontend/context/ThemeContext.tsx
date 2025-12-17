/**
 * @file This file defines the Theme Context for the application.
 * It manages the current theme (light or dark) and provides a function
 * to toggle it. The theme preference is persisted in localStorage.
 */

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

// Define the possible theme types.
type Theme = 'light' | 'dark';

/**
 * Interface defining the shape of the theme context.
 */
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// Create the context with an initial undefined value.
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * ThemeProvider is a component that wraps the application to provide theme state.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The child components that will have access to this context.
 */
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Initialize theme state.
  // It checks localStorage first, then the user's system preference as a fallback.
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        return storedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light'; // Default for non-browser environments (e.g., SSR).
  });

  // useEffect hook to apply the theme to the document and persist it.
  // This runs whenever the `theme` state changes.
  useEffect(() => {
    const root = window.document.documentElement;
    // Remove the opposite theme class and add the current one.
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
    // Save the current theme preference to localStorage.
    localStorage.setItem('theme', theme);
  }, [theme]);

  /**
   * Toggles the theme between 'light' and 'dark'.
   */
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // The value provided to consuming components.
  const value = {
    theme,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * A custom hook `useTheme` for easy access to the theme context.
 * This simplifies usage and includes error handling to ensure it's used
 * within a ThemeProvider.
 * @returns {ThemeContextType} The theme context value.
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};