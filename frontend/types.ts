/**
 * @file This file contains all the TypeScript type definitions and interfaces
 * used across the CampusSphere application. Centralizing types helps with
 * consistency and maintainability.
 */

import type * as React from 'react';

/**
 * Represents a university fest or event.
 */
export interface Fest {
  id: number;
  name: string;
  description: string;
  date: string;
  registrationLink: string;
  sponsors: string[];
  imageUrl: string;
}

/**
 * Represents a seminar or workshop.
 */
export interface Seminar {
  id: number;
  topic: string;
  summary: string;
  date: string;
  speaker: {
    name: string;
    title: string;
  };
  registrationLink: string;
  imageUrl: string;
}

/**
 * Represents a student club.
 */
export interface Club {
  id: number;
  name: string;
  description: string;
  joinInfo: string;
  leaders: string[];
  activities: string[];
  imageUrl: string;
}

/**
 * Represents a technical event, such as a hackathon or competition.
 */
export interface TechEvent {
  id: number;
  name: string;
  type: 'Hackathon' | 'Competition' | 'Workshop';
  description: string; // Short description for cards
  date: string;
  department: string;
  registrationLink: string;
  imageUrl: string;
  longDescription: string; // Detailed description for the event page
  prizes: string[]; // List of prizes
  schedule: { day: string; time: string; event: string }[]; // Event schedule
  rules: string[]; // List of rules
}

/**
 * Represents a job or internship opportunity.
 */
export interface Opportunity {
  id: number;
  title: string;
  company: string;
  companyLogoUrl: string;
  type: 'Internship' | 'Placement';
  location: 'On-Campus' | 'Off-Campus';
  deadline: string;
  applyLink: string;
  description: string;
  department: string;
}

/**
 * Defines the structure for a navigation link in the sidebar.
 */
export interface NavLinkInfo {
  path: string;
  name: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
}

/**
 * Defines the structure for a social media link, used in the footer.
 */
export interface SocialLink {
  name: string;
  url: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
}

/**
 * Represents a slide in the homepage carousel. Can be an image or a video.
 */
export interface CarouselSlide {
  id: number;
  type: 'image' | 'video';
  src: string;
  alt: string;
  title: string;
  description: string;
}

/**
 * Represents a notification item in the header panel.
 */
export interface Notification {
  id: string;
  title: string;
  type: 'Fest' | 'Seminar' | 'Tech';
  date: string;
  path: string;
}

/**
 * Represents an alumni profile.
 */
export interface Alumni {
  id: number;
  name: string;
  photoUrl: string;
  passoutYear: number;
  company: string;
  companyLogoUrl: string;
  position: string;
  bio: string;
  department: string;
  linkedinUrl?: string; // Optional LinkedIn profile URL
  twitterUrl?: string;  // Optional Twitter (X) profile URL
}
