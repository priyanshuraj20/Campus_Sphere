/**
 * @file This file contains the Clubs page component.
 * It displays a grid of all student clubs on campus.
 * It includes a loading state with skeleton cards for a better user experience.
 */

import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import SkeletonCard from '../components/SkeletonCard';
import { clubs } from '../data/mockData';

/**
 * The Clubs page component.
 */
const Clubs = () => {
  // State to manage the loading status.
  const [loading, setLoading] = useState(true);

  // Simulate a network request to fetch club data.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750); // Simulate 750ms loading time.
    return () => clearTimeout(timer);
  }, []);

  // Display skeleton cards while loading.
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonCard key={index} hasAction={false} />
        ))}
      </div>
    );
  }

  // Display the actual club cards once data is loaded.
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {clubs.map((club, index) => (
        <Card
          key={club.id}
          // Staggered animation for each card.
          className="opacity-0 animate-slide-in-up"
          style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          imageUrl={club.imageUrl}
          title={club.name}
          description={club.description}
        >
          {/* Custom content passed as children to display detailed club info. */}
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300">Leaders:</h4>
              <p className="text-sm text-gray-600 dark:text-dark-text">{club.leaders.join(', ')}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300">How to Join:</h4>
              <p className="text-sm text-gray-600 dark:text-dark-text">{club.joinInfo}</p>
            </div>
             <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300">Activities:</h4>
              <div className="flex flex-wrap gap-2 mt-1">
              {club.activities.map(activity => (
                <span key={activity} className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 text-xs font-medium px-2.5 py-0.5 rounded-full">{activity}</span>
              ))}
            </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default Clubs;