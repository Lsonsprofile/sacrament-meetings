import MeetingDetail from '@/components/MeetingDetail';
import type { SacramentMeeting } from '@/lib/types';
import { notFound } from 'next/navigation';
import { getMeetingById } from '@/lib/meetings-db';

export default async function MeetingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meeting: SacramentMeeting | null = await getMeetingById(Number(id));

  if (!meeting) {
    notFound();
  }

  return (
    <div>
      <MeetingDetail meeting={meeting} />
    </div>
  );
}