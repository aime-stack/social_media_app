import { useEvents } from "@/hooks/useSocialData";

const Events = () => {
  const { events } = useEvents();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div>
            <p className="h3-bold">Events</p>
            <p className="text-light-4 text-sm">
              RSVP for live sessions, summits, and product launches.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {events.map((event) => (
              <li
                key={event.id}
                className="rounded-2xl border border-dark-4 bg-dark-2 p-5 flex flex-col gap-3 md:flex-row md:items-center"
              >
                <div className="w-full md:w-60">
                  <p className="text-light-3 text-sm uppercase tracking-wide">
                    {event.date}
                  </p>
                  <p className="body-bold text-light-1">{event.name}</p>
                </div>
                <div className="flex-1 text-light-3 text-sm">
                  <p>{event.description}</p>
                  <p className="mt-2 text-light-4">
                    {event.attendees} people attending • {event.location}
                  </p>
                </div>
                <button className="shad-button_primary px-5 py-2 rounded-xl">
                  RSVP
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Events;

