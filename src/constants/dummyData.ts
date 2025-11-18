export const HOME_FEED_TABS = {
  discover: [
    {
      id: "discover-1",
      author: "Nadia Rivers",
      username: "nadia.designs",
      avatarUrl: "/assets/images/profile.png",
      time: "2h ago",
      text: "Creating bold color palettes for the SocialWave brand refresh. Which gradient should we ship?",
      imageUrl:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      location: "Lisbon, Portugal",
      tags: ["design", "socialwave"],
      likes: 210,
      comments: 34,
    },
    {
      id: "discover-2",
      author: "Product Team",
      username: "socialwave-team",
      avatarUrl: "/assets/icons/profile-placeholder.svg",
      time: "4h ago",
      text: "We just wrapped the onboarding revamp—expect smoother sign ups and better suggestions.",
      imageUrl: "",
      location: "Remote",
      tags: ["product", "launch"],
      likes: 142,
      comments: 18,
    },
  ],
  popular: [
    {
      id: "popular-1",
      author: "Arthur Dev",
      username: "arthur.builds",
      avatarUrl: "/assets/icons/profile-placeholder.svg",
      time: "1 day ago",
      text: "Prototype for the new Stories composer. Drag & drop video support coming soon.",
      imageUrl:
        "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80",
      location: "Berlin, Germany",
      tags: ["ui", "stories"],
      likes: 540,
      comments: 102,
    },
    {
      id: "popular-2",
      author: "Growth Crew",
      username: "growth.socialwave",
      avatarUrl: "/assets/icons/profile-placeholder.svg",
      time: "2 days ago",
      text: "A/B testing discover feed: carousels vs stacked cards. Early numbers favor carousels.",
      imageUrl: "",
      location: "New York",
      tags: ["growth", "experiments"],
      likes: 321,
      comments: 45,
    },
  ],
  recent: [
    {
      id: "recent-1",
      author: "Mia Chen",
      username: "miacodes",
      avatarUrl: "/assets/icons/profile-placeholder.svg",
      time: "Just now",
      text: "Happy launch week! SocialWave beta is rolling out to the first 500 creators.",
      imageUrl:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      location: "San Francisco, CA",
      tags: ["launch", "beta"],
      likes: 68,
      comments: 9,
    },
    {
      id: "recent-2",
      author: "Community Ops",
      username: "ops-team",
      avatarUrl: "/assets/icons/profile-placeholder.svg",
      time: "30m ago",
      text: "Moderation dashboard shipped. Expect faster response times for reports.",
      imageUrl: "",
      location: "Remote",
      tags: ["community", "moderation"],
      likes: 41,
      comments: 6,
    },
  ],
};

export const PROMOTED_POST = {
  id: "promo-1",
  author: "Obama",
  username: "Obama",
  avatarUrl: "/assets/images/profile.png",
  time: "5 days ago",
  text: "Obama added a photo",
  imageUrl:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
};

export const FRIEND_REQUESTS_DATA = [
  {
    id: "req-1",
    name: "Alexa Nolan",
    username: "alexan",
    mutualFriends: 12,
    note: "Works on the SocialWave video infra team.",
    avatarUrl: "/assets/icons/profile-placeholder.svg",
    sentAt: "2h ago",
  },
  {
    id: "req-2",
    name: "Jamal Idris",
    username: "jamalid",
    mutualFriends: 4,
    note: "Collaborated on SocialWave stories launch.",
    avatarUrl: "/assets/icons/profile-placeholder.svg",
    sentAt: "5h ago",
  },
  {
    id: "req-3",
    name: "Design Hub",
    username: "designhub",
    mutualFriends: 22,
    note: "A private group for motion designers.",
    avatarUrl: "/assets/icons/profile-placeholder.svg",
    sentAt: "1d ago",
  },
];

export const NOTIFICATIONS_DATA = [
  {
    id: "notif-1",
    title: "New follower",
    description: "Mia Chen started following you",
    time: "2m ago",
    type: "follow",
  },
  {
    id: "notif-2",
    title: "Comment",
    description: "Arthur replied to your promoted post",
    time: "45m ago",
    type: "comment",
  },
  {
    id: "notif-3",
    title: "Mention",
    description: "Growth Crew mentioned you in a post",
    time: "2h ago",
    type: "mention",
  },
  {
    id: "notif-4",
    title: "System",
    description: "Your upgrade to Pro will renew on Jan 21",
    time: "1d ago",
    type: "system",
  },
];

