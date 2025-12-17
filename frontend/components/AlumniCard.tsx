/**
 * @file This file contains the AlumniCard component.
 * It's a specialized card designed to professionally display an alumnus's profile,
 * including their photo, name, position, company, and social media links.
 * It features a subtle 3D tilt effect on hover.
 */

import React, { useRef } from 'react';
import type { Alumni } from '../types';
import { LinkedInIcon, TwitterIcon } from '../constants';

/**
 * Props for the AlumniCard component.
 */
interface AlumniCardProps {
    alumnus: Alumni;
    onReferralClick: () => void;
    onConnectClick: () => void;
    className?: string;
    style?: React.CSSProperties;
}

/**
 * The AlumniCard component.
 * @param {AlumniCardProps} props - The props for the component.
 */
const AlumniCard = ({ alumnus, onReferralClick, onConnectClick, className, style }: AlumniCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);

    /**
     * Handles the mouse move event on the card to create a 3D tilt effect.
     * @param {React.MouseEvent<HTMLDivElement>} e - The mouse event.
     */
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        // Calculate a more subtle rotation effect.
        const rotateX = -((y - height / 2) / (height / 2)) * 4;
        const rotateY = ((x - width / 2) / (width / 2)) * 4;

        cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        cardRef.current.style.transition = 'transform 0.1s ease-out';
    };

    /**
     * Resets the card's transform when the mouse leaves.
     */
    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        cardRef.current.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={
              'group bg-white dark:bg-dark-card rounded-2xl shadow-lg dark:shadow-black/30 ' +
              'transform-style-3d transition-all duration-300 ' + 
              'hover:shadow-2xl hover:shadow-brand-primary/20 dark:hover:shadow-brand-primary/30 ' +
              (className || '')
            }
            style={style}
        >
            <div className="flex flex-row p-6 gap-5 h-full">
                {/* Left Column: Image & Socials */}
                <div className="flex flex-col flex-shrink-0 w-28 items-center space-y-4 pt-1">
                    <img src={alumnus.photoUrl} alt={alumnus.name} className="w-28 h-28 rounded-full border-4 border-white dark:border-slate-800 shadow-lg object-cover transition-transform duration-300 group-hover:scale-105" />
                    <div className="flex items-center space-x-4">
                        {alumnus.linkedinUrl && (
                            <a href={alumnus.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-500 transition-all duration-300 transform hover:scale-125 hover:-rotate-12">
                                <LinkedInIcon className="w-6 h-6" />
                            </a>
                        )}
                        {alumnus.twitterUrl && (
                             <a href={alumnus.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white transition-all duration-300 transform hover:scale-125 hover:rotate-12">
                                <TwitterIcon className="w-6 h-6" />
                            </a>
                        )}
                    </div>
                </div>

                {/* Right Column: Content */}
                <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-xl font-bold text-brand-dark dark:text-white leading-tight">{alumnus.name}</h3>
                            <p className="text-sm font-medium text-brand-primary dark:text-indigo-400">{alumnus.position}</p>
                             <p className="text-xs text-gray-500 dark:text-dark-text">Batch of {alumnus.passoutYear}</p>
                        </div>
                        <img src={alumnus.companyLogoUrl} alt={`${alumnus.company} logo`} className="w-12 h-12 p-1 bg-white rounded-md shadow-sm self-start" />
                    </div>
                    
                    <span className="inline-block bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300 text-xs font-semibold my-2 px-2.5 py-1 rounded-full self-start">{alumnus.department}</span>

                    <p className="text-gray-600 dark:text-dark-text text-sm my-2 flex-grow">{alumnus.bio}</p>

                    <div className="flex items-center justify-end gap-3 pt-4 mt-auto border-t border-gray-200 dark:border-gray-700/50">
                        <button
                            onClick={onReferralClick}
                            className="w-full text-center bg-brand-secondary text-white font-bold py-2.5 px-4 rounded-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105"
                        >
                            Get Referral
                        </button>
                        <button
                            onClick={onConnectClick}
                            className="w-full text-center bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-white font-bold py-2.5 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-all duration-300 transform hover:scale-105"
                        >
                            Connect
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlumniCard;