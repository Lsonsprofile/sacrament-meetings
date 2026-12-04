'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

export function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  function createPageURL(page: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    return `${pathname}?${params.toString()}`;
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-4 mt-8 mb-4">
      {/* Previous Button */}
      {currentPage > 1 ? (
        <Link 
          href={createPageURL(currentPage - 1)} 
          className="px-4 py-2 bg-white border-2 border-gray-400 rounded-md text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 hover:border-gray-600 transition-all"
        >
          &larr; Previous
        </Link>
      ) : (
        <span className="px-4 py-2 border-2 border-gray-200 rounded-md text-sm font-semibold text-gray-400 bg-gray-50 cursor-not-allowed">
          &larr; Previous
        </span>
      )}

      {/* Page Indicator */}
      <span className="text-sm font-bold text-gray-800 bg-gray-100 px-3 py-1 rounded-md">
        Page {currentPage} of {totalPages}
      </span>

      {/* Next Button */}
      {currentPage < totalPages ? (
        <Link 
          href={createPageURL(currentPage + 1)} 
          className="px-4 py-2 bg-white border-2 border-gray-400 rounded-md text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 hover:border-gray-600 transition-all"
        >
          Next &rarr;
        </Link>
      ) : (
        <span className="px-4 py-2 border-2 border-gray-200 rounded-md text-sm font-semibold text-gray-400 bg-gray-50 cursor-not-allowed">
          Next &rarr;
        </span>
      )}
    </nav>
  );
}