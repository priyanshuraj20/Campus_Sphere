/**
 * @file This file contains all the mock data for the application.
 * In a real-world scenario, this data would be fetched from a backend API.
 * Using mock data allows for rapid front-end development and testing without a live backend.
 */

import type { Fest, Seminar, Club, TechEvent, Opportunity, CarouselSlide, Alumni } from '../types';

/**
 * Mock data for university fests.
 */
export const fests: Fest[] = [
  {
    id: 1,
    name: 'TechNova 2024',
    description: 'The annual tech fest featuring competitions, workshops, and talks from industry leaders. A confluence of innovation and technology.',
    date: 'October 26-28, 2024',
    registrationLink: '#',
    sponsors: ['Google', 'Microsoft', 'Amazon'],
    imageUrl: 'https://picsum.photos/seed/technova/800/600',
  },
  {
    id: 2,
    name: 'Crescendo 2024',
    description: 'The grand cultural festival of the university. Experience music, dance, drama, and art from talented students across the country.',
    date: 'November 15-17, 2024',
    registrationLink: '#',
    sponsors: ['Coca-Cola', 'Red Bull'],
    imageUrl: 'https://picsum.photos/seed/crescendo/800/600',
  },
  {
    id: 3,
    name: 'E-Summit 2024',
    description: 'A platform for budding entrepreneurs to connect, learn, and pitch their ideas to venture capitalists and angel investors.',
    date: 'December 5-6, 2024',
    registrationLink: '#',
    sponsors: ['Sequoia Capital', 'Y Combinator'],
    imageUrl: 'https://picsum.photos/seed/esummit/800/600',
  },
];

/**
 * Mock data for seminars.
 */
export const seminars: Seminar[] = [
  {
    id: 1,
    topic: 'The Future of Artificial Intelligence',
    summary: 'Explore the latest trends in AI, including large language models, generative AI, and their impact on various industries.',
    date: 'October 30, 2024',
    speaker: {
      name: 'Dr. Evelyn Reed',
      title: 'Chief AI Scientist, Innovate Corp',
    },
    registrationLink: '#',
    imageUrl: 'https://picsum.photos/seed/ai/800/600',
  },
  {
    id: 2,
    topic: 'Quantum Computing: The Next Frontier',
    summary: 'An introductory seminar on the principles of quantum computing and its potential to solve complex problems.',
    date: 'November 8, 2024',
    speaker: {
      name: 'Prof. Kenji Tanaka',
      title: 'Head of Quantum Research, University',
    },
    registrationLink: '#',
    imageUrl: 'https://picsum.photos/seed/quantum/800/600',
  },
];

/**
 * Mock data for student clubs.
 */
export const clubs: Club[] = [
  {
    id: 1,
    name: 'The Coding Society',
    description: 'A community for students passionate about programming, competitive coding, and software development.',
    joinInfo: 'Attend our weekly meetings on Wednesdays at 6 PM in the CS building or sign up on our website.',
    leaders: ['Alice Johnson (President)', 'Bob Williams (VP)'],
    activities: ['Weekly Coding Contests', 'Project Development Sessions', 'Guest Lectures'],
    imageUrl: 'https://picsum.photos/seed/codingclub/800/600',
  },
  {
    id: 2,
    name: 'Debate and Oratory Club',
    description: 'Hone your public speaking and critical thinking skills. We participate in various national and international debate competitions.',
    joinInfo: 'Auditions held at the beginning of each semester. Follow our social media for updates.',
    leaders: ['Carol White (Captain)', 'David Green (Secretary)'],
    activities: ['Parliamentary Debates', 'Model United Nations (MUN)', 'Extempore Competitions'],
    imageUrl: 'https://picsum.photos/seed/debateclub/800/600',
  },
  {
    id: 3,
    name: 'Astronomy Club "Stargazers"',
    description: 'Explore the cosmos with us! We organize observation nights, workshops on astrophotography, and talks about celestial events.',
    joinInfo: 'Open to all students. Just show up to our bi-weekly gatherings.',
    leaders: ['Eve Adams (Coordinator)'],
    activities: ['Telescope Handling Workshops', 'Meteor Shower Observation Nights', 'Planetarium Visits'],
    imageUrl: 'https://picsum.photos/seed/astronomy/800/600',
  },
];

