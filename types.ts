


import type * as React from 'react';

export interface Fest {
  id: number;
  name: string;
  description: string;
  date: string;
  registrationLink: string;
  sponsors: string[];
  imageUrl: string;
}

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

export interface Club {
  id: number;
  name: string;
  description: string;
  joinInfo: string;
  leaders: string[];
  activities: string[];
  imageUrl: string;
}

export interface TechEvent {
  id: number;
  name: string;
  type: 'Hackathon' | 'Competition' | 'Workshop';
  description: string;
  date: string;
  department: string;
  registrationLink: string;
  imageUrl: string;
}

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

export interface NavLinkInfo {
  path: string;
  name: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
}

export interface CarouselSlide {
  id: number;
  type: 'image' | 'video';
  src: string;
  alt: string;
  title: string;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  type: 'Fest' | 'Seminar' | 'Tech';
  date: string;
  path: string;
}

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
  linkedinUrl?: string;
  twitterUrl?: string;
}