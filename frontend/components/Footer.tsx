/**
 * @file This file contains the Footer component.
 * It's a simple, centered footer that displays at the bottom of the page content.
 * It includes copyright information and social media links.
 */

import React from 'react';
import { SOCIAL_LINKS } from '../constants';

/**
 * The main Footer component.
 */
const Footer = () => {
  return (
    // The footer appears at the bottom of the scrollable content area.
    <footer className="w-full mt-24 py-8 px-6">
      <div className="container mx-auto max-w-4xl text-center border-t border-gray-200/80 dark:border-white/10 pt-8 flex flex-col items-center">
        {/* Social Media Links */}
        <div className="flex items-center space-x-6 mb-5">
            {SOCIAL_LINKS.map(link => (
              <a 
                key={link.name} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-500 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-accent transition-all duration-300 transform hover:scale-125 hover:rotate-[15deg]"
                aria-label={link.name}
              >
                <link.icon className="h-6 w-6" />
              </a>
            ))}
        </div>
        {/* Copyright and other info */}
        <div className="text-sm text-gray-600 dark:text-dark-text space-y-1">
          <p>&copy; {new Date().getFullYear()} CampusSphere. All Rights Reserved.</p>
          <p>Made with <span className="text-red-500">&hearts;</span> as a conceptual project for Parul University.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;