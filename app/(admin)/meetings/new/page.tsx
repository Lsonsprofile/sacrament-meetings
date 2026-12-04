
import CreateMeetingForm from '@/components/CreateMeetingForm';

export default function NewMeetingPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1e3a5f]">
          Create New Meeting
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Enter the details for the sacrament meeting.
        </p>
      </div>

      <CreateMeetingForm />
    </main>
  );
}