/**
 * Mock data for tech department events.
 */
export const techEvents: TechEvent[] = [
  {
    id: 1,
    name: 'HackSphere 2024',
    type: 'Hackathon',
    description: 'A 36-hour non-stop coding marathon where you build innovative solutions to real-world problems. Exciting prizes to be won!',
    date: 'November 22-24, 2024',
    department: 'Computer Science & Engineering',
    registrationLink: '#',
    imageUrl: 'https://picsum.photos/seed/hacksphere/800/600',
    longDescription: 'HackSphere is Parul University\'s flagship hackathon, bringing together the brightest minds to solve pressing challenges through technology. Participants will have 36 hours to ideate, design, and build a prototype from scratch. Mentors from top tech companies will be available to guide teams. The event will culminate in a presentation to a panel of esteemed judges. Food, drinks, and sleeping arrangements will be provided.',
    prizes: ['1st Place: $5,000 + Internship Opportunities', '2nd Place: $2,500 + Latest Gadgets', '3rd Place: $1,000 + Tech Merchandise', 'Best Fresher Team: Special Recognition and Swag'],
    schedule: [
      { day: 'Day 1', time: '6:00 PM', event: 'Opening Ceremony & Theme Announcement' },
      { day: 'Day 1', time: '7:00 PM', event: 'Hacking Begins' },
      { day: 'Day 2', time: '1:00 PM', event: 'Mid-Point Check-in & Mentor Review' },
      { day: 'Day 3', time: '7:00 AM', event: 'Hacking Ends & Project Submission' },
      { day: 'Day 3', time: '9:00 AM', event: 'Project Expo & Judging' },
      { day: 'Day 3', time: '1:00 PM', event: 'Closing Ceremony & Prize Distribution' },
    ],
    rules: ['Teams can have 2-4 members.', 'All code must be written during the event.', 'Projects will be judged based on innovation, impact, technical complexity, and presentation.', 'Plagiarism will result in immediate disqualification.'],
  },
  {
    id: 2,
    name: 'RoboWars',
    type: 'Competition',
    description: 'Design, build, and battle your robots in our custom-built arena. May the best machine win!',
    date: 'December 1, 2024',
    department: 'Mechanical & Electrical Engineering',
    registrationLink: '#',
    imageUrl: 'https://picsum.photos/seed/robowars/800/600',
    longDescription: 'RoboWars is the ultimate test of engineering prowess. Teams are challenged to design and construct a remote-controlled robot to compete in a head-to-head combat tournament. The competition will follow a knockout format in a specially designed arena with hazards. This is a chance to showcase your skills in mechanical design, electronics, and strategy.',
    prizes: ['Winner: $2,000 + Trophy', 'Runner-up: $1,000', 'Best Design Award: $500'],
    schedule: [
      { day: 'Day 1', time: '9:00 AM', event: 'Team Check-in & Robot Inspection' },
      { day: 'Day 1', time: '10:00 AM', event: 'Round 1 Matches' },
      { day: 'Day 1', time: '1:00 PM', event: 'Quarter-Finals' },
      { day: 'Day 1', time: '3:00 PM', event: 'Semi-Finals' },
      { day: 'Day 1', time: '4:30 PM', event: 'Final Battle' },
      { day: 'Day 1', time: '5:00 PM', event: 'Award Ceremony' },
    ],
    rules: ['Robot weight must not exceed 15kg.', 'Only remote-controlled robots are allowed; no autonomous bots.', 'Certain weapons (e.g., projectiles, fire) are prohibited.', 'A full rulebook will be provided upon registration.'],
  },
];

/**
 * Mock data for placement and internship opportunities.
 */
