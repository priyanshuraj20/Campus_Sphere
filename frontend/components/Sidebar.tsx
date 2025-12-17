/**
 * @file This file contains the Sidebar component.
 * It displays the main navigation links, the app logo, and the logout button.
 * It is responsive, appearing as a fixed sidebar on larger screens and a slide-out
 * menu on mobile devices.
 */

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { NAV_LINKS, SOCIAL_LINKS, LogoutIcon } from '../constants';
import { useAuth } from '../context/AuthContext';

/**
 * Props for the Sidebar component.
 */
interface SidebarProps {
  sidebarOpen: boolean; // Controls the visibility of the sidebar on mobile.
  setSidebarOpen: (open: boolean) => void; // Function to update the sidebar visibility.
}

/**
 * The main Sidebar component.
 * @param {SidebarProps} props - The props for the component.
 */
const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  /**
   * Handles the logout action. It closes the sidebar, calls the logout function
   * from the AuthContext, and navigates the user back to the login page.
   */
  const handleLogout = () => {
    setSidebarOpen(false); // Ensure sidebar is closed on mobile after logout.
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      {/* Overlay for mobile view, which closes the sidebar when clicked. */}
      <div 
        className={`fixed inset-0 bg-black/60 z-20 md:hidden transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar container with responsive transformations. */}
      <div 
        className={
          'fixed md:relative inset-y-0 left-0 w-64 p-4 space-y-4 flex flex-col ' +
          'bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 ' +
          'text-slate-800 dark:text-white ' +
          'transform transition-transform duration-300 ease-in-out z-30 ' +
          // On mobile, it slides in/out based on `sidebarOpen` state. On desktop, it's always visible.
          (sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0')
        }
      >
        {/* Logo and Title Section */}
        <div className="px-2 pt-2 pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <a href="#" className="flex items-center space-x-3 group">
            <img src="https://picsum.photos/seed/pulogo/400" alt="Parul University Logo" className="h-10 w-10 transition-transform duration-300 group-hover:rotate-6 rounded-md object-cover" />
            <div className="text-xl font-extrabold text-slate-800 dark:text-white">
              Campus<span className="text-brand-accent">Sphere</span>
            </div>
          </a>
        </div>

        {/* Main Navigation Links */}
        <nav className="flex-grow mt-2">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.name}
              to={link.path}
              // Dynamically set classes based on whether the link is active.
              className={({ isActive }) =>
                'group flex items-center px-4 py-3 my-1 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out relative overflow-hidden ' +
                (isActive
                  ? 'bg-indigo-50 dark:bg-indigo-500/10 text-brand-primary dark:text-indigo-300 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white')
              }
              // Staggered slide-in animation for each link.
              style={{ animation: `slideInRight 0.5s ${0.1 + index * 0.05}s ease-out forwards`, opacity: 0 }}
              onClick={() => setSidebarOpen(false)} // Close sidebar on mobile after navigation.
            >
              {({ isActive }) => (
                <>
                  {/* Active link indicator bar */}
                  <span className={`absolute left-0 top-0 h-full w-1 bg-brand-primary rounded-r-full transition-transform duration-300 ease-out ${isActive ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-75'}`} />
                  <div className="flex items-center">
                    <link.icon className="h-6 w-6 mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-115 group-hover:rotate-6" />
                    <span>{link.name}</span>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer section with Logout and Social links */}
        <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 opacity-0" style={{ animation: `slideInUp 0.6s 0.5s ease-out forwards` }}>
           <button
            onClick={handleLogout}
            className="group w-full flex items-center px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all duration-200"
          >
            <div className="flex items-center">
              <LogoutIcon className="h-6 w-6 mr-4 text-red-500 transition-transform duration-300 group-hover:scale-110" />
              <span>Logout</span>
            </div>
          </button>
          <div className="px-4">
            <h3 className="text-xs font-semibold text-slate-400 dark:text-gray-500 uppercase tracking-wider mb-3">Connect</h3>
            <div className="flex items-center justify-around">
              {SOCIAL_LINKS.map(link => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 dark:text-gray-500 hover:text-brand-primary dark:hover:text-brand-accent transition-all duration-200 transform hover:scale-125">
                  <span className="sr-only">{link.name}</span>
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;