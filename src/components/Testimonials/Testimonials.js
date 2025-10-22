// src/components/Testimonials/Testimonials.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiStar, FiMessageCircle } from 'react-icons/fi';

const Testimonials = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const testimonials = [
    {
      id: 1,
      name: 'Sarah M.',
      location: 'Addis Ababa',
      text: 'Bisrat recommended the perfect skincare routine for me! My skin has never looked better. She\'s so genuine and helpful.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      product: 'Vitamin C Serum'
    },
    {
      id: 2,
      name: 'Liya K.',
      location: 'Dire Dawa',
      text: 'The lip tints are amazing! Exactly as shown in her TikTok videos. Fast delivery and great customer service.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      product: 'Korean Lip Tint Set'
    },
    {
      id: 3,
      name: 'Meron T.',
      location: 'Hawassa',
      text: 'I trust Bisrat completely with product recommendations. The handbag I ordered is even more beautiful in person!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      product: 'Designer Handbag'
    }
  ];

  return (
    <section id="testimonials" ref={ref} className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-poppins">
            What My Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take my word for it - hear from happy customers!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-accent-gold fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Product Mention */}
              <div className="mb-4">
                <span className="text-sm text-primary-pink font-semibold">
                  Purchased: {testimonial.product}
                </span>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-800">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-primary-pink to-primary-coral rounded-2xl p-8 text-white">
            <FiMessageCircle className="mx-auto mb-4" size={32} />
            <h3 className="text-2xl font-bold mb-4">Join Our Happy Customers!</h3>
            <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
              Experience the quality and service that hundreds of customers love. 
              Your satisfaction is our priority!
            </p>
            <motion.a
              href="https://wa.me/251912345678?text=Hi%20Bisrat!%20I%20want%20to%20order%20a%20product"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-pink px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              Start Shopping Now
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;