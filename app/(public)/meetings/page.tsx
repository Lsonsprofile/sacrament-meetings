import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';
import { MeetingSearch } from '@/components/MeetingSearch';
import MeetingCard from '@/components/MeetingCard';
import { Pagination } from '@/components/Pagination';
import { Suspense } from 'react';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sacrament Meetings",
  description: "View and navigate all sacrament meeting entries for Cedar Hills Ward.",
};

// This component fetches the data based on URL params
async function MeetingsList({ query, currentPage }: { query: string; currentPage: number }) {
  const meetings = await getMeetings(query, currentPage);

  return (
    <div className="flex flex-col gap-4 my-6">
      {meetings.map((meeting) => (
        <MeetingCard key={meeting.id} meeting={meeting} />
      ))}
      {meetings.length === 0 && (
        <p className="text-gray-500 text-center py-8">No meetings found matching your search.</p>
      )}
    </div>
  );
}

// This component handles the pagination fetching
async function PaginationWrapper({ query }: { query: string }) {
  const totalPages = await getMeetingsTotalPages(query);
  return <Pagination totalPages={totalPages} />;
}

export default async function MeetingsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1e3a5f]">Sacrament Meetings</h2>
          <p className="text-sm text-gray-500">View and navigate all sacrament meeting entries.</p>
        </div>
      </div>

      {/* Real Search Component */}
      <Suspense fallback={<div className="h-10 mb-4" />}>
        <MeetingSearch />
      </Suspense>

      {/* Meeting List with Streaming Skeleton */}
      <Suspense fallback={
        <div className="animate-pulse space-y-4 my-6">
          <div className="h-24 rounded-xl bg-slate-300" />
          <div className="h-24 rounded-xl bg-slate-300" />
        </div>
      }>
        <MeetingsList query={query} currentPage={currentPage} />
      </Suspense>

      {/* Pagination Controls */}
      <Suspense fallback={<div className="h-10" />}>
        <PaginationWrapper query={query} />
      </Suspense>
    </div>
  );
}