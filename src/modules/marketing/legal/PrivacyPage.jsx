import React from 'react';
import { PrivacyPolicyContent } from '@/data/legal-content';
import { motion } from 'framer-motion';

const PrivacyPage = () => {
  return (
    <div className="bg-white min-h-screen pt-32 lg:pt-40 pb-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="border-b border-gray-100 pb-8 text-center space-y-3">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold font-bold">Lustrax Legal</span>
          <h1 className="text-3xl lg:text-4xl font-serif text-charcoal uppercase">Privacy Policy</h1>
          <p className="text-xs text-gray-400">Last updated: November 2026</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-soft-bg/30 p-8 lg:p-12 rounded-luxury border border-gray-100 shadow-sm"
        >
          <PrivacyPolicyContent />
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPage;
