

import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import SkeletonCard from '../components/SkeletonCard';
import { fests } from '../data/mockData';

const Fests = () => {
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
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {fests.map((fest, index) => (
        <Card
          key={fest.id}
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
