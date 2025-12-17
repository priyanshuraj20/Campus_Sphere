/**
 * @file This file contains the Carousel component.
 * It's a reusable component for displaying a series of images or videos
 * with auto-play functionality, navigation arrows, and pagination dots.
 */

import React, { useState, useEffect, useCallback } from 'react';
import type { CarouselSlide } from '../types';

/**
 * Props for the Carousel component.
 */
interface CarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number; // Optional: Interval for auto-play in milliseconds.
}

/**
 * The main Carousel component.
 * @param {CarouselProps} props - The props for the component.
 */
const Carousel = ({ slides, autoPlayInterval = 5000 }: CarouselProps) => {
  // State to track the currently active slide index.
  const [currentIndex, setCurrentIndex] = useState(0);

  /**
   * Memoized function to navigate to the previous slide.
   * Wraps around from the first to the last slide.
   */
  const goToPrevious = useCallback(() => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, slides.length]);

  /**
   * Memoized function to navigate to the next slide.
   * Wraps around from the last to the first slide.
   */
  const goToNext = useCallback(() => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, slides.length]);

  /**
   * Function to navigate directly to a specific slide index.
   * @param {number} slideIndex - The index of the slide to navigate to.
   */
  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };
  
  // useEffect hook to handle the auto-play functionality.
  useEffect(() => {
    // Set up a timer to call goToNext after the specified interval.
    const timer = setTimeout(goToNext, autoPlayInterval);
    // Cleanup the timer when the component unmounts or currentIndex changes.
    return () => clearTimeout(timer);
  }, [currentIndex, goToNext, autoPlayInterval]);

  // Don't render anything if there are no slides.
  if (!slides || slides.length === 0) {
    return null;
  }

  return (
    <div className="relative h-64 md:h-96 w-full rounded-2xl shadow-2xl overflow-hidden group">
      {/* Container for all slides */}
      <div className="w-full h-full relative">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            // Use opacity to create a cross-fade transition effect.
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0'}`}
          >
            {/* Conditionally render a video or an image based on the slide type. */}
            {slide.type === 'video' ? (
              <video 
                src={slide.src} 
                className="w-full h-full object-cover" 
                autoPlay 
                loop 
                muted 
                playsInline // Important for auto-play on mobile devices.
              />
            ) : (
              <img src={slide.src} alt={slide.alt} className="w-full h-full object-cover" />
            )}
             {/* Gradient overlay for better text readability */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
             {/* Slide caption */}
             <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white z-20">
                <h3 className="text-2xl md:text-4xl font-extrabold">{slide.title}</h3>
                <p className="mt-1 md:mt-2 text-sm md:text-lg">{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows (visible on hover) */}
      <button onClick={goToPrevious} className="absolute top-1/2 left-3 z-20 -translate-y-1/2 p-2 bg-black/30 rounded-full text-white hover:bg-black/50 transition-all opacity-0 group-hover:opacity-100 focus:outline-none">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button onClick={goToNext} className="absolute top-1/2 right-3 z-20 -translate-y-1/2 p-2 bg-black/30 rounded-full text-white hover:bg-black/50 transition-all opacity-0 group-hover:opacity-100 focus:outline-none">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, slideIndex) => (
          <button
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            // Style the active dot differently to indicate the current slide.
            className={`h-2 w-2 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'bg-white w-4' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;