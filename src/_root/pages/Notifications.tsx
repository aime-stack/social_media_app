import { useNotifications } from "@/hooks/useSocialData";

const Notifications = () => {
  const { notifications } = useNotifications();

  const typeStyles: Record<string, string> = {
    follow: "bg-blue-500/20 text-blue-200",
    comment: "bg-green-500/20 text-green-200",
    mention: "bg-purple-500/20 text-purple-200",
    system: "bg-orange-500/20 text-orange-200",
  };

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="h3-bold">Notifications</p>
              <p className="text-light-4 text-sm mt-1">
                Stay up to date with follows, mentions, and system updates.
              </p>
            </div>
            <button className="text-primary-400 text-sm font-semibold">
              Mark all as read
            </button>
          </div>

          <ul className="flex flex-col gap-4">
            {notifications.map((notif) => (
              <li
                key={notif.id}
                className="bg-dark-2 border border-dark-4 rounded-2xl p-4 flex items-start gap-3"
              >
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                    typeStyles[notif.type] || "bg-dark-4 text-light-2"
                  }`}
                >
                  {notif.type}
                </span>
                <div className="flex-1 flex flex-col">
                  <p className="small-semibold text-light-1">{notif.title}</p>
                  <p className="text-light-3 text-sm">{notif.description}</p>
                </div>
                <p className="tiny-medium text-light-4 whitespace-nowrap">
                  {notif.time}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Notifications;


