'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BackToPlanButton() {
  return (
    <div className="mb-4 sm:mb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors duration-200 text-sm sm:text-base font-medium group"
      >
        <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 group-hover:-translate-x-1 transition-transform duration-200" />
        <span>Retour au plan du cours</span>
      </Link>
    </div>
  );
}