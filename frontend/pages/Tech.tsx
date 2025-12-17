/**
 * @file This file contains the Tech Department page component.
 * It displays a grid of all technology-related events like hackathons and competitions.
 * A loading state with skeleton cards is used for better UX.
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import SkeletonCard from '../components/SkeletonCard';
import { techEvents } from '../data/mockData';

/**
 * The Tech Department page component.
 */
const Tech = () => {
  // State to manage the loading status.
  const [loading, setLoading] = useState(true);

  // Simulate a network request to fetch tech events.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  // Show skeleton placeholders while loading.
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 2 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  // Show the actual tech event cards once data is loaded.
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {techEvents.map((event, index) => (
        // The entire card is now a link to the event's detail page.
        <Link to={`/tech/${event.id}`} key={event.id} className="block h-full">
          <Card
            // Staggered animation for each card.
            className="opacity-0 animate-slide-in-up"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            imageUrl={event.imageUrl}
            title={event.name}
            date={event.date}
            description={event.description}
            tags={[event.type, event.department]}
            // The action prop is removed as the entire card is now a link for better UX.
          />
        </Link>
      ))}
    </div>
  );
};

export default Tech;
