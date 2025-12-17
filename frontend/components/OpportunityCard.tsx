/**
 * @file This file contains the OpportunityCard component.
 * It's a specialized card for displaying job or internship listings,
 * featuring company logos, role details, and an "Apply Now" button.
 */

import React, { useRef } from 'react';
import type { Opportunity } from '../types';

/**
 * Props for the OpportunityCard component.
 */
interface OpportunityCardProps {
    opportunity: Opportunity;
    onApplyClick: () => void;
    className?: string;
    style?: React.CSSProperties;
}

/**
 * The OpportunityCard component.
 * @param {OpportunityCardProps} props - The props for the component.
 */
const OpportunityCard = ({ opportunity, onApplyClick, className, style }: OpportunityCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);
    // Dynamically set tag colors based on opportunity type (Internship/Placement).
    const typeColor = opportunity.type === 'Internship' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' : 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
    // Dynamically set tag colors based on location (On-Campus/Off-Campus).
    const locationColor = opportunity.location === 'On-Campus' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' : 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300';

    /**
     * Handles the mouse move event for a 3D tilt effect.
     * @param {React.MouseEvent<HTMLDivElement>} e - The mouse event.
     */
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        const rotateX = -((y - height / 2) / (height / 2)) * 6;
        const rotateY = ((x - width / 2) / (width / 2)) * 6;
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        cardRef.current.style.transition = 'transform 0.1s ease-out';
    };

    /**
     * Resets the card's transform on mouse leave.
     */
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
            className={`bg-white dark:bg-dark-card rounded-xl shadow-lg dark:shadow-black/20 hover:shadow-2xl transition-all duration-300 p-6 flex flex-col h-full ${className || ''}`}
            style={style}
        >
            {/* Card Header with company info and tags */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                    <img src={opportunity.companyLogoUrl} alt={`${opportunity.company} logo`} className="w-14 h-14 p-1 bg-white rounded-md shadow-sm" />
                    <div>
                        <h3 className="text-xl font-bold text-brand-dark dark:text-white">{opportunity.title}</h3>
                        <p className="text-md font-semibold text-gray-700 dark:text-gray-300">{opportunity.company}</p>
                    </div>
                </div>
                 <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${typeColor}`}>{opportunity.type}</span>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${locationColor}`}>{opportunity.location}</span>
                </div>
            </div>
            
            {/* Card Body with description */}
            <p className="text-gray-600 dark:text-dark-text text-sm mb-4 flex-grow">{opportunity.description}</p>
            
            {/* Card Footer with deadline and apply button */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-auto">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-sm text-gray-500 dark:text-dark-text">Apply by:</p>
                        <p className="font-semibold text-red-600 dark:text-red-500">{opportunity.deadline}</p>
                    </div>
                    <button onClick={onApplyClick} className="bg-brand-primary text-white font-bold py-2 px-5 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all duration-300 transform hover:scale-105">
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OpportunityCard;