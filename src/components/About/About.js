// src/components/About/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiTarget, FiEye, FiHeart, FiAward } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const values = [
    {
      icon: FiTarget,
      title: 'Our Mission',
      description: 'To provide quality education that nurtures intellectual curiosity, character development, and lifelong learning skills.'
    },
    {
      icon: FiEye,
      title: 'Our Vision',
      description: 'To be a leading educational institution that shapes future leaders and responsible global citizens.'
    },
    {
      icon: FiHeart,
      title: 'Our Values',
      description: 'Excellence, Integrity, Respect, and Community are the core values that guide our educational approach.'
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-6 font-poppins">
              About Ifa Boru School
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Established in 1995, Ifa Boru School has been at the forefront of providing 
              quality education in Addis Ababa. We offer a comprehensive educational program 
              from Kindergarten through Secondary School, focusing on academic excellence 
              and character development.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our dedicated faculty and modern facilities create an environment where 
              students can thrive academically, socially, and emotionally. We believe 
              in nurturing each child's unique potential while instilling strong moral 
              values and a love for learning.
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
                  <div className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <value.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">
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
                  className="aspect-square bg-gray-200 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="School Campus"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div 
                  className="aspect-video bg-gray-200 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Classroom"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div 
                  className="aspect-video bg-gray-200 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Science Lab"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div 
                  className="aspect-square bg-gray-200 rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    alt="Library"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
            
            {/* Accent Elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent-yellow rounded-2xl opacity-20"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-blue rounded-2xl opacity-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;