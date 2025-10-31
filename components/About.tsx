
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/lobby/800/700" 
              alt="Hotel Lobby" 
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Enjoy a Luxury Experience</h2>
            <p className="text-yellow-600 text-lg font-semibold mb-6">Discover a world of comfort and elegance.</p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Welcome to Hotel HR, where luxury meets comfort in the heart of the city. Our hotel is designed to provide you with an unparalleled experience, blending modern amenities with classic elegance. 
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Whether you are here for business or leisure, our dedicated staff is committed to making your stay memorable. From our finely appointed rooms to our world-class dining, every detail is crafted for your enjoyment.
            </p>
            <a 
              href="#" 
              className="bg-yellow-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-yellow-700 transition-all duration-300 shadow-lg"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
