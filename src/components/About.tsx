'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { GraduationCap, Code, Award, Briefcase, MapPin, Mail } from 'lucide-react';
import { about, personalInfo } from '@/lib/data';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  const stats = [
    { label: 'Projects', value: 10, icon: Code },
    { label: 'Certifications', value: 5, icon: Award },
    { label: 'GitHub Repos', value: 20, icon: Code },
    { label: 'LeetCode Problems', value: 150, icon: Code },
    { label: 'Internships', value: 1, icon: Briefcase },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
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
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Passionate about building intelligent software solutions
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20 max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-strong rounded-2xl p-8 spotlight">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Education</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <GraduationCap className="w-6 h-6 text-indigo-400 mt-1" />
                  <div>
                    <p className="font-semibold text-lg">{about.education}</p>
                    <p className="text-gray-400">{about.university}</p>
                    <p className="text-sm text-gray-500">Class of {about.graduation}</p>
                    <p className="text-sm text-indigo-400">CGPA: {about.cgpa}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-8 spotlight">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Location</h3>
              <div className="flex items-center gap-4">
                <MapPin className="w-6 h-6 text-indigo-400" />
                <p className="text-gray-300">{personalInfo.location}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="glass-strong rounded-2xl p-8 spotlight"
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">Who I Am</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm a {about.education} at {about.university}, graduating in {about.graduation} with a CGPA of {about.cgpa}.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              {about.passion}. I have {about.experience} and enjoy {about.competitive}.
            </p>
            <p className="text-gray-300 leading-relaxed">
              {about.learning}. I'm always exploring new technologies and working on innovative projects that push the boundaries of what's possible with AI and modern web technologies.
            </p>
          </motion.div>
        </div>

        {/* Animated Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 + index * 0.1 }}
              className="glass rounded-xl p-6 text-center spotlight hover:scale-105 transition-transform"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-indigo-400" />
              <AnimatedCounter value={stat.value} />
              <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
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
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-3xl font-bold gradient-text">
      {count}+
    </div>
  );
}
