import { useMemo, useState } from "react";

type Message = {
  id: string;
  fromMe: boolean;
  text: string;
  createdAt: string;
};

type Conversation = {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
  lastMessage: string;
  lastTime: string;
  unreadCount: number;
  messages: Message[];
};

// Temporary dummy data until real backend is wired
const DUMMY_CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    name: "Alex Johnson",
    username: "alexj",
    avatarUrl: "/assets/images/profile.png",
    lastMessage: "Let’s finalize the designs tomorrow.",
    lastTime: "2m ago",
    unreadCount: 2,
    messages: [
      {
        id: "m1",
        fromMe: false,
        text: "Hey, how’s SocialWave going?",
        createdAt: new Date().toISOString(),
      },
      {
        id: "m2",
        fromMe: true,
        text: "Pretty good! I’m polishing the feed UI now.",
        createdAt: new Date().toISOString(),
      },
      {
        id: "m3",
        fromMe: false,
        text: "Let’s finalize the designs tomorrow.",
        createdAt: new Date().toISOString(),
      },
    ],
  },
  {
    id: "2",
    name: "Design Squad",
    username: "group-design",
    avatarUrl: "",
    lastMessage: "New branding concepts in the folder.",
    lastTime: "1h ago",
    unreadCount: 0,
    messages: [
      {
        id: "m4",
        fromMe: false,
        text: "New branding concepts in the folder.",
        createdAt: new Date().toISOString(),
      },
    ],
  },
  {
    id: "3",
    name: "Mia Chen",
    username: "miac",
    avatarUrl: "",
    lastMessage: "I love the new comments UX!",
    lastTime: "Yesterday",
    unreadCount: 0,
    messages: [
      {
        id: "m5",
        fromMe: false,
        text: "I love the new comments UX!",
        createdAt: new Date().toISOString(),
      },
    ],
  },
];

export const useMessages = () => {
  const [selectedId, setSelectedId] = useState<string | null>(DUMMY_CONVERSATIONS[0]?.id ?? null);
  const [conversations, setConversations] = useState<Conversation[]>(DUMMY_CONVERSATIONS);

  const selectConversation = (id: string) => {
    setSelectedId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  };

  const selectedConversation = useMemo(
    () => conversations.find((c) => c.id === selectedId) ?? null,
    [conversations, selectedId]
  );

  const sendMessage = (text: string) => {
    if (!selectedConversation || !text.trim()) return;

    const newMessage: Message = {
      id: `local-${Date.now()}`,
      fromMe: true,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === selectedConversation.id
          ? {
              ...c,
              lastMessage: newMessage.text,
              lastTime: "Just now",
              messages: [...c.messages, newMessage],
            }
          : c
      )
    );
  };

  // Placeholder for future API integration
  const isLoading = false;
  const isError = false;

  return {
    conversations,
    selectedConversation,
    selectedId,
    selectConversation,
    sendMessage,
    isLoading,
    isError,
  };
};

export type { Conversation, Message };


