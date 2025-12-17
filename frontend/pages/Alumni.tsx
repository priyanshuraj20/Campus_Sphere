/**
 * @file This file contains the Alumni Connect page component.
 * It allows students to find and connect with university alumni.
 * Features include search, department-based filtering, and modals for
 * requesting referrals or connecting.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { alumni as alumniData } from '../data/mockData';
import type { Alumni } from '../types';
import AlumniCard from '../components/AlumniCard';
import ReferralModal from '../components/ReferralModal';
import ConnectModal from '../components/ConnectModal';

// Static list of departments for the filter buttons.
const departments = [
    'All',
    'Computer Science',
    'Business Administration',
    'Design',
    'Electrical Engineering',
    'Mechanical Engineering',
];

/**
 * A skeleton placeholder component for the AlumniCard.
 * This is shown while the main data is loading to improve perceived performance.
 */
const SkeletonAlumniCard = () => (
    <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg overflow-hidden flex p-6 gap-6">
        {/* Left side: Image and Socials */}
        <div className="flex flex-col items-center flex-shrink-0 space-y-4">
            <div className="w-28 h-28 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse-fast"></div>
            <div className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse-fast"></div>
                <div className="w-8 h-8 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse-fast"></div>
            </div>
        </div>
        {/* Right side: Info */}
        <div className="flex-1 flex flex-col space-y-3">
            <div className="flex justify-between items-start">
                <div className="space-y-2">
                    <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 animate-pulse-fast"></div>
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-40 animate-pulse-fast"></div>
                </div>
                <div className="w-12 h-12 bg-gray-300 dark:bg-gray-700 rounded-md animate-pulse-fast"></div>
            </div>
            <div className="h-5 w-32 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse-fast"></div>
            <div className="space-y-2 flex-grow mt-2">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full animate-pulse-fast"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6 animate-pulse-fast"></div>
            </div>
            <div className="flex items-center justify-end gap-4 pt-4 mt-auto">
                <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded-lg w-28 animate-pulse-fast"></div>
                <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded-lg w-28 animate-pulse-fast"></div>
            </div>
        </div>
    </div>
);

/**
 * The main Alumni page component.
 */
const AlumniPage = () => {
    // State variables for loading, search, filtering, and modal management.
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeDepartment, setActiveDepartment] = useState('All');
    const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
    const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
    const [selectedAlumnus, setSelectedAlumnus] = useState<Alumni | null>(null);

    // Simulate a network request for alumni data.
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000); // Simulate 1 second loading time.
        return () => clearTimeout(timer);
    }, []);

    // Memoize the filtering logic to avoid re-computation on every render.
    // The filtering runs whenever the search term or active department changes.
    const filteredAlumni = useMemo(() => {
        let results = alumniData;
        
        // Apply department filter.
        if (activeDepartment !== 'All') {
            results = results.filter(alumnus => alumnus.department === activeDepartment);
        }

        if (!searchTerm) return results;

        // Apply search term filter.
        const lowercasedTerm = searchTerm.toLowerCase();
        return results.filter(
            alumnus =>
                alumnus.name.toLowerCase().includes(lowercasedTerm) ||
                alumnus.company.toLowerCase().includes(lowercasedTerm) ||
                alumnus.position.toLowerCase().includes(lowercasedTerm)
        );
    }, [searchTerm, activeDepartment]);

    /**
     * Opens the referral modal for a selected alumnus.
     * @param {Alumni} alumnus - The alumnus to request a referral from.
     */
    const handleOpenReferral = (alumnus: Alumni) => {
        setSelectedAlumnus(alumnus);
        setIsReferralModalOpen(true);
    };

    /**
     * Opens the connect modal for a selected alumnus.
     * @param {Alumni} alumnus - The alumnus to connect with.
     */
    const handleOpenConnect = (alumnus: Alumni) => {
        setSelectedAlumnus(alumnus);
        setIsConnectModalOpen(true);
    };

    /**
     * Closes any open modals and resets the selected alumnus state.
     */
    const handleCloseModals = () => {
        setIsReferralModalOpen(false);
        setIsConnectModalOpen(false);
        setSelectedAlumnus(null);
    };

    return (
        <>
            <div className="space-y-8">
                {/* Search and Filter Panel */}
                <div className="bg-white dark:bg-dark-card/50 p-6 rounded-xl shadow-md dark:shadow-black/20 space-y-4 opacity-0 animate-title-slide-up">
                    <div>
                        <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-2 transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]">Connect with PU's Proud Alumni</h2>
                        <p className="text-gray-600 dark:text-dark-text">Search for alumni by name, company, or filter by department.</p>
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="e.g., 'Priya Sharma', 'Google', or 'Software Engineer'"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                        />
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                        {departments.map(dept => (
                            <button
                                key={dept}
                                onClick={() => setActiveDepartment(dept)}
                                className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-200 ${
                                    activeDepartment === dept 
                                    ? 'bg-brand-primary text-white shadow-md' 
                                    : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-600'
                                }`}
                            >
                                {dept}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid of Alumni Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {loading ? (
                        Array.from({ length: 6 }).map((_, index) => <SkeletonAlumniCard key={index} />)
                    ) : filteredAlumni.length > 0 ? (
                        filteredAlumni.map((alumnus, index) => (
                            <AlumniCard
                                key={alumnus.id}
                                alumnus={alumnus}
                                onReferralClick={() => handleOpenReferral(alumnus)}
                                onConnectClick={() => handleOpenConnect(alumnus)}
                                className="opacity-0 animate-slide-in-up"
                                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                            />
                        ))
                    ) : (
                         <div className="col-span-full text-center py-16">
                            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">No Alumni Found</h3>
                            <p className="text-gray-500 dark:text-dark-text mt-2">Try adjusting your search or filter.</p>
                        </div>
                    )}
                </div>
            </div>
            {/* Modals for Referral and Connect actions */}
            {selectedAlumnus && (
                <>
                    <ReferralModal isOpen={isReferralModalOpen} onClose={handleCloseModals} alumnus={selectedAlumnus} />
                    <ConnectModal isOpen={isConnectModalOpen} onClose={handleCloseModals} alumnus={selectedAlumnus} />
                </>
            )}
        </>
    );
};

export default AlumniPage;