import { useVideoCalls } from "@/hooks/useSocialData";

const VideoCall = () => {
  const { calls } = useVideoCalls();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div>
            <p className="h3-bold">Video Calls</p>
            <p className="text-light-4 text-sm">
              Manage scheduled calls and jump into rooms with one click.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {calls.map((call) => (
              <li
                key={call.id}
                className="bg-dark-2 border border-dark-4 rounded-2xl p-4 flex flex-wrap gap-3 md:items-center"
              >
                <div className="flex-1 min-w-[220px]">
                  <p className="body-bold text-light-1">{call.name}</p>
                  <p className="tiny-medium text-light-4">{call.time}</p>
                </div>
                <div className="text-light-3 text-sm flex-1 min-w-[200px]">
                  Participants: {call.participants.join(", ")}
                </div>
                <button className="shad-button_primary px-5 py-2 rounded-xl">
                  Join room
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;

