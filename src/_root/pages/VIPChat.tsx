import { useVipContacts } from "@/hooks/useSocialData";

const VIPChat = () => {
  const { contacts } = useVipContacts();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-4xl w-full flex flex-col gap-6">
          <div>
            <p className="h3-bold">VIP Chat</p>
            <p className="text-light-4 text-sm">
              Concise space for investors, mentors, and high-touch partners.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {contacts.map((contact) => (
              <li
                key={contact.id}
                className="bg-dark-2 border border-dark-4 rounded-2xl p-4 flex items-center gap-4"
              >
                <img
                  src={
                    contact.avatarUrl || "/assets/icons/profile-placeholder.svg"
                  }
                  alt={contact.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="body-bold text-light-1">{contact.name}</p>
                  <p className="tiny-medium text-light-4">
                    {contact.members} members • {contact.tier} tier
                  </p>
                  <p className="text-light-3 text-sm">
                    {contact.lastMessage}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {contact.status && (
                    <span
                      className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                        contact.status === "available"
                          ? "bg-green-500/20 text-green-200"
                          : "bg-orange-500/20 text-orange-200"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          contact.status === "available"
                            ? "bg-green-400"
                            : "bg-orange-400"
                        }`}
                      ></span>
                      {contact.status === "available" ? "Available" : "Busy"}
                    </span>
                  )}
                  <button className="text-primary-400 text-sm font-semibold">
                    Open chat
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VIPChat;

