// src/components/About/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const values = [
    {
      icon: FiTarget,
      title: 'Our Mission',
      description: 'To deliver exceptional advertising and event solutions that drive results and create lasting impressions for our clients.'
    },
    {
      icon: FiEye,
      title: 'Our Vision',
      description: 'To be the leading creative agency in Ethiopia, recognized for innovation, quality, and outstanding client service.'
    },
    {
      icon: FiHeart,
      title: 'Our Values',
      description: 'Creativity, Excellence, Integrity, and Client Satisfaction are at the core of everything we do.'
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
              About OSTAR
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              OSTAR ADVERT & EVENT ORGANIZER is a premier creative agency based in Addis Ababa, 
              Ethiopia. We specialize in crafting memorable advertising campaigns and organizing 
              exceptional events that leave lasting impressions.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              With over 5 years of experience, our team of creative professionals is dedicated 
              to bringing your vision to life through innovative strategies, attention to detail, 
              and flawless execution.
            </p>

            {/* Core Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 + 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-primary-gold rounded-xl flex items-center justify-center flex-shrink-0">
                    <value.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image/Visual Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div 
                  className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Event Planning"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div 
                  className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Branding Work"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div 
                  className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Creative Team"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div 
                  className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1551135049-8a33b42738b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Advertising Campaign"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
            
            {/* Accent Elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary-gold rounded-2xl opacity-20"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-blue rounded-2xl opacity-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;