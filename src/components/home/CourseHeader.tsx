'use client';

import { Clock, Users, BookOpen } from 'lucide-react';

export default function CourseHeader() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-2xl p-4 sm:p-6 lg:p-8 text-white shadow-2xl mb-6 sm:mb-8">
      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
        <div className="bg-white/20 p-3 sm:p-4 rounded-full flex-shrink-0">
          <BookOpen className="h-6 w-6 sm:h-8 sm:w-8" />
        </div>
        
        <div className="flex-1 w-full">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
            Naissance et Accouchement au XIXe siècle
          </h1>
          
          <p className="text-blue-100 text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
            Découvrez l&apos;évolution des pratiques de naissance et de soins aux nouveau-nés 
            en France au XIXe siècle, entre traditions ancestrales et innovations médicales.
          </p>
          
          <div className="flex flex-wrap gap-2 sm:gap-4">
            <div className="bg-white/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-2">
              <Users className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-xs sm:text-sm font-medium">Expert</span>
            </div>
            
            <div className="bg-white/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-2">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-xs sm:text-sm font-medium">4h 15min</span>
            </div>
            
            <div className="bg-white/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-2">
              <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-xs sm:text-sm font-medium">3 sections</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}