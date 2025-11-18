import { useGroups } from "@/hooks/useSocialData";

const Groups = () => {
  const { groups } = useGroups();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-5xl w-full flex flex-col gap-6">
          <div>
            <p className="h3-bold">Groups</p>
            <p className="text-light-4 text-sm">
              Join niche communities to collaborate on drops and events.
            </p>
          </div>

          <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
            {groups.map((group) => (
              <article
                key={group.id}
                className="rounded-3xl border border-dark-4 bg-dark-2 overflow-hidden flex flex-col"
              >
                <img
                  src={group.coverUrl}
                  alt={group.name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="body-bold text-light-1">{group.name}</p>
                    {group.isPrivate && (
                      <span className="text-xs text-orange-300 bg-orange-400/10 px-2 py-0.5 rounded-full">
                        Private
                      </span>
                    )}
                  </div>
                  <p className="text-light-3 text-sm flex-1">
                    {group.description}
                  </p>
                  <div className="flex items-center justify-between text-light-4 text-sm">
                    <span>{group.members.toLocaleString()} members</span>
                    <button className="text-primary-400 font-semibold text-sm">
                      {group.isPrivate ? "Request access" : "Join group"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Groups;

