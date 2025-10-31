
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const testimonial = TESTIMONIALS[0]; // Displaying the first testimonial

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">What Our Guests Say</h2>
          <p className="text-gray-600 mt-4">Stories from our valued guests.</p>
        </div>
        <div className="max-w-3xl mx-auto bg-gray-50 p-8 rounded-lg shadow-xl text-center">
            <img 
                src={testimonial.image} 
                alt={testimonial.author}
                className="w-24 h-24 rounded-full mx-auto -mt-20 mb-6 border-4 border-white shadow-lg"
            />
          <p className="text-gray-600 italic text-lg leading-relaxed mb-6">
            "{testimonial.quote}"
          </p>
          <p className="font-bold text-yellow-600 text-xl">{testimonial.author}</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
