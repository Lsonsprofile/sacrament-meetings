
'use client';

import { Church } from 'lucide-react';
import { useSyncExternalStore, Suspense } from 'react';
import NavLinks from './NavLinks';

function subscribe() {
  return () => {};
}

function getToday() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function getServerToday() {
  return '';
}

export default function Header() {
  const today = useSyncExternalStore(
    subscribe,
    getToday,
    getServerToday,
  );

  return (
    <header className="bg-[#1e3a5f] text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Church className="w-10 h-10 text-white" />
            <div>
              <h1 className="text-xl font-bold leading-tight">
                Cedar Hills Ward
              </h1>
              <p className="text-sm text-blue-200">
                Sacrament Meeting Planner
              </p>
            </div>
          </div>

          <div className="text-right text-sm">
            <p className="text-blue-200">
              {today ? today.split(',')[0] : ''}
            </p>
            <p className="font-semibold">
              {today ? today.split(',').slice(1).join(',').trim() : ''}
            </p>
          </div>
        </div>

        <nav className="mt-6 border-t border-blue-800/50 pt-3">
          <Suspense fallback={<div className="h-6"></div>}>
            <NavLinks isHeader={true} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
