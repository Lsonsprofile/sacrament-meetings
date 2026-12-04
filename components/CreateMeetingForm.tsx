
'use client';

import { useActionState, useState } from 'react';
import { createMeeting, type State } from '@/lib/actions';
import type { SpeakerItem, WardBusinessItem } from '@/lib/types';

const initialState: State = {
  message: null,
  errors: {},
};

const inputClass =
  'w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600';

const labelClass = 'mb-1 block text-sm font-medium text-gray-700';

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;

  return (
    <div aria-live="polite" aria-atomic="true">
      {errors.map((error) => (
        <p key={error} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      ))}
    </div>
  );
}

export default function CreateMeetingForm() {
  const [state, formAction, isPending] = useActionState(
    createMeeting,
    initialState,
  );

  const [announcements, setAnnouncements] = useState<string[]>(['']);
  const [wardBusiness, setWardBusiness] = useState<WardBusinessItem[]>([
    { description: '' },
  ]);
  const [speakers, setSpeakers] = useState<SpeakerItem[]>([
    { name: '', topic: '', type: 'speaker' },
  ]);

  return (
    <form
    action={formAction}
    className="space-y-8 rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-md sm:p-8"
    >
      {/* Meeting Information */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
          Meeting Information
        </h2>

        <div>
          <label htmlFor="date" className={labelClass}>
            Meeting Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            className={inputClass}
            aria-describedby="date-error"
          />
          <div id="date-error">
            <FieldError errors={state.errors?.date} />
          </div>
        </div>

        <div>
          <label htmlFor="meetingType" className={labelClass}>
            Meeting Type
          </label>
          <select
            id="meetingType"
            name="meetingType"
            required
            className={inputClass}
            defaultValue="regular"
            aria-describedby="meetingType-error"
          >
            <option value="regular">Regular</option>
            <option value="testimony">Testimony</option>
            <option value="stake">Stake</option>
            <option value="general">General</option>
          </select>
          <div id="meetingType-error">
            <FieldError errors={state.errors?.meetingType} />
          </div>
        </div>

        <div>
          <label htmlFor="presiding" className={labelClass}>
            Presiding
          </label>
          <input
            id="presiding"
            name="presiding"
            required
            className={inputClass}
            aria-describedby="presiding-error"
          />
          <div id="presiding-error">
            <FieldError errors={state.errors?.presiding} />
          </div>
        </div>

        <div>
          <label htmlFor="conducting" className={labelClass}>
            Conducting
          </label>
          <input
            id="conducting"
            name="conducting"
            required
            className={inputClass}
            aria-describedby="conducting-error"
          />
          <div id="conducting-error">
            <FieldError errors={state.errors?.conducting} />
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
          Announcements
        </h2>

        <input
          type="hidden"
          name="announcements"
          value={JSON.stringify(announcements.filter(item => item.trim()))}
        />

        {announcements.map((announcement, index) => (
          <div key={index} className="flex gap-2">
            <label htmlFor={`announcement-${index}`} className="sr-only">
              Announcement {index + 1}
            </label>
            <input
              id={`announcement-${index}`}
              value={announcement}
              onChange={(event) => {
                setAnnouncements(current =>
                  current.map((item, i) =>
                    i === index ? event.target.value : item
                  )
                );
              }}
              placeholder="Enter announcement"
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setAnnouncements(current =>
                current.filter((_, i) => i !== index)
              )}
              className="rounded-md border border-red-300 px-3 text-sm text-red-700"
              aria-label={`Remove announcement ${index + 1}`}
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setAnnouncements(current => [...current, ''])}
          className="text-sm font-semibold text-blue-700"
        >
          + Add Announcement
        </button>
      </section>

      {/* Opening */}
        <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
            Opening
        </h2>

        <HymnFields prefix="openingHymn" label="Opening Hymn" />

        <div>
            <FieldError errors={state.errors?.openingHymn} />
        </div>

        <div>
            <label htmlFor="openingPrayer" className={labelClass}>
            Opening Prayer
            </label>
            <input
            id="openingPrayer"
            name="openingPrayer"
            required
            className={inputClass}
            aria-describedby="openingPrayer-error"
            />
            <div id="openingPrayer-error">
            <FieldError errors={state.errors?.openingPrayer} />
            </div>
        </div>
        </section>

      {/* Ward Business */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
          Ward Business
        </h2>

        <input
          type="hidden"
          name="wardBusiness"
          value={JSON.stringify(
            wardBusiness.filter(item => item.description.trim())
          )}
        />

        {wardBusiness.map((item, index) => (
          <div key={index} className="flex gap-2">
            <label htmlFor={`wardBusiness-${index}`} className="sr-only">
              Ward business item {index + 1}
            </label>
            <input
              id={`wardBusiness-${index}`}
              value={item.description}
              onChange={(event) => {
                setWardBusiness(current =>
                  current.map((business, i) =>
                    i === index
                      ? { description: event.target.value }
                      : business
                  )
                );
              }}
              placeholder="Enter ward business"
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setWardBusiness(current =>
                current.filter((_, i) => i !== index)
              )}
              className="rounded-md border border-red-300 px-3 text-sm text-red-700"
              aria-label={`Remove ward business item ${index + 1}`}
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setWardBusiness(current => [
            ...current,
            { description: '' },
          ])}
          className="text-sm font-semibold text-blue-700"
        >
          + Add Ward Business
        </button>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="stakeBusiness" />
          Stake Business
        </label>
      </section>

      {/* Sacrament Hymn */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
          Sacrament
        </h2>

        <HymnFields prefix="sacramentHymn" label="Sacrament Hymn" />

        <div>
          <label htmlFor="sacramentHymn-error" className="sr-only">
            Sacrament hymn validation
          </label>
          <div id="sacramentHymn-error">
            <FieldError errors={state.errors?.sacramentHymn} />
          </div>
        </div>
      </section>

      {/* Speakers and Musical Numbers */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
          Speakers and Musical Numbers
        </h2>

        <input
          type="hidden"
          name="speakers"
          value={JSON.stringify(speakers.filter(item =>
            item.name.trim() && item.topic.trim()
          ))}
        />

        {speakers.map((speaker, index) => (
          <div key={index} className="space-y-2 rounded-md border border-gray-200 p-4">
            <div>
              <label htmlFor={`speaker-name-${index}`} className={labelClass}>
                Name
              </label>
              <input
                id={`speaker-name-${index}`}
                value={speaker.name}
                onChange={(event) => {
                  setSpeakers(current =>
                    current.map((item, i) =>
                      i === index ? { ...item, name: event.target.value } : item
                    )
                  );
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`speaker-topic-${index}`} className={labelClass}>
                Topic or Description
              </label>
              <input
                id={`speaker-topic-${index}`}
                value={speaker.topic}
                onChange={(event) => {
                  setSpeakers(current =>
                    current.map((item, i) =>
                      i === index ? { ...item, topic: event.target.value } : item
                    )
                  );
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor={`speaker-type-${index}`} className={labelClass}>
                Entry Type
              </label>
              <select
                id={`speaker-type-${index}`}
                value={speaker.type}
                onChange={(event) => {
                  setSpeakers(current =>
                    current.map((item, i) =>
                      i === index
                        ? {
                            ...item,
                            type: event.target.value as SpeakerItem['type'],
                          }
                        : item
                    )
                  );
                }}
                className={inputClass}
              >
                <option value="speaker">Speaker</option>
                <option value="musical-number">Musical Number</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSpeakers(current =>
                current.filter((_, i) => i !== index)
              )}
              className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-700"
            >
              Remove Entry
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setSpeakers(current => [
            ...current,
            { name: '', topic: '', type: 'speaker' },
          ])}
          className="text-sm font-semibold text-blue-700"
        >
          + Add Speaker or Musical Number
        </button>
      </section>

      {/* Closing */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#1e3a5f]">
          Closing
        </h2>

        <HymnFields prefix="closingHymn" label="Closing Hymn" />

        <div>
          <label htmlFor="closingPrayer" className={labelClass}>
            Closing Prayer
          </label>
          <input
            id="closingPrayer"
            name="closingPrayer"
            required
            className={inputClass}
            aria-describedby="closingPrayer-error"
          />
          <div id="closingPrayer-error">
            <FieldError errors={state.errors?.closingPrayer} />
          </div>
        </div>
      </section>

      {state.message && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-[#1e3a5f] px-6 py-3 font-semibold text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Saving Meeting...' : 'Create Meeting'}
      </button>
    </form>
  );
}

function HymnFields({
  prefix,
  label,
}: {
  prefix: string;
  label: string;
}) {
  const [number, setNumber] = useState('');
  const [title, setTitle] = useState('');

  return (
    <div className="space-y-3">
      <input
        type="hidden"
        name={prefix}
        value={JSON.stringify({
          number: number === '' ? '' : Number(number),
          title,
        })}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${prefix}-number`} className={labelClass}>
            {label} Number
          </label>
          <input
            id={`${prefix}-number`}
            type="number"
            min="1"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-title`} className={labelClass}>
            {label} Title
          </label>
          <input
            id={`${prefix}-title`}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
