
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#', label: 'Home' },
    { href: '#rooms', label: 'Rooms' },
    { href: '#about', label: 'About Us' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-yellow-600">
          Hotel HR
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-gray-600 hover:text-yellow-600 transition-colors">
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="bg-yellow-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-yellow-700 transition-all duration-300 shadow-lg"
          >
            Book Now
          </a>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="block text-center py-2 px-4 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 transition-colors">
              {link.label}
            </a>
          ))}
          <div className="mt-4 text-center">
            <a
              href="#"
              className="bg-yellow-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-yellow-700 transition-all duration-300 shadow-lg inline-block"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
