// components/Services.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiHome, FiLayers, FiEye, FiMap } from 'react-icons/fi';

const Services = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const services = [
    {
      icon: FiHome,
      title: 'Architecture Design',
      description: 'Comprehensive architectural services from concept to completion, creating spaces that inspire and function beautifully.',
      features: ['Concept Development', '3D Modeling', 'Construction Documents']
    },
    {
      icon: FiLayers,
      title: 'Interior Design',
      description: 'Transform your interior spaces with our bespoke design solutions that reflect your style and enhance your lifestyle.',
      features: ['Space Planning', 'Material Selection', 'Custom Furniture']
    },
    {
      icon: FiEye,
      title: '3D Visualization',
      description: 'Bring your projects to life with photorealistic 3D renders and virtual tours before construction begins.',
      features: ['3D Rendering', 'Virtual Tours', 'Animation']
    },
    {
      icon: FiMap,
      title: 'Urban Planning',
      description: 'Sustainable urban design solutions that create vibrant, functional, and environmentally conscious communities.',
      features: ['Master Planning', 'Site Analysis', 'Community Engagement']
    }
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-white dark:bg-gray-900">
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
            Comprehensive architectural and design services tailored to bring your vision to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-primary-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={28} className="text-gray-900" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600 dark:text-gray-300">
                    <div className="w-2 h-2 bg-primary-gold rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;