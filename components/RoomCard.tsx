
import React from 'react';
import type { Room } from '../types';

interface RoomCardProps {
  room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
      <div className="relative">
        <img src={room.image} alt={room.name} className="w-full h-60 object-cover" />
        <div className="absolute top-0 right-0 bg-yellow-600 text-white px-4 py-2 font-bold rounded-bl-lg">
          ${room.price} <span className="font-normal text-sm">/ night</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{room.name}</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-gray-600 mb-4">
          {room.features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <feature.icon className="w-5 h-5 text-yellow-600" />
              <span>{feature.name}</span>
            </div>
          ))}
        </div>
        <a 
          href="#" 
          className="inline-block mt-4 w-full text-center bg-gray-800 text-white font-semibold py-3 rounded-md hover:bg-yellow-600 transition-colors duration-300"
        >
          Book Now
        </a>
      </div>
    </div>
  );
};

export default RoomCard;
