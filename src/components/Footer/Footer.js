// src/components/Footer/Footer.js
import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiMessageCircle, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FiInstagram,
      href: "https://instagram.com/bisrat.official",
      label: 'Instagram'
    },
    {
      // Using a different icon for TikTok since FiTiktok doesn't exist
      icon: FiMessageCircle,
      href: "https://tiktok.com/@bisrat.official",
      label: 'TikTok'
    },
    {
      icon: FiMessageCircle,
      href: "https://wa.me/251912345678",
      label: 'WhatsApp'
    },
    {
      icon: FiMail,
      href: "mailto:hello@bisrat.com",
      label: 'Email'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-pink to-primary-coral rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold font-poppins">Bisrat</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Your trusted TikTok influencer bringing you the best beauty & lifestyle products. 
              Quality guaranteed, customer satisfaction ensured.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-pink hover:text-white transition-all"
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
              {['Home', 'About', 'Products', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-primary-pink transition-colors"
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
              <p>📱 +251 91 234 5678</p>
              <p>📧 hello@bisrat.com</p>
              <p>🕒 9:00 AM - 9:00 PM</p>
              <p>📍 Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Bisrat. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 hover:text-primary-pink text-sm transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-gray-400 hover:text-primary-pink text-sm transition-colors cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;