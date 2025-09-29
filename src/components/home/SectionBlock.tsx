'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

interface SectionData {
  id: number;
  title: string;
  description: string;
  duration: string;
  topics: string[];
  color: string;
  href: string;
}

interface SectionBlockProps {
  section: SectionData;
  index: number;
}

const colorClasses = {
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
    accent: 'bg-green-500'
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    accent: 'bg-blue-500'
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-800',
    accent: 'bg-purple-500'
  }
};

export default function SectionBlock({ section, index }: SectionBlockProps) {
  const colors = colorClasses[section.color as keyof typeof colorClasses];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
        <div className={`${colors.bg} ${colors.border} border-l-4 p-4 sm:p-6`}>
          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                  Section {section.id} - {section.title}
                </h3>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{section.duration}</span>
                </div>
              </div>
              
              <p className="text-gray-700 text-sm sm:text-base mb-4 leading-relaxed">
                {section.description}
              </p>
              
              <div className="space-y-2">
                <h4 className={`text-sm font-semibold ${colors.text}`}>
                  Points clés abordés :
                </h4>
                <ul className="grid sm:grid-cols-2 gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600">
                  {section.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start gap-2">
                      <div className={`${colors.accent} w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0`}></div>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="flex sm:flex-col gap-2">
              <Link
                href={section.href}
                className={`${colors.bg} hover:${colors.accent} hover:text-white transition-all duration-200 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium ${colors.text} hover:shadow-md group-hover:scale-105 transform`}
              >
                <span className="hidden sm:inline">Commencer</span>
                <span className="sm:hidden">Voir</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}