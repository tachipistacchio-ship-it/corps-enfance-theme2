'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';

interface NavigationButtonsProps {
  previousSection?: {
    href: string;
    title: string;
  };
  nextSection?: {
    href: string;
    title: string;
  };
  currentSection: number;
  totalSections: number;
}

export default function NavigationButtons({
  previousSection,
  nextSection,
  currentSection,
  totalSections
}: NavigationButtonsProps) {
  return (
    <div className="mt-8 sm:mt-12 space-y-4 sm:space-y-6">
      {/* Bouton retour au plan (visible uniquement sur mobile) */}
      <div className="sm:hidden">
        <Link
          href="/"
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 text-sm font-medium"
        >
          <Home className="h-4 w-4" />
          Retour au plan
        </Link>
      </div>

      {/* Boutons de navigation */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        {previousSection ? (
          <Link
            href={previousSection.href}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg flex items-center gap-2 sm:gap-3 transition-colors duration-200 text-sm sm:text-base font-medium group"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 group-hover:-translate-x-1 transition-transform duration-200" />
            <div className="text-left">
              <div className="text-xs sm:text-sm opacity-90">Précédent</div>
              <div className="font-semibold truncate">{previousSection.title}</div>
            </div>
          </Link>
        ) : (
          <div className="flex-1"></div>
        )}

        {nextSection ? (
          <Link
            href={nextSection.href}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg flex items-center gap-2 sm:gap-3 transition-colors duration-200 text-sm sm:text-base font-medium group justify-end text-right"
          >
            <div className="text-right">
              <div className="text-xs sm:text-sm opacity-90">Suivant</div>
              <div className="font-semibold truncate">{nextSection.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        ) : (
          <div className="flex-1"></div>
        )}
      </div>

      {/* Indicateur de progression */}
      <div className="bg-gray-100 rounded-full p-3 sm:p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs sm:text-sm font-medium text-gray-600">
            Progression du cours
          </span>
          <span className="text-xs sm:text-sm font-bold text-gray-800">
            {currentSection}/{totalSections}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 sm:h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(currentSection / totalSections) * 100}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Début</span>
          <span>Fin</span>
        </div>
      </div>
    </div>
  );
}