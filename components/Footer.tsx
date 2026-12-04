
'use client';

import { useSyncExternalStore } from 'react';

function subscribe() {
  return () => {};
}

function getYear() {
  return String(new Date().getFullYear());
}

function getServerYear() {
  return '';
}

export default function Footer() {
  const year = useSyncExternalStore(
    subscribe,
    getYear,
    getServerYear,
  );

  return (
    <footer className="bg-slate-800 text-white py-4 mt-12 text-center text-sm">
      <p>
        &copy; {year} | Sacrament Meeting Planner | All rights reserved
      </p>
    </footer>
  );
}
