'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { auth } from '@/auth';
import { AuthError } from 'next-auth';

import {
  addMeeting,
  updateMeeting as updateMeetingInDB,
  deleteMeeting as deleteMeetingFromDB,
} from './meetings-db';

import { meetingSchema } from './meeting-schema';
import type { MeetingFormData } from './meeting-schema';

export type State = {
  errors?: Partial<Record<keyof MeetingFormData, string[]>>;
  message?: string | null;
};

// Helper function to verify authentication
async function requireLeaderSession() {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Not authenticated');
  }
  return session;
}

function parseJsonField(formData: FormData, field: string) {
  const value = formData.get(field);

  if (typeof value !== 'string' || !value) {
    return undefined;
  }

  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

function getMeetingFormData(formData: FormData) {
  return {
    date: formData.get('date'),
    meetingType: formData.get('meetingType'),
    presiding: formData.get('presiding'),
    conducting: formData.get('conducting'),
    announcements: parseJsonField(formData, 'announcements'),
    openingHymn: parseJsonField(formData, 'openingHymn'),
    openingPrayer: formData.get('openingPrayer'),
    wardBusiness: parseJsonField(formData, 'wardBusiness'),
    stakeBusiness: formData.get('stakeBusiness') === 'on',
    sacramentHymn: parseJsonField(formData, 'sacramentHymn'),
    speakers: parseJsonField(formData, 'speakers'),
    closingHymn: parseJsonField(formData, 'closingHymn'),
    closingPrayer: formData.get('closingPrayer'),
  };
}

export async function createMeeting(
  _prevState: State,
  formData: FormData,
): Promise<State> {
  await requireLeaderSession(); // Protect this action

  const validatedFields = meetingSchema.safeParse(
    getMeetingFormData(formData),
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing or invalid fields. Failed to create meeting.',
    };
  }

  try {
    await addMeeting(validatedFields.data);
  } catch (error) {
    console.error('Error creating meeting:', error);

    return {
      message: 'Database Error: Failed to create meeting.',
    };
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

export async function updateMeeting(
  id: number,
  _prevState: State,
  formData: FormData,
): Promise<State> {
  await requireLeaderSession(); // Protect this action

  const validatedFields = meetingSchema.safeParse(
    getMeetingFormData(formData),
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing or invalid fields. Failed to update meeting.',
    };
  }

  try {
    const updatedMeeting = await updateMeetingInDB(
      id,
      validatedFields.data,
    );

    if (!updatedMeeting) {
      return {
        message: 'Meeting not found. It may have been deleted.',
      };
    }
  } catch (error) {
    console.error('Error updating meeting:', error);

    return {
      message: 'Database Error: Failed to update meeting.',
    };
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

export async function deleteMeeting(formData: FormData): Promise<void> {
  await requireLeaderSession(); // Protect this action

  const id = Number(formData.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Invalid meeting ID.');
  }

  try {
    const deleted = await deleteMeetingFromDB(id);

    if (!deleted) {
      throw new Error('Meeting not found.');
    }
  } catch (error) {
    console.error('Error deleting meeting:', error);
    throw new Error('Failed to delete meeting. Please try again later.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error; 
  }
}