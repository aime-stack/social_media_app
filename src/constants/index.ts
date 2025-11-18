// Main Navigation Links (always visible)
export const mainNavigationLinks = [
  {
    imgURL: "/assets/icons/home.svg",
    route: "/",
    label: "Home",
    badge: null,
  },
  {
    imgURL: "/assets/icons/posts.svg",
    route: "/boosted",
    label: "Boosted",
    badge: null,
  },
  {
    imgURL: "/assets/icons/people.svg",
    route: "/all-users",
    label: "People",
    badge: null,
  },
];

// Content & Discovery Links
export const contentLinks = [
  {
    imgURL: "/assets/icons/posts.svg",
    route: "/events",
    label: "Events",
    badge: null,
  },
  {
    imgURL: "/assets/icons/posts.svg",
    route: "/reels",
    label: "Watch",
    badge: null,
  },
];

// Social & Communication Links
export const socialLinks = [
  {
    imgURL: "/assets/icons/chat.svg",
    route: "/messages",
    label: "Messages",
    badge: null,
  },
  {
    imgURL: "/assets/icons/posts.svg",
    route: "/notifications",
    label: "Notifications",
    badge: 9,
  },
  {
    imgURL: "/assets/icons/chat.svg",
    route: "/vip-chat",
    label: "VIP Chat",
    badge: null,
  },
  {
    imgURL: "/assets/icons/follow.svg",
    route: "/friend-requests",
    label: "Friend Requests",
    badge: 4, // Will be dynamic in the future
  },
  {
    imgURL: "/assets/icons/people.svg",
    route: "/groups",
    label: "Groups",
    badge: null,
  },
  {
    imgURL: "/assets/icons/posts.svg",
    route: "/video-call",
    label: "Video Call",
    badge: null,
  },
];

// Personal & Account Links
export const personalLinks = [
  {
    imgURL: "/assets/icons/bookmark.svg",
    route: "/saved",
    label: "Saved",
    badge: null,
  },
  {
    imgURL: "/assets/icons/bookmark.svg",
    route: "/upgrade",
    label: "Upgrade to Pro",
    badge: null,
  },
];

// Keep sidebarLinks for backward compatibility
export const sidebarLinks = [
  ...mainNavigationLinks,
  ...contentLinks,
  ...socialLinks,
  ...personalLinks,
];

// Removed seeMoreLinks - no longer needed

export const mainSidebarLinks = [
  {
    imgURL: "/assets/icons/home.svg",
    route: "/",
    label: "Home",
  },
  {
    imgURL: "/assets/icons/wallpaper.svg",
    route: "/explore",
    label: "Explore",
  },
  {
    imgURL: "/assets/icons/people.svg",
    route: "/all-users",
    label: "People",
  },
  {
    imgURL: "/assets/icons/bookmark.svg",
    route: "/saved",
    label: "Saved",
  },
  {
    imgURL: "/assets/icons/gallery-add.svg",
    route: "/create-post",
    label: "Create Post",
  },
];

export const bottombarLinks = [
  {
    imgURL: "/assets/icons/home.svg",
    route: "/",
    label: "Home",
  },
  {
    imgURL: "/assets/icons/wallpaper.svg",
    route: "/explore",
    label: "Explore",
  },
  {
    imgURL: "/assets/icons/bookmark.svg",
    route: "/saved",
    label: "Saved",
  },
  {
    imgURL: "/assets/icons/gallery-add.svg",
    route: "/create-post",
    label: "Create",
  },
];
