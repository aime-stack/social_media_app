import { Conversation } from "@/hooks/useMessages";

type ChatListProps = {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const ChatList = ({ conversations, selectedId, onSelect }: ChatListProps) => {
  if (!conversations.length) {
    return (
      <div className="flex-1 flex-center text-light-4 text-sm">
        No conversations yet. Start a new chat from profiles.
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {conversations.map((c) => {
        const isActive = c.id === selectedId;
        return (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onSelect(c.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-2xl border transition text-left ${
                isActive
                  ? "bg-primary-500/10 border-primary-500"
                  : "bg-dark-2 border-dark-4 hover:bg-dark-3"
              }`}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-dark-4 flex-center overflow-hidden">
                  {c.avatarUrl ? (
                    <img
                      src={c.avatarUrl}
                      alt={c.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="small-semibold text-light-2">
                      {c.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                {c.unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] text-white rounded-full px-1.5 py-0.5">
                    {c.unreadCount}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex-between gap-2">
                  <p className="small-semibold text-light-1 truncate">
                    {c.name}
                  </p>
                  <span className="tiny-medium text-light-4 whitespace-nowrap">
                    {c.lastTime}
                  </span>
                </div>
                <p className="tiny-medium text-light-4 truncate mt-0.5">
                  {c.lastMessage}
                </p>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default ChatList;


