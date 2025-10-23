// src/components/About/About.js
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiTarget, FiEye, FiUsers, FiAward } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '25+', label: 'Happy Clients' },
    { number: '3+', label: 'Years Experience' },
    { number: '15+', label: 'Team Members' }
  ];

  const values = [
    {
      icon: FiTarget,
      title: 'Our Mission',
      description: 'To empower businesses and individuals with cutting-edge digital solutions that drive growth and success in the digital age.'
    },
    {
      icon: FiEye,
      title: 'Our Vision',
      description: 'To be the leading digital agency known for innovation, quality, and exceptional client experiences across Africa and beyond.'
    },
    {
      icon: FiUsers,
      title: 'Our Approach',
      description: 'We believe in collaborative partnerships, transparent communication, and delivering solutions that exceed expectations.'
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6 font-poppins">
              About DirTeck Technologies
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Founded with a passion for technology and innovation, DirTeck Technologies has been 
              at the forefront of digital transformation since 2021. We specialize in creating 
              bespoke web solutions that help businesses thrive in the digital landscape.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Our team of skilled developers, designers, and strategists work together to deliver 
              websites and applications that are not only visually stunning but also highly 
              functional, scalable, and optimized for performance.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-accent-cyan mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="https://t.me/DirTeckOfficial"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-primary-blue text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-blue-dark transition-colors"
            >
              Let's Work Together
            </motion.a>
          </motion.div>

          {/* Values & Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 + 0.8 }}
                className="bg-white dark:bg-gray-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-blue to-accent-cyan rounded-xl flex items-center justify-center flex-shrink-0">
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
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 font-poppins">
            Technologies We Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              'React', 'Next.js', 'Vue.js', 'Node.js', 
              'Python', 'MongoDB', 'PostgreSQL', 'Firebase',
              'Tailwind CSS', 'TypeScript', 'GraphQL', 'AWS'
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="bg-white dark:bg-gray-700 px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              >
                <span className="text-gray-700 dark:text-gray-300 font-medium">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;