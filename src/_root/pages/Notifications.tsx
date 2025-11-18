import { useNotifications } from "@/hooks/useSocialData";

const Notifications = () => {
  const { notifications } = useNotifications();


  const typeStyles: Record<string, string> = {
    follow: "bg-blue-100 text-blue-700 border-blue-200",
    comment: "bg-green-100 text-green-700 border-green-200",
    mention: "bg-purple-100 text-purple-700 border-purple-200",
    system: "bg-orange-100 text-orange-700 border-orange-200",
  };

  return (
    <div className="flex flex-1 bg-pastel-light">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Notifications</h2>
              <p className="text-slate-600 text-sm">
                Stay up to date with follows, mentions, and system updates.
              </p>
            </div>
            <button className="text-primary-500 text-sm font-semibold hover:text-primary-600 transition-colors">
              Mark all as read
            </button>
          </div>

          <ul className="flex flex-col gap-4">
            {notifications.map((notif) => (
              <li
                key={notif.id}
                className="bg-white border border-slate-200/60 rounded-card-lg glass-shadow p-4 flex items-start gap-3 hover:shadow-md transition-all"
              >
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border ${
                    typeStyles[notif.type] || "bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {notif.type}
                </span>
                <div className="flex-1 flex flex-col">
                  <p className="small-semibold text-slate-900">{notif.title}</p>
                  <p className="text-slate-600 text-sm">{notif.description}</p>
                </div>
                <p className="tiny-medium text-slate-500 whitespace-nowrap">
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


