

import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import SkeletonCard from '../components/SkeletonCard';
import { clubs } from '../data/mockData';

const Clubs = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonCard key={index} hasAction={false} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {clubs.map((club, index) => (
        <Card
          key={club.id}
          className="opacity-0 animate-slide-in-up"
          style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          imageUrl={club.imageUrl}
          title={club.name}
          description={club.description}
        >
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
