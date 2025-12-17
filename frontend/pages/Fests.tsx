/**
 * @file This file contains the Fests page component.
 * It displays a grid of all university fests and events.
 * It includes a loading state with skeleton cards for a better user experience.
 */

import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import SkeletonCard from '../components/SkeletonCard';
import { fests } from '../data/mockData';

/**
 * The Fests page component.
 */
const Fests = () => {
  // State to manage the loading status.
  const [loading, setLoading] = useState(true);

  // Simulate a network request with a timer.
  // In a real app, this would be an API call.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750); // Simulate 750ms loading time.
    // Cleanup the timer if the component unmounts.
    return () => clearTimeout(timer);
  }, []);

  // While loading, display skeleton placeholders.
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  // Once loaded, display the actual fest cards.
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {fests.map((fest, index) => (
        <Card
          key={fest.id}
          // Staggered animation for each card.
          className="opacity-0 animate-slide-in-up"
          style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          imageUrl={fest.imageUrl}
          title={fest.name}
          date={fest.date}
          description={fest.description}
          tags={fest.sponsors.map(s => `Sponsored by ${s}`)}
          action={{ text: 'Register Now', link: fest.registrationLink }}
        />
      ))}
    </div>
  );
};

export default Fests;