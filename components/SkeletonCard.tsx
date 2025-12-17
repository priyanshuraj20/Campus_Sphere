
import React from 'react';

interface SkeletonCardProps {
    hasAction?: boolean;
}

const SkeletonCard = ({ hasAction = true }: SkeletonCardProps) => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
      <div className="w-full h-48 bg-gray-300 dark:bg-gray-700 animate-pulse-fast"></div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-3 animate-pulse-fast"></div>
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-4 animate-pulse-fast"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full animate-pulse-fast"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6 animate-pulse-fast"></div>
          </div>
        </div>
        {hasAction && (
          <div className="mt-auto pt-4">
            <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded-lg w-full animate-pulse-fast"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkeletonCard;
