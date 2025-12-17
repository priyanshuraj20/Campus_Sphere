/**
 * @file This file contains the ThemeToggle component.
 * It provides a user-friendly UI control for switching between light and dark themes.
 */

import React from 'react';
import { useTheme } from '../context/ThemeContext';

// --- Local SVG Icon Components ---
const SunIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
    </svg>
);

const MoonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
    </svg>
);

/**
 * The ThemeToggle component.
 * It uses the `useTheme` hook to access the current theme and the toggle function.
 */
const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="relative w-14 h-7 rounded-full p-1 bg-gray-200 dark:bg-gray-700 flex items-center transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
            {/* The moving circle (the "thumb") of the toggle switch. */}
            <div className={`absolute left-1 w-5 h-5 rounded-full bg-white flex items-center justify-center transform transition-transform duration-300 ease-in-out ${theme === 'dark' ? 'translate-x-7' : 'translate-x-0'}`}>
                {/* The icon inside the toggle circle could go here if needed */}
            </div>
            {/* The sun and moon icons inside the toggle track. */}
             <div className="w-full flex justify-between">
                <SunIcon className="w-4 h-4 text-yellow-500" />
                <MoonIcon className="w-4 h-4 text-slate-400" />
            </div>
        </button>
    );
};

export default ThemeToggle;