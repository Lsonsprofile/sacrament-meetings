
import { z } from 'zod';

const hymnSchema = z.object({
  number: z.coerce.number().int().positive('Enter a valid hymn number.'),
  title: z.string().trim().min(1, 'Hymn title is required.'),
});

const speakerSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.'),
  topic: z.string().trim().min(1, 'Topic is required.'),
  type: z.enum(['speaker', 'musical-number']),
});

const wardBusinessSchema = z.object({
  description: z.string().trim().min(1, 'Description is required.'),
});

export const meetingSchema = z.object({
  date: z.string().min(1, 'Meeting date is required.'),
  meetingType: z.enum(['testimony', 'regular', 'stake', 'general']),
  presiding: z.string().trim().min(1, 'Presiding name is required.'),
  conducting: z.string().trim().min(1, 'Conducting name is required.'),

  announcements: z.array(z.string().trim()).optional(),

  openingHymn: hymnSchema,
  openingPrayer: z.string().trim().min(1, 'Opening prayer is required.'),

  wardBusiness: z.array(wardBusinessSchema),
  stakeBusiness: z.boolean(),

  sacramentHymn: hymnSchema,
  speakers: z.array(speakerSchema),

  closingHymn: hymnSchema,
  closingPrayer: z.string().trim().min(1, 'Closing prayer is required.'),
});

export type MeetingFormData = z.infer<typeof meetingSchema>;
