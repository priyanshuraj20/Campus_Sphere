/**
 * @file This file contains the Home page component.
 * It serves as the main dashboard of the application, showcasing a welcome message,
 * an auto-scrolling carousel, a "What's New" section with the latest events,
 * and quick links to other features of the app.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Carousel from '../components/Carousel';
import { fests, seminars, techEvents, carouselSlides } from '../data/mockData';
import { CalendarIcon, PresentationChartBarIcon, CodeBracketIcon, NAV_LINKS } from '../constants';

/**
 * The Home page component.
 */
const Home = () => {
    // Get the latest item from each category to display in the "What's New" section.
    // In a real app, this logic would likely be on the backend.
    const latestFest = fests.length > 0 ? fests[0] : null;
    const latestSeminar = seminars.length > 0 ? seminars[0] : null;
    const latestTechEvent = techEvents.length > 0 ? techEvents[0] : null;
    
    // Filter the main navigation links to create the "Explore" section.
    const featureLinks = NAV_LINKS.filter(link => 
        ['/fests', '/seminars', '/tech', '/opportunities', '/clubs', '/alumni'].includes(link.path)
    );

    return (
        <div className="space-y-12">
            {/* Welcome Message with animated gradient text */}
            <div className="text-center p-4 rounded-xl animate-fade-in-down">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-purple-500 to-brand-accent animate-text-gradient leading-tight">
                    WELCOME TO PARUL UNIVERSITY CAMPUS SPHERE
                </h1>
            </div>
            
            {/* Animated Snapshot Lines */}
            <div className="text-center space-y-2 -mt-8">
                <p className="text-lg text-slate-600 dark:text-slate-300 opacity-0 animate-fade-in-down" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
                    Hey Parulites! 👋 Ready to explore?
                </p>
                <p className="text-lg text-slate-500 dark:text-slate-400 opacity-0 animate-fade-in-down" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
                    Let's see what's happening on campus today! ✨
                </p>
            </div>

            {/* Auto-scrolling Carousel of campus images/videos */}
            <div className="animate-fade-in opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
                 <Carousel slides={carouselSlides} />
            </div>

            {/* "What's New" Section: Highlights the latest events. */}
            <div>
                 <h2 
                    className="text-3xl font-bold text-brand-dark dark:text-white mb-8 text-center opacity-0 animate-title-slide-up transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]"
                    style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}
                 >
                    What's New on Campus?
                 </h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Display the latest fest */}
                    {latestFest && (
                        <Link to="/fests" className="block opacity-0 animate-slide-in-up" style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}>
                           <Card
                                title={latestFest.name}
                                description="Check out the latest campus-wide celebration."
                                imageUrl={latestFest.imageUrl}
                            >
                                <div className="flex items-center text-sm text-brand-primary dark:text-indigo-400 font-semibold mt-2">
                                    <CalendarIcon className="h-5 w-5 mr-2" />
                                    <span>Latest Fest & Event</span>
                                </div>
                            </Card>
                        </Link>
                    )}
                    {/* Display the latest seminar */}
                     {latestSeminar && (
                        <Link to="/seminars" className="block opacity-0 animate-slide-in-up" style={{ animationDelay: '1100ms', animationFillMode: 'forwards' }}>
                           <Card
                                title={latestSeminar.topic}
                                description={`Join the talk by ${latestSeminar.speaker.name}.`}
                                imageUrl={latestSeminar.imageUrl}
                            >
                                <div className="flex items-center text-sm text-brand-primary dark:text-indigo-400 font-semibold mt-2">
                                    <PresentationChartBarIcon className="h-5 w-5 mr-2" />
                                    <span>Upcoming Seminar</span>
                                </div>
                           </Card>
                        </Link>
                    )}
                    {/* Display the latest tech event */}
                     {latestTechEvent && (
                        <Link to="/tech" className="block opacity-0 animate-slide-in-up" style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}>
                           <Card
                                title={latestTechEvent.name}
                                description={`A new ${latestTechEvent.type} from the Tech Department.`}
                                imageUrl={latestTechEvent.imageUrl}
                            >
                                <div className="flex items-center text-sm text-brand-primary dark:text-indigo-400 font-semibold mt-2">
                                    <CodeBracketIcon className="h-5 w-5 mr-2" />
                                    <span>Latest Tech Event</span>
                                </div>
                            </Card>
                        </Link>
                    )}
                 </div>
            </div>
            
            {/* "Explore CampusSphere" Section: Quick navigation links */}
            <div>
                <h2 
                    className="text-3xl font-bold text-brand-dark dark:text-white mb-8 text-center opacity-0 animate-title-slide-up transition-all duration-300 hover:text-brand-primary dark:hover:text-indigo-400 hover:[text-shadow:0_0_12px_theme(colors.indigo.400/0.6)]"
                    style={{ animationDelay: '1300ms', animationFillMode: 'forwards' }}
                >
                    Explore CampusSphere
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {featureLinks.map((link, index) => (
                        <Link 
                            to={link.path}
                            key={link.name}
                            className="opacity-0 animate-slide-in-up group flex flex-col items-center justify-center text-center p-4 sm:p-6 bg-white dark:bg-dark-card rounded-2xl shadow-lg hover:shadow-xl dark:shadow-black/30 hover:shadow-brand-primary/20 dark:hover:shadow-brand-primary/20 transition-all duration-300 transform hover:-translate-y-2"
                            // Staggered animation for each feature link
                            style={{ animationDelay: `${1400 + index * 100}ms`, animationFillMode: 'forwards' }}
                        >
                            <div className="bg-brand-primary/10 dark:bg-indigo-500/20 p-4 rounded-full transition-all duration-300 group-hover:bg-brand-primary/20 dark:group-hover:bg-indigo-500/30 group-hover:scale-110">
                                <link.icon className="h-7 w-7 sm:h-8 sm:w-8 text-brand-primary dark:text-indigo-300 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                            </div>
                            <h3 className="mt-4 text-xs sm:text-sm font-bold text-brand-dark dark:text-white leading-tight">{link.name}</h3>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