export const opportunities: Opportunity[] = [
  {
    id: 1,
    title: 'Software Engineer Intern',
    company: 'Google',
    companyLogoUrl: 'https://logo.clearbit.com/google.com',
    type: 'Internship',
    location: 'Off-Campus',
    deadline: 'October 31, 2024',
    applyLink: '#',
    description: 'Work on our core products. Strong programming skills in Python or Java required.',
    department: 'Computer Science',
  },
  {
    id: 2,
    title: 'Data Analyst',
    company: 'Amazon',
    companyLogoUrl: 'https://logo.clearbit.com/amazon.com',
    type: 'Placement',
    location: 'On-Campus',
    deadline: 'November 5, 2024',
    applyLink: '#',
    description: 'Join our campus drive. We are looking for sharp minds to derive insights from complex datasets.',
    department: 'Data Science',
  },
  {
    id: 3,
    title: 'Product Manager Intern',
    company: 'Microsoft',
    companyLogoUrl: 'https://logo.clearbit.com/microsoft.com',
    type: 'Internship',
    location: 'Off-Campus',
    deadline: 'November 10, 2024',
    applyLink: '#',
    description: 'Define product roadmaps, work with cross-functional teams, and help build the next generation of products.',
    department: 'Business Administration',
  },
  {
    id: 4,
    title: 'Business Development Associate',
    company: 'Salesforce',
    companyLogoUrl: 'https://logo.clearbit.com/salesforce.com',
    type: 'Placement',
    location: 'On-Campus',
    deadline: 'November 12, 2024',
    applyLink: '#',
    description: 'Drive business growth by identifying new opportunities and building relationships with clients.',
    department: 'Business Administration',
  },
  {
    id: 5,
    title: 'Frontend Developer Intern',
    company: 'Netflix',
    companyLogoUrl: 'https://logo.clearbit.com/netflix.com',
    type: 'Internship',
    location: 'Off-Campus',
    deadline: 'November 20, 2024',
    applyLink: '#',
    description: 'Help build beautiful and performant user interfaces for millions of users worldwide using modern web technologies.',
    department: 'Computer Science',
  },
  {
    id: 6,
    title: 'Cloud Engineer',
    company: 'Oracle',
    companyLogoUrl: 'https://logo.clearbit.com/oracle.com',
    type: 'Placement',
    location: 'On-Campus',
    deadline: 'November 18, 2024',
    applyLink: '#',
    description: 'Design and manage cloud infrastructure for enterprise clients.',
    department: 'Computer Science',
  },
  {
    id: 7,
    title: 'Marketing Intern',
    company: 'Zomato',
    companyLogoUrl: 'https://logo.clearbit.com/zomato.com',
    type: 'Internship',
    location: 'Off-Campus',
    deadline: 'November 25, 2024',
    applyLink: '#',
    description: 'Assist in creating and executing marketing campaigns for new product launches.',
    department: 'Marketing',
  },
];

/**
 * Mock data for the homepage carousel slides.
 */
export const carouselSlides: CarouselSlide[] = [
  {
    id: 1,
    type: 'image',
    src: 'https://picsum.photos/seed/pugate/1200/800',
    alt: 'Parul University Main Gate',
    title: 'A Grand Welcome',
    description: 'The stunning entrance to Parul University.'
  },
  {
    id: 2,
    type: 'image',
    src: 'https://picsum.photos/seed/pustudent/1200/800',
    alt: 'Student studying on campus',
    title: 'Vibrant Student Life',
    description: 'A thriving environment for learning and growth.'
  },
  {
    id: 3,
    type: 'image',
    src: 'https://picsum.photos/seed/puplacements/1200/800',
    alt: 'Large group of placed students',
    title: 'Infinite Dreams Fulfilled',
    description: 'Celebrating the success of our placement drives.'
  },
];

/**
 * Mock data for alumni profiles.
 */
