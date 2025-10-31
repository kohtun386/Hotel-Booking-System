
import React from 'react';

export interface Room {
  id: number;
  name: string;
  price: number;
  image: string;
  features: Feature[];
}

export interface Feature {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  image: string;
}
