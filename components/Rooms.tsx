
import React from 'react';
import { ROOMS } from '../constants';
import RoomCard from './RoomCard';

const Rooms: React.FC = () => {
  return (
    <section id="rooms" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Our Rooms & Suites</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Each of our rooms is designed with your comfort in mind, featuring elegant decor and modern amenities to make your stay perfect.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
