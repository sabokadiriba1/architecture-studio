// src/components/About/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheck, FiUsers, FiStar, FiPackage } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const stats = [
    { icon: FiUsers, number: '50K+', label: 'Followers' },
    { icon: FiStar, number: '4.9', label: 'Rating' },
    { icon: FiPackage, number: '500+', label: 'Products Sold' }
  ];

  const features = [
    '100% Authentic Products',
    'Fast Delivery',
    'Secure Payment',
    '24/7 Customer Support'
  ];

  return (
    <section id="about" ref={ref} className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-poppins">
              Hey, I'm Bisrat! 👋
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Welcome to my world of beauty and lifestyle! As your trusted TikTok influencer, 
              I test and review hundreds of products to bring you only the best. I believe 
              in quality, authenticity, and making sure you get exactly what you pay for.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every product you see here has been personally tested and approved by me. 
              From skincare to fashion accessories, I'm here to help you discover amazing 
              products that actually work!
            </p>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <FiCheck className="text-white text-sm" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 + 0.8 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-pink to-primary-coral rounded-full flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="text-white" size={20} />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <motion.div 
              className="aspect-square bg-gray-200 rounded-2xl overflow-hidden"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Beauty Products"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div 
              className="aspect-square bg-gray-200 rounded-2xl overflow-hidden mt-8"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Fashion Accessories"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div 
              className="aspect-square bg-gray-200 rounded-2xl overflow-hidden"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Skincare"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div 
              className="aspect-square bg-gray-200 rounded-2xl overflow-hidden mt-8"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Lifestyle"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;