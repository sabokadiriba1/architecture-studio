// src/components/Footer/Footer.js
import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiStar, FiFacebook, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  // Replace invalid href values with actual links or buttons
  const socialLinks = [
    { icon: FiFacebook, href: "https://facebook.com/ostar", label: 'Facebook' },
    { icon: FiTwitter, href: "https://twitter.com/ostar", label: 'Twitter' },
    { icon: FiInstagram, href: "https://instagram.com/ostar", label: 'Instagram' },
    { icon: FiLinkedin, href: "https://linkedin.com/company/ostar", label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-10 h-10 bg-primary-gold rounded-full flex items-center justify-center">
                  <FiStar className="text-white" size={20} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary-blue rounded-full border-2 border-gray-900"></div>
              </div>
              <div>
                <span className="text-xl font-bold block leading-tight">
                  OSTAR
                </span>
                <span className="text-xs text-primary-gold font-medium block leading-tight">
                  ADVERT & EVENT ORGANIZER
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Creating unforgettable experiences and impactful advertising campaigns in Addis Ababa, Ethiopia. 
              We transform your vision into reality with creativity and precision.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-gold hover:text-gray-900 transition-all"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Portfolio', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-primary-gold transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <p>Bole Road</p>
              <p>Addis Ababa, Ethiopia</p>
              <p>info@ostaradvert.com</p>
              <p>+251 91 234 5678</p>
              <p>Mon - Fri: 9:00 - 18:00</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} OSTAR ADVERT & EVENT ORGANIZER. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <button 
              onClick={() => console.log('Privacy Policy clicked')}
              className="text-gray-400 hover:text-primary-gold text-sm transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => console.log('Terms of Service clicked')}
              className="text-gray-400 hover:text-primary-gold text-sm transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-gold rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-40"
      >
        <FiArrowUp size={20} className="text-gray-900" />
      </motion.button>
    </footer>
  );
};

export default Footer;