'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { certifications } from '@/lib/data';
import { Award, ExternalLink, CheckCircle } from 'lucide-react';

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  return (
    <section id="certifications" className="relative py-32 overflow-hidden">
      <div className="aurora" />
      
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            <span className="gradient-text">Certifications</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Professional certifications and achievements
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass-strong rounded-2xl p-6 spotlight card-3d h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6 text-indigo-400" />
                  </div>
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 glass rounded-full hover:bg-white/10 transition-colors"
                  >
                    <ExternalLink size={18} className="text-gray-400" />
                  </motion.a>
                </div>

                <h3 className="text-xl font-bold mb-2 gradient-text">{cert.name}</h3>
                <p className="text-indigo-400 font-semibold mb-3">{cert.issuer}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-white mb-2">Skills Learned:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full text-indigo-300 border border-indigo-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white font-semibold text-sm w-full justify-center"
                >
                  <ExternalLink size={16} />
                  View Certificate
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
