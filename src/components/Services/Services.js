// src/components/Services/Services.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCalendar, FiTrendingUp, FiPackage, FiUsers, FiSpeaker } from 'react-icons/fi';

const Services = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const services = [
    {
      icon: FiCalendar,
      title: 'Event Planning & Management',
      description: 'End-to-end event management services from concept to execution for corporate events, weddings, and special occasions.',
      features: ['Corporate Events', 'Product Launches', 'Weddings & Social Events', 'Conference Planning']
    },
    {
      icon: FiTrendingUp,
      title: 'Branding & Advertising',
      description: 'Comprehensive branding solutions and advertising campaigns to elevate your brand presence and reach your target audience.',
      features: ['Brand Strategy', 'Logo Design', 'Marketing Materials', 'Digital Advertising']
    },
    {
      icon: FiPackage,
      title: 'Product Launches',
      description: 'Create buzz and excitement around your new products with strategic launch events and promotional campaigns.',
      features: ['Launch Strategy', 'Media Coverage', 'Guest Management', 'Post-Event Analysis']
    },
    {
      icon: FiUsers,
      title: 'Corporate Events',
      description: 'Professional corporate event management including conferences, seminars, team building, and annual meetings.',
      features: ['Conference Planning', 'Team Building', 'Annual Meetings', 'Executive Retreats']
    },
    {
      icon: FiSpeaker,
      title: 'Promotional Campaigns',
      description: 'Strategic promotional campaigns designed to increase brand awareness and drive customer engagement.',
      features: ['Campaign Strategy', 'Social Media Marketing', 'Influencer Partnerships', 'Performance Tracking']
    }
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive advertising and event management solutions tailored to your unique needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border border-gray-100 dark:border-gray-700"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-blue to-primary-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={28} className="text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                    <div className="w-2 h-2 bg-primary-gold rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-6 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-3 rounded-xl font-semibold hover:bg-primary-gold hover:text-white transition-all duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-blue to-primary-blue-dark rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with our expert advertising and event management services.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-gold text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-primary-gold-light transition-colors"
            >
              Get Free Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;