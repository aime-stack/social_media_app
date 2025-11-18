import { useMemo, useState } from "react";
import {
  HOME_FEED_TABS,
  PROMOTED_POST,
  FRIEND_REQUESTS_DATA,
  NOTIFICATIONS_DATA,
  GROUPS_DATA,
  REELS_DATA,
  EVENTS_DATA,
  VIDEO_CALLS_DATA,
  VIP_CHAT_CONTACTS,
} from "@/constants/dummyData";

export type HomeFeedPost = (typeof HOME_FEED_TABS)["discover"][number];

export const useHomeFeed = () => {
  const tabs = useMemo(
    () => [
      { id: "discover", label: "Discover Posts", posts: HOME_FEED_TABS.discover },
      { id: "popular", label: "Popular Posts", posts: HOME_FEED_TABS.popular },
      { id: "recent", label: "Recent Updates", posts: HOME_FEED_TABS.recent },
    ],
    []
  );

  return {
    tabs,
    promotedPost: PROMOTED_POST,
    isLoading: false,
    isError: false,
  };
};

export const useFriendRequests = () => {
  const [requests, setRequests] = useState(FRIEND_REQUESTS_DATA);

  const respond = (id: string, action: "accept" | "ignore") => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
    return { id, action };
  };

  return {
    requests,
    respond,
    isLoading: false,
  };
};

export const useNotifications = () => {
  return {
    notifications: NOTIFICATIONS_DATA,
    unreadCount: NOTIFICATIONS_DATA.length,
    isLoading: false,
  };
};

export const useGroups = () => ({
  groups: GROUPS_DATA,
  isLoading: false,
});

export const useReelsFeed = () => ({
  reels: REELS_DATA,
  isLoading: false,
});

export const useEvents = () => ({
  events: EVENTS_DATA,
  isLoading: false,
});

export const useVideoCalls = () => ({
  calls: VIDEO_CALLS_DATA,
  isLoading: false,
});

export const useVipContacts = () => ({
  contacts: VIP_CHAT_CONTACTS,
  isLoading: false,
});