export const GROUPS_DATA = [
  {
    id: "group-1",
    name: "Creators Lab",
    description:
      "Daily prompts, critique sessions, and livestream experiments for creators.",
    members: 1420,
    isPrivate: false,
    coverUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "group-2",
    name: "SocialWave Founders",
    description:
      "Invite-only space for founders building on top of SocialWave APIs.",
    members: 118,
    isPrivate: true,
    coverUrl:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "group-3",
    name: "Motion Designers",
    description:
      "Show and tell for motion graphics, reels transitions, and editing tips.",
    members: 683,
    isPrivate: false,
    coverUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
  },
];

export const REELS_DATA = [
  {
    id: "reel-1",
    title: "24hr in Kigali",
    creator: "Mila Visuals",
    views: "18.2K",
    likes: 1240,
    coverUrl:
      "https://images.unsplash.com/photo-1500534314290-3a01764f6160?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-2",
    title: "Studio Build Log",
    creator: "Arthur Dev",
    views: "9.4K",
    likes: 820,
    coverUrl:
      "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "reel-3",
    title: "Storyboarding 101",
    creator: "Design Hub",
    views: "6.1K",
    likes: 540,
    coverUrl:
      "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&w=600&q=80",
  },
];

export const EVENTS_DATA = [
  {
    id: "event-1",
    name: "Creator Summit LIVE",
    date: "Jan 24 · 5:00 PM GMT",
    location: "Virtual Stage A",
    attendees: 420,
    description:
      "Keynote on SocialWave road map plus hands-on AMA with the product team.",
  },
  {
    id: "event-2",
    name: "Stories Masterclass",
    date: "Jan 28 · 9:00 AM PST",
    location: "Studio 3 · SF",
    attendees: 64,
    description:
      "Shoot, edit, and schedule high-retention stories with SocialWave templates.",
  },
];

export const VIDEO_CALLS_DATA = [
  {
    id: "call-1",
    name: "Design Reviews",
    time: "Today · 2:30 PM",
    participants: ["Mia", "Arthur", "Leo"],
    status: "scheduled",
  },
  {
    id: "call-2",
    name: "VIP Mentorship",
    time: "Fri · 10:00 AM",
    participants: ["Nadia", "Mentor Ada"],
    status: "scheduled",
  },
];

export const VIP_CHAT_CONTACTS = [
  {
    id: "vip-1",
    name: "Rihanna",
    lastMessage: "Share the updated deck before Monday.",
    avatarUrl: "/assets/icons/profile-placeholder.svg",
    members: 1,
    tier: "Platinum",
    status: "available",
  },
  {
    id: "vip-2",
    name: "Cristiano Ronaldo",
    lastMessage: "Focus on retention in your next sprint.",
    avatarUrl: "/assets/icons/profile-placeholder.svg",
    members: 1,
    tier: "Gold",
    status: "busy",
  },
  {
    id: "vip-3",
    name: "Tech Influencers Circle",
    lastMessage: "Let’s align on the SocialWave launch content.",
    avatarUrl: "/assets/icons/profile-placeholder.svg",
    members: 8,
    tier: "Diamond",
    status: "available",
  },
];

export const SAVED_CONTENT_DATA = [
  {
    id: "saved-1",
    title: "Product Announcement Template",
    preview:
      "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=800&q=80",
    author: "SocialWave Studio",
  },
  {
    id: "saved-2",
    title: "Story cover pack",
    preview:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    author: "Mila Visuals",
  },
];

export const LIKED_CONTENT_DATA = [
  {
    id: "liked-1",
    title: "Community spotlight reel",
    author: "Growth Crew",
    thumbnail:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "liked-2",
    title: "Editing workflow tips",
    author: "Arthur Dev",
    thumbnail:
      "https://images.unsplash.com/photo-1500534314290-3a01764f6160?auto=format&fit=crop&w=600&q=80",
  },
];

