import EventsCalendar from '@/components/events/EventsCalendar';
import { useEvents } from '@/hooks/useEvents';
import './EventsPage.css';

export default function EventsPage() {
  const { events, semester, generated, sample, live } = useEvents();
  const updated =
    generated &&
    new Date(generated).toLocaleString('en-US', {
      dateStyle: live ? undefined : 'long',
      timeStyle: live ? 'short' : undefined,
    });
  return (
    <main className="events-page">
      <h1 className="events-page__heading">Events Calendar</h1>
      <p className="events-page__intro">
        Kaleidoscope events and approved Khoury club events
        {semester ? ` for ${semester.name}` : ''}.
      </p>
      <EventsCalendar events={events} semester={semester} />
      <p className="events-page__meta">
        {live
          ? `Live from Notion, last checked ${updated}.`
          : sample
            ? 'Showing sample events until the Notion sync is set up.'
            : updated && `Last updated ${updated}.`}
      </p>
    </main>
  );
}
