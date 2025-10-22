// src/components/Staff/Staff.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Staff = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const staffMembers = [
    {
      id: 1,
      name: 'Dr. Alemnesh Kassaye',
      position: 'Principal',
      subject: 'School Administration',
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      experience: '15+ years'
    },
    {
      id: 2,
      name: 'Mr. Michael Tekle',
      position: 'Head Teacher',
      subject: 'Mathematics',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      experience: '12 years'
    },
    {
      id: 3,
      name: 'Ms. Sara Mohammed',
      position: 'Science Coordinator',
      subject: 'Physics & Chemistry',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      experience: '10 years'
    },
    {
      id: 4,
      name: 'Mrs. Helen Girma',
      position: 'Kindergarten Head',
      subject: 'Early Childhood Education',
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      experience: '8 years'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Our Teaching Staff
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet our dedicated and experienced teaching professionals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staffMembers.map((staff, index) => (
            <motion.div
              key={staff.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary-blue">
                <img
                  src={staff.image}
                  alt={staff.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {staff.name}
              </h3>
              <p className="text-primary-blue font-semibold mb-2">{staff.position}</p>
              <p className="text-gray-600 text-sm mb-2">{staff.subject}</p>
              <p className="text-accent-yellow text-sm font-semibold">
                {staff.experience} Experience
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Staff;