/**
 * @file This file contains the Campus Map page component.
 * It displays a static image of the university campus map.
 */

import React from 'react';

/**
 * The Campus Map page component.
 */
const Map = () => {
  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-lg dark:shadow-black/20">
      <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-4 opacity-0 animate-title-slide-up transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]">Campus Map</h2>
      <p className="text-gray-600 dark:text-dark-text mb-6">Here is an overview of our university campus. Click the map to view a larger version.</p>
      <div className="w-full overflow-hidden rounded-lg border-4 border-gray-200 dark:border-gray-700">
        {/* The map image is wrapped in a link to allow viewing a larger version. */}
        <a href="https://picsum.photos/seed/campusmap/1600/1200" target="_blank" rel="noopener noreferrer">
          <img 
            src="https://picsum.photos/seed/campusmap/1600/1200" 
            alt="Campus Map" 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </a>
      </div>
    </div>
  );
};

export default Map;