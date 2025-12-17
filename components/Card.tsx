

import React, { useRef } from 'react';

interface CardProps {
  imageUrl?: string;
  title: string;
  date?: string;
  description: string;
  tags?: string[];
  action?: {
    text: string;
    link: string;
  };
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const Card = ({ imageUrl, title, date, description, tags, action, children, className, style }: CardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = -((y - height / 2) / (height / 2)) * 8; // Max rotation 8 degrees
    const rotateY = ((x - width / 2) / (width / 2)) * 8; // Max rotation 8 degrees
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    cardRef.current.style.transition = 'transform 0.1s ease-out';
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    cardRef.current.style.transition = 'transform 0.5s ease-in-out';
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group bg-white dark:bg-dark-card rounded-xl shadow-lg dark:shadow-black/20 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full ${className || ''}`}
      style={style}
    >
      {imageUrl && <img className="w-full h-48 object-cover" src={imageUrl} alt={title} />}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          {date && <p className="text-sm text-brand-primary dark:text-indigo-400 font-semibold mb-1">{date}</p>}
          <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2 transition-colors duration-300 group-hover:text-brand-primary dark:group-hover:text-indigo-400">{title}</h3>
          <p className="text-gray-600 dark:text-dark-text text-base mb-4">{description}</p>
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map(tag => (
                <span key={tag} className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300 text-xs font-medium px-2.5 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>
          )}
          {children}
        </div>
        {action && (
          <div className="mt-auto pt-4">
            <a href={action.link} target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors duration-300">
              {action.text}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
