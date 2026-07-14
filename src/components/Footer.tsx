'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Built with Next.js, TypeScript, Tailwind CSS & Framer Motion
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-gray-400"
          >
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>by Krishna Sen</span>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
