
import React from 'react';
import type { Room, Testimonial } from './types';

// SVG Icons as React Components
const WifiIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.555a5.5 5.5 0 017.778 0M12 20.25a.75.75 0 100-1.5.75.75 0 000 1.5zM4.636 13.182a9 9 0 0112.728 0"></path></svg>
);

const TvIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2zM12 17v-1m0-3h.01"></path></svg>
);

const AcIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.5v3m-3.536 1.464l2.122 2.122M4.5 12h3m1.464 3.536l2.122-2.122M12 19.5v-3m3.536-1.464l-2.122-2.122M19.5 12h-3m-1.464-3.536l-2.122 2.122M12 12a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path></svg>
);

const BedIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6zM6 10V7a2 2 0 012-2h8a2 2 0 012 2v3"></path></svg>
);

const BathIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6c-3.313 0-6 2.687-6 6v2a2 2 0 002 2h8a2 2 0 002-2v-2c0-3.313-2.687-6-6-6zM9 9a1 1 0 11-2 0 1 1 0 012 0zm6 0a1 1 0 11-2 0 1 1 0 012 0zM7 19v2m10-2v2"></path></svg>
);

// Rooms Data
export const ROOMS: Room[] = [
  {
    id: 1,
    name: 'Junior Suite',
    price: 150,
    image: 'https://picsum.photos/seed/hotel1/800/600',
    features: [
      { name: 'King Bed', icon: BedIcon },
      { name: 'Free Wifi', icon: WifiIcon },
      { name: 'Air Conditioning', icon: AcIcon },
      { name: 'HD TV', icon: TvIcon },
      { name: 'Private Bathroom', icon: BathIcon },
    ],
  },
  {
    id: 2,
    name: 'Family Room',
    price: 220,
    image: 'https://picsum.photos/seed/hotel2/800/600',
    features: [
      { name: 'Queen & Twin Bed', icon: BedIcon },
      { name: 'Free Wifi', icon: WifiIcon },
      { name: 'Air Conditioning', icon: AcIcon },
      { name: 'HD TV', icon: TvIcon },
      { name: 'Private Bathroom', icon: BathIcon },
    ],
  },
  {
    id: 3,
    name: 'Deluxe Room',
    price: 185,
    image: 'https://picsum.photos/seed/hotel3/800/600',
    features: [
      { name: 'King Bed', icon: BedIcon },
      { name: 'Free Wifi', icon: WifiIcon },
      { name: 'Air Conditioning', icon: AcIcon },
      { name: 'HD TV', icon: TvIcon },
      { name: 'Private Bathroom', icon: BathIcon },
    ],
  },
];

// Testimonials Data
export const TESTIMONIALS: Testimonial[] = [
    {
      id: 1,
      quote: "An absolutely unforgettable experience. The service was impeccable from the moment we arrived. The rooms are spacious, clean, and offer breathtaking views. We will definitely be coming back!",
      author: "Jessica M.",
      image: "https://picsum.photos/seed/person1/200/200"
    },
];
