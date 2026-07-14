'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '@/lib/data';
import { Code, Layout, Server, Database, Brain, Cloud, Layers, Box, FileText, MessageSquare, Palette, FileCode, Play, Train, Globe, Sparkles, Zap } from 'lucide-react';

const iconMap: Record<string, any> = {
  Code,
  Layout,
  Server,
  Database,
  Brain,
  Cloud,
  Layers,
  Zap,
  Box,
  FileText,
  MessageSquare,
  Palette,
  FileCode,
  Play,
  Train,
  Globe,
  Sparkles,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  const skillCategories = [
    { title: 'Programming', skills: skills.programming, color: 'from-blue-500 to-cyan-500' },
    { title: 'Frontend', skills: skills.frontend, color: 'from-purple-500 to-pink-500' },
    { title: 'Backend', skills: skills.backend, color: 'from-green-500 to-emerald-500' },
    { title: 'Databases', skills: skills.databases, color: 'from-orange-500 to-red-500' },
    { title: 'AI & ML', skills: skills.ai, color: 'from-indigo-500 to-violet-500' },
    { title: 'Deployment', skills: skills.deployment, color: 'from-teal-500 to-cyan-500' },
    { title: 'Concepts', skills: skills.concepts, color: 'from-rose-500 to-orange-500' },
  ];

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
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
            My <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Technologies and tools I work with
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + categoryIndex * 0.1 }}
              className="glass-strong rounded-2xl p-6 spotlight card-3d"
            >
              <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = iconMap[skill.icon] || Code;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                    >
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color} bg-opacity-20 group-hover:scale-110 transition-transform`}>
                        <Icon size={18} className="text-white" />
                      </div>
                      <span className="text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
