// src/components/Programs/Programs.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBook, FiUsers, FiStar } from 'react-icons/fi';

const Programs = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const programs = [
    {
      icon: FiBook,
      title: 'Kindergarten',
      age: 'Ages 3-5',
      description: 'A nurturing environment that fosters early learning through play-based activities and social development.',
      features: ['Play-based Learning', 'Social Skills', 'Early Literacy', 'Creative Arts']
    },
    {
      icon: FiUsers,
      title: 'Primary School',
      age: 'Grades 1-6',
      description: 'Comprehensive curriculum focusing on foundational skills, critical thinking, and character development.',
      features: ['Core Subjects', 'Physical Education', 'Arts & Music', 'Technology Skills']
    },
    {
      icon: FiStar,
      title: 'Secondary School',
      age: 'Grades 7-12',
      description: 'Advanced academic program preparing students for higher education and future careers.',
      features: ['STEM Programs', 'College Prep', 'Leadership Training', 'Extracurricular Activities']
    }
  ];

  return (
    <section id="programs" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 font-poppins">
            Academic Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive educational programs designed to nurture every student's potential
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border border-gray-100"
            >
              <div className="w-16 h-16 bg-primary-blue rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <program.icon size={28} className="text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {program.title}
              </h3>
              <p className="text-accent-yellow font-semibold mb-4">{program.age}</p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {program.description}
              </p>
              
              <ul className="space-y-3">
                {program.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600 text-sm">
                    <div className="w-2 h-2 bg-accent-yellow rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.a
                href="#admissions"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-6 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-primary-blue hover:text-white transition-all duration-300 block text-center"
              >
                Learn More
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;