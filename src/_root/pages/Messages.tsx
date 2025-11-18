import { ChatList, ChatWindow } from "@/components/shared";
import { useMessages } from "@/hooks/useMessages";

const Messages = () => {
  const {
    conversations,
    selectedConversation,
    selectedId,
    selectConversation,
    sendMessage,
  } = useMessages();

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="w-full max-w-5xl flex flex-col gap-6 md:gap-8">
          <div className="flex-between gap-3">
            <div>
              <h2 className="h3-bold md:h2-bold text-left w-full">Messages</h2>
              <p className="text-light-4 text-sm md:text-base mt-1">
                Chat with people you follow and keep your conversations in one
                place.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:gap-6 h-[520px] md:h-[640px]">
            {/* Chat list */}
            <aside className="w-full md:w-80 lg:w-96 bg-dark-2 border border-dark-4 rounded-2xl p-3 flex flex-col">
              <div className="flex-between mb-3">
                <p className="small-semibold text-light-2">Chats</p>
                <span className="tiny-medium text-light-4">
                  {conversations.length} active
                </span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                <ChatList
                  conversations={conversations}
                  selectedId={selectedId}
                  onSelect={selectConversation}
                />
              </div>
            </aside>

            {/* Chat window */}
            <section className="flex-1 min-h-[260px]">
              {selectedConversation ? (
                <ChatWindow
                  name={selectedConversation.name}
                  username={selectedConversation.username}
                  avatarUrl={selectedConversation.avatarUrl}
                  messages={selectedConversation.messages}
                  onSend={sendMessage}
                />
              ) : (
                <div className="flex-center h-full bg-dark-2 border border-dark-4 rounded-2xl">
                  <p className="text-light-4 text-sm md:text-base px-6 text-center">
                    Select a conversation on the left to start messaging.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;

