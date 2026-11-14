import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { getMeetings } from '@/lib/meetings-db';

export default async function CurrentMeeting() {
  // Tell Next.js to wait for a user request
  await connection();

  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 is Sunday
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - dayOfWeek);
  const isoDate = sunday.toISOString().split('T')[0];
  
  // Fetch the list, passing the date as the query
  const meetings = await getMeetings(isoDate, 1);
  
  // Find the exact match
  const exactMeeting = meetings.find(m => m.date === isoDate);

  if (exactMeeting) {
    redirect(`/meetings/${exactMeeting.id}`);
  } else {
    redirect('/meetings');
  }
}