export const alumni: Alumni[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    photoUrl: 'https://picsum.photos/seed/priya/200',
    passoutYear: 2018,
    company: 'Google',
    companyLogoUrl: 'https://logo.clearbit.com/google.com',
    position: 'Software Engineer II',
    bio: 'Passionate about building scalable systems and working on cloud technologies. Happy to guide students on interview preparation and career growth.',
    department: 'Computer Science',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    photoUrl: 'https://picsum.photos/seed/rohan/200',
    passoutYear: 2019,
    company: 'Microsoft',
    companyLogoUrl: 'https://logo.clearbit.com/microsoft.com',
    position: 'Product Manager',
    bio: 'Focused on creating user-centric products. I can help with resume reviews and provide insights into the role of a PM in big tech.',
    department: 'Business Administration',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 3,
    name: 'Anjali Desai',
    photoUrl: 'https://picsum.photos/seed/anjali/200',
    passoutYear: 2020,
    company: 'Amazon',
    companyLogoUrl: 'https://logo.clearbit.com/amazon.com',
    position: 'Data Scientist',
    bio: 'Working on machine learning models for e-commerce. Can offer advice on data science projects and breaking into the field.',
    department: 'Computer Science',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 4,
    name: 'Vikram Singh',
    photoUrl: 'https://picsum.photos/seed/vikram/200',
    passoutYear: 2017,
    company: 'Netflix',
    companyLogoUrl: 'https://logo.clearbit.com/netflix.com',
    position: 'Senior UI/UX Designer',
    bio: 'I specialize in creating intuitive and beautiful user interfaces. Available for portfolio reviews and discussions on design thinking.',
    department: 'Design',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 5,
    name: 'Sunita Patil',
    photoUrl: 'https://picsum.photos/seed/sunita/200',
    passoutYear: 2021,
    company: 'Tesla',
    companyLogoUrl: 'https://logo.clearbit.com/tesla.com',
    position: 'Firmware Engineer',
    bio: 'Working at the intersection of hardware and software for electric vehicles. Reach out for questions about embedded systems.',
    department: 'Electrical Engineering',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 6,
    name: 'Amit Kumar',
    photoUrl: 'https://picsum.photos/seed/amit/200',
    passoutYear: 2019,
    company: 'Salesforce',
    companyLogoUrl: 'https://logo.clearbit.com/salesforce.com',
    position: 'Cloud Solutions Architect',
    bio: 'Helping businesses leverage the power of the cloud. I can provide guidance on cloud certifications and career paths.',
    department: 'Computer Science',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 7,
    name: 'Neha Reddy',
    photoUrl: 'https://picsum.photos/seed/neha/200',
    passoutYear: 2022,
    company: 'Adobe',
    companyLogoUrl: 'https://logo.clearbit.com/adobe.com',
    position: 'Frontend Developer',
    bio: 'Building creative tools with React and TypeScript. Let\'s connect if you want to talk about modern web development.',
    department: 'Computer Science',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 8,
    name: 'Sameer Khan',
    photoUrl: 'https://picsum.photos/seed/sameer/200',
    passoutYear: 2016,
    company: 'Oracle',
    companyLogoUrl: 'https://logo.clearbit.com/oracle.com',
    position: 'Database Administrator',
    bio: 'Managing and optimizing large-scale databases. Happy to discuss database design and performance tuning.',
    department: 'Computer Science',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 9,
    name: 'Kavita Iyer',
    photoUrl: 'https://picsum.photos/seed/kavita/200',
    passoutYear: 2020,
    company: 'Intel',
    companyLogoUrl: 'https://logo.clearbit.com/intel.com',
    position: 'Hardware Engineer',
    bio: 'Designing the next generation of processors. I can offer insights into VLSI and computer architecture roles.',
    department: 'Electrical Engineering',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 10,
    name: 'Rajesh Gupta',
    photoUrl: 'https://picsum.photos/seed/rajesh/200',
    passoutYear: 2018,
    company: 'Uber',
    companyLogoUrl: 'https://logo.clearbit.com/uber.com',
    position: 'Mobile Developer (Android)',
    bio: 'Building the Uber app for millions of users. Feel free to connect for anything related to Android development and Kotlin.',
    department: 'Computer Science',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 11,
    name: 'Meera Patel',
    photoUrl: 'https://picsum.photos/seed/meera/200',
    passoutYear: 2021,
    company: 'Zomato',
    companyLogoUrl: 'https://logo.clearbit.com/zomato.com',
    position: 'Marketing Manager',
    bio: 'Crafting marketing strategies in the fast-paced food tech industry. Happy to chat about marketing and brand building.',
    department: 'Business Administration',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
  {
    id: 12,
    name: 'Arjun Reddy',
    photoUrl: 'https://picsum.photos/seed/arjun/200',
    passoutYear: 2019,
    company: 'Siemens',
    companyLogoUrl: 'https://logo.clearbit.com/siemens.com',
    position: 'Mechanical Engineer',
    bio: 'Working on industrial automation and robotics. I can provide guidance on core engineering roles.',
    department: 'Mechanical Engineering',
    linkedinUrl: '#',
    twitterUrl: '#'
  },
];
