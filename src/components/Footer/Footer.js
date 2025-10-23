// src/components/Footer/Footer.js
import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageCircle, FiMail, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Web Development',
    'E-Commerce Solutions',
    'Business Websites',
    'Portfolio Sites',
    'Custom Applications',
    'Website Maintenance'
  ];

  return (
    <footer className="bg-primary-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-accent-cyan rounded-full flex items-center justify-center">
                <span className="text-primary-blue font-bold text-lg">DT</span>
              </div>
              <div>
                <span className="text-xl font-bold font-poppins block leading-tight">
                  DirTeck
                </span>
                <span className="text-xs text-accent-cyan font-medium block leading-tight">
                  Technologies
                </span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              We build smart digital solutions that empower businesses and individuals 
              to succeed in the digital world. Professional websites, custom applications, 
              and innovative digital experiences.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://t.me/DirTeckOfficial"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-accent-cyan/20 rounded-full flex items-center justify-center text-accent-cyan hover:bg-accent-cyan hover:text-primary-blue transition-all"
              >
                <FiMessageCircle size={18} />
              </motion.a>
              <motion.a
                href="mailto:hello@dirteck.com"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 bg-accent-cyan/20 rounded-full flex items-center justify-center text-accent-cyan hover:bg-accent-cyan hover:text-primary-blue transition-all"
              >
                <FiMail size={18} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-accent-cyan transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300 hover:text-accent-cyan transition-colors cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © {currentYear} DirTeck Technologies. All Rights Reserved.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-gray-300 hover:text-accent-cyan text-sm transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-gray-300 hover:text-accent-cyan text-sm transition-colors cursor-pointer">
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
        className="fixed bottom-6 right-6 w-12 h-12 bg-accent-cyan rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-40"
      >
        <FiArrowUp size={20} className="text-primary-blue" />
      </motion.button>
    </footer>
  );
};

export default Footer;