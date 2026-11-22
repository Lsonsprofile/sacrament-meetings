import { neon } from '@neondatabase/serverless';
import type { SacramentMeeting } from './types';

const sql = neon(process.env.DATABASE_URL!);
const ITEMS_PER_PAGE = 5;

export async function getMeetings(
  query = '',
  currentPage = 1,
): Promise<SacramentMeeting[]> {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  const search = `%${query}%`;

  const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE
      presiding ILIKE ${search}
      OR conducting ILIKE ${search}
      OR meeting_type ILIKE ${search}
      OR speakers::text ILIKE ${search}
    ORDER BY date DESC
    LIMIT ${ITEMS_PER_PAGE}
    OFFSET ${offset}
  `;

  return rows as unknown as SacramentMeeting[];
}

export async function getMeetingsTotalPages(
  query = '',
): Promise<number> {
  const search = `%${query}%`;

  const rows = await sql`
    SELECT COUNT(*)::int AS count
    FROM meetings
    WHERE
      presiding ILIKE ${search}
      OR conducting ILIKE ${search}
      OR meeting_type ILIKE ${search}
      OR speakers::text ILIKE ${search}
  `;

  const totalItems = rows[0].count as number;

  return Math.ceil(totalItems / ITEMS_PER_PAGE);
}

export async function getMeetingById(
  id: number,
): Promise<SacramentMeeting | null> {
  const rows = await sql`
    SELECT
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
    FROM meetings
    WHERE id = ${id}
  `;

  if (rows.length === 0) {
    return null;
  }

  return rows[0] as unknown as SacramentMeeting;
}

export async function addMeeting(
  data: Omit<SacramentMeeting, 'id'>,
): Promise<SacramentMeeting> {
  const rows = await sql`
    INSERT INTO meetings (
      date,
      meeting_type,
      presiding,
      conducting,
      announcements,
      opening_hymn,
      opening_prayer,
      ward_business,
      stake_business,
      sacrament_hymn,
      speakers,
      closing_hymn,
      closing_prayer
    )
    VALUES (
      ${data.date}::date,
      ${data.meetingType},
      ${data.presiding},
      ${data.conducting},
      ${data.announcements ?? null}::text[],
      ${JSON.stringify(data.openingHymn)}::jsonb,
      ${data.openingPrayer},
      ${JSON.stringify(data.wardBusiness)}::jsonb,
      ${data.stakeBusiness},
      ${JSON.stringify(data.sacramentHymn)}::jsonb,
      ${JSON.stringify(data.speakers)}::jsonb,
      ${JSON.stringify(data.closingHymn)}::jsonb,
      ${data.closingPrayer}
    )
    RETURNING
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
  `;

  return rows[0] as unknown as SacramentMeeting;
}

export async function updateMeeting(
  id: number,
  updates: Partial<SacramentMeeting>,
): Promise<SacramentMeeting | null> {
  const rows = await sql`
    UPDATE meetings
    SET
      date = CASE
        WHEN ${updates.date !== undefined}
        THEN ${updates.date ?? null}::date
        ELSE date
      END,

      meeting_type = CASE
        WHEN ${updates.meetingType !== undefined}
        THEN ${updates.meetingType ?? null}
        ELSE meeting_type
      END,

      presiding = CASE
        WHEN ${updates.presiding !== undefined}
        THEN ${updates.presiding ?? null}
        ELSE presiding
      END,

      conducting = CASE
        WHEN ${updates.conducting !== undefined}
        THEN ${updates.conducting ?? null}
        ELSE conducting
      END,

      announcements = CASE
        WHEN ${updates.announcements !== undefined}
        THEN ${updates.announcements ?? null}::text[]
        ELSE announcements
      END,

      opening_hymn = CASE
        WHEN ${updates.openingHymn !== undefined}
        THEN ${updates.openingHymn === undefined
          ? null
          : JSON.stringify(updates.openingHymn) ?? null}::jsonb
        ELSE opening_hymn
      END,

      opening_prayer = CASE
        WHEN ${updates.openingPrayer !== undefined}
        THEN ${updates.openingPrayer ?? null}
        ELSE opening_prayer
      END,

      ward_business = CASE
        WHEN ${updates.wardBusiness !== undefined}
        THEN ${updates.wardBusiness === undefined
          ? null
          : JSON.stringify(updates.wardBusiness) ?? null}::jsonb
        ELSE ward_business
      END,

      stake_business = CASE
        WHEN ${updates.stakeBusiness !== undefined}
        THEN ${updates.stakeBusiness ?? null}
        ELSE stake_business
      END,

      sacrament_hymn = CASE
        WHEN ${updates.sacramentHymn !== undefined}
        THEN ${updates.sacramentHymn === undefined
          ? null
          : JSON.stringify(updates.sacramentHymn) ?? null}::jsonb
        ELSE sacrament_hymn
      END,

      speakers = CASE
        WHEN ${updates.speakers !== undefined}
        THEN ${updates.speakers === undefined
          ? null
          : JSON.stringify(updates.speakers) ?? null}::jsonb
        ELSE speakers
      END,

      closing_hymn = CASE
        WHEN ${updates.closingHymn !== undefined}
        THEN ${updates.closingHymn === undefined
          ? null
          : JSON.stringify(updates.closingHymn) ?? null}::jsonb
        ELSE closing_hymn
      END,

      closing_prayer = CASE
        WHEN ${updates.closingPrayer !== undefined}
        THEN ${updates.closingPrayer ?? null}
        ELSE closing_prayer
      END

    WHERE id = ${id}

    RETURNING
      id,
      to_char(date, 'YYYY-MM-DD') AS "date",
      meeting_type AS "meetingType",
      presiding,
      conducting,
      announcements,
      opening_hymn AS "openingHymn",
      opening_prayer AS "openingPrayer",
      ward_business AS "wardBusiness",
      stake_business AS "stakeBusiness",
      sacrament_hymn AS "sacramentHymn",
      speakers,
      closing_hymn AS "closingHymn",
      closing_prayer AS "closingPrayer"
  `;

  if (rows.length === 0) {
    return null;
  }

  return rows[0] as unknown as SacramentMeeting;
}

export async function deleteMeeting(id: number): Promise<boolean> {
  const rows = await sql`
    DELETE FROM meetings
    WHERE id = ${id}
    RETURNING id
  `;

  return rows.length > 0;
}