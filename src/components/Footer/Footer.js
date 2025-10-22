// src/components/Footer/Footer.js
import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiMessageCircle, FiMail, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FiFacebook,
      href: "https://facebook.com/ifaboruschool",
      label: 'Facebook'
    },
    {
      icon: FiMessageCircle,
      href: "https://t.me/ifaboruschool",
      label: 'Telegram'
    },
    {
      icon: FiMail,
      href: "mailto:info@ifaboruschool.edu.et",
      label: 'Email'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">IB</span>
              </div>
              <span className="text-xl font-bold font-poppins">Ifa Boru School</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Providing quality education from Kindergarten through Secondary School. 
              Shaping bright minds for the future since 1995.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-blue hover:text-white transition-all"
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
              {['Home', 'About', 'Programs', 'Admissions', 'News', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-primary-blue transition-colors"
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
              <p>Bole Road, Addis Ababa</p>
              <p>Ethiopia</p>
              <p>+251 11 123 4567</p>
              <p>info@ifaboruschool.edu.et</p>
              <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Ifa Boru School. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 hover:text-primary-blue text-sm transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-gray-400 hover:text-primary-blue text-sm transition-colors cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-blue rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-40"
      >
        <FiArrowUp size={20} className="text-white" />
      </motion.button>
    </footer>
  );
};

export default Footer;