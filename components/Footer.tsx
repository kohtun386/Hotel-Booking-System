
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-gray-300 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* About Hotel */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Hotel HR</h3>
            <p className="text-gray-400">
              Experience the pinnacle of luxury and comfort. Your perfect getaway awaits.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Home</a></li>
              <li><a href="#rooms" className="hover:text-yellow-400 transition-colors">Rooms</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li><p>123 Luxury Lane, Cityville, 54321</p></li>
              <li><a href="tel:+1234567890" className="hover:text-yellow-400 transition-colors">(123) 456-7890</a></li>
              <li><a href="mailto:info@hotelhr.com" className="hover:text-yellow-400 transition-colors">info@hotelhr.com</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Stay up to date with our latest offers.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full px-4 py-2 rounded-l-md text-gray-800 focus:outline-none"
              />
              <button 
                type="submit" 
                className="bg-yellow-600 text-white px-4 py-2 rounded-r-md hover:bg-yellow-700 transition-colors"
              >
                Sub
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hotel HR. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
