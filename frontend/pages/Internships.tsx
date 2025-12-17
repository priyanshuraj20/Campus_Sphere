/**
 * @file This file contains the Internships page component.
 * It displays a list of internship opportunities and allows users to search,
 * filter by department, and apply via a modal.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { opportunities } from '../data/mockData';
import type { Opportunity } from '../types';
import OpportunityCard from '../components/OpportunityCard';
import ApplicationModal from '../components/ApplicationModal';
import SkeletonCard from '../components/SkeletonCard';

// Static list of departments for the filter buttons.
const departments = [
    'All',
    'Computer Science',
    'Business Administration',
    'Marketing'
];

/**
 * The Internships page component.
 */
const Internships = () => {
    // State variables for loading, modal visibility, and selected item.
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

    // State for search and filtering functionality.
    const [searchTerm, setSearchTerm] = useState('');
    const [activeDepartment, setActiveDepartment] = useState('All');

    // useMemo hook to efficiently filter opportunities based on current state.
    // This calculation only re-runs when the search term or department changes.
    const filteredOpportunities = useMemo(() => {
        // First, get only the opportunities of type 'Internship'.
        let results = opportunities.filter(o => o.type === 'Internship');
        
        // Apply department filter if 'All' is not selected.
        if (activeDepartment !== 'All') {
            results = results.filter(opp => opp.department === activeDepartment);
        }

        if (!searchTerm) return results;

        // Apply search term filter to title, company, and description.
        const lowercasedTerm = searchTerm.toLowerCase();
        return results.filter(
            opp =>
                opp.title.toLowerCase().includes(lowercasedTerm) ||
                opp.company.toLowerCase().includes(lowercasedTerm) ||
                opp.description.toLowerCase().includes(lowercasedTerm)
        );
    }, [searchTerm, activeDepartment]);
    
    // Simulate data fetching on component mount.
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 750);
        return () => clearTimeout(timer);
    }, []);

    /**
     * Handles opening the application modal for a selected opportunity.
     * @param {Opportunity} opportunity - The selected internship opportunity.
     */
    const handleApplyClick = (opportunity: Opportunity) => {
        setSelectedOpportunity(opportunity);
        setIsModalOpen(true);
    };

    /**
     * Handles closing the application modal.
     */
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedOpportunity(null);
    };
    
    return (
        <>
            <div className="space-y-8">
                {/* Page Header */}
                <div className="opacity-0 animate-title-slide-up">
                    <h1 className="text-4xl font-extrabold text-brand-dark dark:text-white transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]">Internship Opportunities</h1>
                    <p className="mt-2 text-lg text-gray-600 dark:text-dark-text">Gain valuable industry experience with these roles.</p>
                </div>

                {/* Search and Filter Panel */}
                <div className="bg-white dark:bg-dark-card/50 p-6 rounded-xl shadow-md dark:shadow-black/20 space-y-4 opacity-0 animate-title-slide-up" style={{animationDelay: '200ms', animationFillMode: 'forwards'}}>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search by role, company, or keyword..."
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

                {/* Grid of Internship Opportunities */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {loading ? (
                        // Show skeleton loaders while loading.
                        Array.from({ length: 4 }).map((_, index) => <SkeletonCard key={index} />)
                    ) : filteredOpportunities.length > 0 ? (
                        // Show opportunity cards once loaded.
                        filteredOpportunities.map((opp, index) => (
                            <OpportunityCard
                                key={opp.id}
                                opportunity={opp}
                                onApplyClick={() => handleApplyClick(opp)}
                                className="opacity-0 animate-slide-in-up"
                                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                            />
                        ))
                    ) : (
                         // Show a message if no opportunities match the filter.
                         <div className="col-span-full text-center py-16">
                            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">No Internships Found</h3>
                            <p className="text-gray-500 dark:text-dark-text mt-2">Try adjusting your search or filter.</p>
                        </div>
                    )}
                </div>
            </div>
            {/* Render the Application Modal when an opportunity is selected */}
            {selectedOpportunity && (
                <ApplicationModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    opportunity={selectedOpportunity}
                />
            )}
        </>
    );
};

export default Internships;