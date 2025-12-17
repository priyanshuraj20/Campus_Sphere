

import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import SkeletonCard from '../components/SkeletonCard';
import { seminars } from '../data/mockData';

const Seminars = () => {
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
          {Array.from({ length: 2 }).map((_, index) => (
            <SkeletonCard key={index} hasAction={true} />
          ))}
        </div>
      );
    }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {seminars.map((seminar, index) => (
        <Card
          key={seminar.id}
          className="opacity-0 animate-slide-in-up"
          style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
          imageUrl={seminar.imageUrl}
          title={seminar.topic}
          date={seminar.date}
          description={seminar.summary}
          tags={[`Speaker: ${seminar.speaker.name}`]}
          action={{ text: 'Register', link: seminar.registrationLink }}
        >
          <div className="mt-2">
            <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{seminar.speaker.name}</p>
            <p className="text-sm text-gray-500 dark:text-dark-text">{seminar.speaker.title}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default Seminars;
