/**
 * @file This file contains the Header component.
 * It displays the current page title, a theme toggle, a notification bell with a panel,
 * and a user profile dropdown with logout functionality.
 */

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS, BellIcon, LogoutIcon } from '../constants';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import NotificationPanel from './NotificationPanel';
import type { Notification } from '../types';
import { fests, seminars, techEvents } from '../data/mockData';

/**
 * Props for the Header component.
 */
interface HeaderProps {
  setSidebarOpen: (open: boolean) => void; // Function to control the sidebar on mobile.
}

/**
 * A utility function to get initials from a user's name.
 * @param {string} name - The full name of the user.
 * @returns {string} The initials (e.g., "Alex Johnson" -> "AJ").
 */
const getInitials = (name: string): string => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    const first = parts[0]?.[0] || '';
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : '';
    return (first + (last || '')).toUpperCase() || name[0]?.toUpperCase() || '?';
};


/**
 * The main Header component.
 * @param {HeaderProps} props - The props for the component.
 */
const Header = ({ setSidebarOpen }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  // State for controlling the visibility of the user dropdown and notification panel.
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  
  // Refs to detect clicks outside of the dropdown and notification panel to close them.
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationContainerRef = useRef<HTMLDivElement>(null);

  // Determine the current page title based on the URL path.
  const currentLink = NAV_LINKS.find(link => link.path === location.pathname);
  const title = currentLink ? currentLink.name : 'Dashboard';

  /**
   * Handles the logout action from the user dropdown.
   */
  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    navigate('/login', { replace: true });
  };
  
  // Effect to add a global click listener for closing modals/dropdowns.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        // Close user dropdown if click is outside
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setDropdownOpen(false);
        }
        // Close notification panel if click is outside
        if (notificationContainerRef.current && !notificationContainerRef.current.contains(event.target as Node)) {
            setNotificationOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    // Cleanup the event listener on component unmount.
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  // useMemo hook to aggregate and sort notifications from different data sources.
  // This computation is memoized and only re-runs if the data sources change.
  const notifications: Notification[] = useMemo(() => {
      const allNotifications: Notification[] = [
        ...fests.map(f => ({ id: `fest-${f.id}`, title: f.name, type: 'Fest' as const, date: f.date, path: '/fests' })),
        ...seminars.map(s => ({ id: `seminar-${s.id}`, title: s.topic, type: 'Seminar' as const, date: s.date, path: '/seminars' })),
        ...techEvents.map(t => ({ id: `tech-${t.id}`, title: t.name, type: 'Tech' as const, date: t.date, path: '/tech' })),
      ];
      // Simple sort by ID for demo purposes to keep it stable and show the "latest".
      return allNotifications.sort((a,b) => b.id.localeCompare(a.id)).slice(0, 5);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-lg border-b-2 border-gray-100/80 dark:border-white/10 animate-fade-in-down">
        <div className="flex items-center">
          {/* Hamburger button to open the sidebar on mobile */}
          <button onClick={() => setSidebarOpen(true)} className="text-gray-500 dark:text-gray-400 focus:outline-none md:hidden">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6H20M4 12H20M4 18H11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {/* Page Title */}
          <h1 key={title} className="text-2xl font-semibold text-brand-dark dark:text-white ml-4 md:ml-0 opacity-0 animate-title-slide-up transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]">{title}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <ThemeToggle />

          {/* Notification Button and Panel */}
          <div className="relative" ref={notificationContainerRef}>
            <button
              onClick={() => setNotificationOpen(prev => !prev)}
              aria-label="Notifications"
              className="relative text-gray-500 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-accent focus:outline-none transition-all duration-300 transform hover:scale-125 hover:rotate-12"
            >
              <BellIcon className="h-7 w-7" />
              {/* Notification Dot to indicate new notifications */}
              <span className="absolute top-0.5 right-0.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-brand-dark" />
            </button>
            <NotificationPanel isOpen={notificationOpen} notifications={notifications} />
          </div>

          {/* User Profile Dropdown */}
          <div className="relative z-30" ref={dropdownRef}>
            {user && (
              <div>
                <button onClick={() => setDropdownOpen(prev => !prev)} className="relative h-10 w-10 rounded-full bg-brand-primary text-white text-sm font-bold border-2 border-transparent hover:border-brand-accent focus:outline-none focus:border-brand-accent transition-all transform hover:scale-110 hover:-rotate-6">
                    {user.photoUrl ? (
                        <img src={user.photoUrl} alt={user.name} className="h-full w-full rounded-full object-cover" />
                    ) : (
                      <span className="flex items-center justify-center h-full w-full">{getInitials(user.name)}</span>
                    )}
                </button>
                {dropdownOpen && (
                    <div className="animate-fade-in-down origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-dark-card ring-1 ring-black ring-opacity-5 focus:outline-none">
                       <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                          {/* User Info in Dropdown */}
                          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                            <p className="text-sm font-semibold text-gray-800 dark:text-white truncate" role="none">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-dark-text truncate" role="none">
                              {user.email}
                            </p>
                          </div>
                          {/* Logout Button */}
                          <div className="py-1">
                            <button
                              onClick={handleLogout}
                              className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
                              role="menuitem"
                            >
                              <LogoutIcon className="h-5 w-5 mr-3" />
                              Sign out
                            </button>
                          </div>
                        </div>
                    </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
       {/* Full-screen overlay when notification panel is open */}
       {notificationOpen && <div className="fixed inset-0 bg-black/30 z-20 animate-fade-in" style={{animationDuration: '0.2s'}} onClick={() => setNotificationOpen(false)} />}
    </>
  );
};

export default Header;