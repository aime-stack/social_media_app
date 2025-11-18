import { FormEvent, useState } from "react";
import { Message } from "@/hooks/useMessages";
import { Button, Textarea } from "@/components/ui";

type ChatWindowProps = {
  name: string;
  username: string;
  avatarUrl?: string;
  messages: Message[];
  onSend: (text: string) => void;
};

const ChatWindow = ({
  name,
  username,
  avatarUrl,
  messages,
  onSend,
}: ChatWindowProps) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex flex-col h-full bg-dark-2 border border-dark-4 rounded-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-dark-4">
        <div className="w-9 h-9 rounded-full bg-dark-4 flex-center overflow-hidden">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="small-semibold text-light-2">
              {name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <p className="small-semibold text-light-1">{name}</p>
          <p className="tiny-medium text-light-4">@{username}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-4 py-3 overflow-y-auto custom-scrollbar flex flex-col gap-2">
        {messages.length === 0 ? (
          <p className="text-light-4 text-sm text-center mt-4">
            No messages yet. Say hi 👋
          </p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`flex w-full ${
                m.fromMe ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
                  m.fromMe
                    ? "bg-primary-500 text-white rounded-br-sm"
                    : "bg-dark-3 text-light-1 rounded-bl-sm"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">{m.text}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-dark-4 px-4 py-3 flex items-end gap-3"
      >
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="shad-textarea min-h-[48px] max-h-28 bg-dark-3"
        />
        <Button
          type="submit"
          className="shad-button_primary whitespace-nowrap h-10 px-4"
        >
          Send
        </Button>
      </form>
    </div>
  );
};

export default ChatWindow;


