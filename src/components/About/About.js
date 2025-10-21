// components/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '15+', label: 'Years Experience' },
    { number: '25+', label: 'Team Members' },
    { number: '12', label: 'Awards Won' }
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
              Crafting Spaces That Inspire
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              At Bazrchitect, we believe that great design has the power to transform 
              lives. Our studio in New York City brings together visionary architects, 
              designers, and planners dedicated to creating spaces that are not only 
              beautiful but also functional and sustainable.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              With over 15 years of experience, we've built a reputation for delivering 
              innovative architectural solutions that exceed our clients' expectations 
              while respecting the environment and community.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-primary-gold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Architecture Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary-dark-green rounded-2xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-gold rounded-2xl opacity-20"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;