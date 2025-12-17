/**
 * @file This file contains the main Opportunities page component.
 * It acts as a hub or landing page for the career section, guiding users
 * to either the Internships page or the Placements page.
 */

import React from 'react';
import { Link } from 'react-router-dom';

// --- Local SVG Icon Components for this page ---
const LightbulbIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-1.5c1.5-1.5 1.5-3.75 0-5.25S9.75 4.5 8.25 6s-1.5 3.75 0 5.25c.31.31.65.58 1.01.8l-1.01.814a6.043 6.043 0 0 0-4.032 5.688 6 6 0 0 0 11.976 0Z" /></svg>
);

const RocketLaunchIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a6 6 0 0 1 7.38-5.84m-2.56 5.84a6 6 0 0 1-7.38 5.84m-5.84-7.38a6 6 0 0 1 5.84-7.38v4.82m-5.84 2.56a6 6 0 0 1-7.38-5.84m2.56 5.84a6 6 0 0 1 7.38-5.84" /></svg>
);

/**
 * Props for the CareerHubCard component.
 */
interface CareerHubCardProps {
  to: string;
  icon: React.ElementType;
  title: string;
  description: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A specialized card component for the career hub page.
 * @param {CareerHubCardProps} props - The props for the component.
 */
const CareerHubCard = ({ to, icon: Icon, title, description, className, style }: CareerHubCardProps) => (
    <Link 
        to={to} 
        className={`group block p-8 rounded-2xl transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-brand-primary/30 ${className}`}
        style={style}
    >
        <div className="flex flex-col items-center text-center">
            <div className="p-5 rounded-full bg-white/30 dark:bg-white/10 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-12 w-12 text-white" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-white">{title}</h2>
            <p className="mt-2 text-white/80">{description}</p>
            <div className="mt-6 px-6 py-2 text-sm font-semibold text-white bg-white/20 rounded-full transition-all duration-300 group-hover:bg-white/30">
                Explore Now &rarr;
            </div>
        </div>
    </Link>
);

/**
 * The Opportunities (Career Hub) page component.
 */
const Opportunities = () => {
    return (
        <div className="space-y-8 text-center">
            {/* Page Header */}
            <div className="opacity-0 animate-title-slide-up">
                <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]">Start Your Career Journey</h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-dark-text max-w-2xl mx-auto">
                    Explore exclusive internships and placement drives. Your next big opportunity awaits.
                </p>
            </div>
            {/* Grid of navigation cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-8">
                <CareerHubCard
                    to="/internships"
                    icon={LightbulbIcon}
                    title="Looking for Internships?"
                    description="Gain valuable industry experience and kickstart your professional life."
                    className="bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 shadow-blue-500/30 opacity-0 animate-slide-in-up"
                    style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
                />
                <CareerHubCard
                    to="/placements-drive"
                    icon={RocketLaunchIcon}
                    title="Placement Drives"
                    description="Find your dream job with top companies hiring directly from campus."
                    className="bg-gradient-to-br from-emerald-500 to-green-600 dark:from-emerald-600 dark:to-green-700 shadow-emerald-500/30 opacity-0 animate-slide-in-up"
                    style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
                />
            </div>
        </div>
    );
};

export default Opportunities;