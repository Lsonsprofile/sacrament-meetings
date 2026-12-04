'use client';

import { useSyncExternalStore } from 'react';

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

export default function HeaderDate() {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);

  return (
    <div className="text-right text-sm">
      <p className="text-blue-200">
        {today ? today.split(',')[0] : ''}
      </p>
      <p className="font-semibold">
        {today ? today.split(',').slice(1).join(',').trim() : ''}
      </p>
    </div>
  );
}