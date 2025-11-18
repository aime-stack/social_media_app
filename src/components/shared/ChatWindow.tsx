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
    <div className="flex flex-col h-full bg-white border border-slate-200/60 rounded-card-lg glass-shadow">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-200 flex-center overflow-hidden">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="small-semibold text-slate-600">
              {name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <p className="small-semibold text-slate-900">{name}</p>
          <p className="tiny-medium text-slate-500">@{username}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-4 py-3 overflow-y-auto custom-scrollbar flex flex-col gap-2 bg-slate-50/50">
        {messages.length === 0 ? (
          <p className="text-slate-500 text-sm text-center mt-4">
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
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                  m.fromMe
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-br-sm"
                    : "bg-white border border-slate-200 text-slate-900 rounded-bl-sm"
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
        className="border-t border-slate-200 px-4 py-3 flex items-end gap-3 bg-white rounded-b-[40px]"
      >
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="min-h-[48px] max-h-28 bg-slate-50 border-slate-200 rounded-xl focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary-500/20"
        />
        <Button
          type="submit"
          className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white whitespace-nowrap h-10 px-5 hover:shadow-lg transition-all"
        >
          Send
        </Button>
      </form>
    </div>
  );
};

export default ChatWindow;


