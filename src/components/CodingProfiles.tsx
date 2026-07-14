'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { codingProfiles } from '@/lib/data';
import { ExternalLink, TrendingUp, Users, Star } from 'lucide-react';

export default function CodingProfiles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  return (
    <section id="profiles" className="relative py-32 overflow-hidden">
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
            Coding <span className="gradient-text">Profiles</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            My presence on coding platforms
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full">
          {codingProfiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.15, duration: 0.8 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="glass-strong rounded-2xl p-6 spotlight card-3d h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold gradient-text">{profile.platform}</h3>
                  <motion.a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 glass rounded-full hover:bg-white/10 transition-colors"
                  >
                    <ExternalLink size={18} className="text-gray-400" />
                  </motion.a>
                </div>

                <div className="space-y-4">
                  {Object.entries(profile.stats).map(([key, value], i) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-gray-400 capitalize text-sm">{key}</span>
                      <AnimatedCounter value={value as number} isInView={isInView} delay={0.7 + index * 0.15 + i * 0.1} />
                    </div>
                  ))}
                </div>

                <motion.a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 inline-flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white font-semibold"
                >
                  View Profile
                  <ExternalLink size={16} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedCounter({ value, isInView, delay }: { value: number; isInView: boolean; delay: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView && isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const incrementTime = duration / end;
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) clearInterval(timer);
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [inView, isInView, value]);

  return (
    <div ref={ref} className="text-2xl font-bold gradient-text">
      {count}
    </div>
  );
}
