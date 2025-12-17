/**
 * @file This file contains the Tech Event Detail page component.
 * It displays comprehensive information about a specific tech event and
 * includes a form for users to register for the event.
 */

import React, { useState, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { techEvents } from '../data/mockData';

/**
 * A reusable component for displaying a section with a title and content.
 * @param {object} props - The component props.
 * @param {string} props.title - The title of the section.
 * @param {React.ReactNode} props.children - The content of the section.
 * @param {string} [props.animationDelay] - The delay for the entrance animation.
 */
const DetailSection = ({ title, children, animationDelay = '0ms' }: { title: string, children: React.ReactNode, animationDelay?: string }) => (
    <div className="opacity-0 animate-slide-in-up" style={{ animationDelay, animationFillMode: 'forwards' }}>
        <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-4 border-b-2 border-brand-primary/20 pb-2">{title}</h3>
        {children}
    </div>
);

/**
 * The main component for the Tech Event Detail page.
 */
const TechEventDetail = () => {
    // State to manage the registration form submission status.
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    // Get the eventId from the URL parameters.
    const { eventId } = useParams();

    // Find the corresponding event data from the mock data.
    // useMemo is used to prevent re-calculating this on every render.
    const event = useMemo(() => {
        return techEvents.find(e => e.id === Number(eventId));
    }, [eventId]);

    /**
     * Handles the form submission for event registration.
     * In a real app, this would send data to a backend. Here, it just sets a state.
     * @param {React.FormEvent} e - The form submission event.
     */
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // In a real app, you would also handle sending an email here.
        alert(`Successfully registered for ${event?.name}! A confirmation email has been sent.`);
    };

    // If no event is found for the given ID, redirect to the main tech page.
    if (!event) {
        return <Navigate to="/tech" replace />;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Event Details */}
            <div className="lg:col-span-2 space-y-8">
                {/* Event Header */}
                <div className="opacity-0 animate-fade-in-down">
                    <span className="bg-brand-primary/10 text-brand-primary dark:bg-indigo-500/20 dark:text-indigo-300 font-semibold py-1 px-3 rounded-full text-sm">{event.type}</span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white mt-4">{event.name}</h1>
                    <p className="mt-2 text-lg text-gray-600 dark:text-dark-text">{event.date} &middot; {event.department}</p>
                </div>

                {/* Event Description */}
                <DetailSection title="About the Event" animationDelay="200ms">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{event.longDescription}</p>
                </DetailSection>

                {/* Event Schedule */}
                <DetailSection title="Schedule" animationDelay="400ms">
                    <div className="space-y-3">
                        {event.schedule.map((item, index) => (
                            <div key={index} className="flex items-start">
                                <div className="w-28 flex-shrink-0">
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">{item.day}</p>
                                    <p className="text-sm text-gray-500 dark:text-dark-text">{item.time}</p>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300">{item.event}</p>
                            </div>
                        ))}
                    </div>
                </DetailSection>

                 {/* Prizes Section */}
                <DetailSection title="Prizes" animationDelay="600ms">
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                        {event.prizes.map((prize, index) => <li key={index}>{prize}</li>)}
                    </ul>
                </DetailSection>

                {/* Rules Section */}
                <DetailSection title="Rules" animationDelay="800ms">
                     <ul className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                        {event.rules.map((rule, index) => <li key={index}>{rule}</li>)}
                    </ul>
                </DetailSection>
            </div>

            {/* Right Column: Registration Form */}
            <div className="lg:sticky top-28 h-fit opacity-0 animate-fade-in" style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}>
                 <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg dark:shadow-black/20 p-6">
                    <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-4">Register Now</h3>
                    {isSubmitted ? (
                        <div className="text-center p-8 bg-green-50 dark:bg-green-900/30 rounded-lg">
                            <h4 className="text-xl font-semibold text-green-800 dark:text-green-300">Registration Successful!</h4>
                            <p className="text-green-700 dark:text-green-400 mt-2">Thank you for registering. A confirmation has been sent to your email.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="teamName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Team Name</label>
                                <input id="teamName" type="text" required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg" />
                            </div>
                             <div>
                                <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Team Leader's Email</label>
                                <input id="email" type="email" required className="mt-1 block w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg" />
                            </div>
                            <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
                                Submit Registration
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TechEventDetail;
