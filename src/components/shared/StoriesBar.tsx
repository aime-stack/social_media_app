import { useMemo } from "react";
import { useUserContext } from "@/context/AuthContext";

type Story = {
  id: string;
  name: string;
  avatarUrl?: string;
  isMe?: boolean;
};

const StoriesBar = () => {
  const { user } = useUserContext();

  const stories: Story[] = useMemo(
    () => [
      {
        id: "me",
        name: "Your Story",
        avatarUrl: user?.imageUrl,
        isMe: true,
      },
      {
        id: "1",
        name: "Obama",
        avatarUrl: "/assets/images/profile.png",
      },
      {
        id: "2",
        name: "Jasmine",
        avatarUrl: "/assets/icons/profile-placeholder.svg",
      },
      {
        id: "3",
        name: "Michael",
        avatarUrl: "/assets/icons/profile-placeholder.svg",
      },
      {
        id: "4",
        name: "Design Squad",
        avatarUrl: "/assets/icons/profile-placeholder.svg",
      },
      {
        id: "5",
        name: "Wellness",
        avatarUrl: "/assets/icons/profile-placeholder.svg",
      },
    ],
    [user?.imageUrl]
  );

  return (
    <div className="stories-row custom-scrollbar overflow-x-auto pb-3 px-2 sm:px-4 -mx-2 sm:-mx-4 w-full">
      <ul className="flex min-w-max gap-2 sm:gap-3 pr-4 w-full">
        {stories.map((story) => (
          <li key={story.id} className="flex flex-col items-center gap-2.5 flex-shrink-0">
            <button
              type="button"
              className="relative rounded-full story-gradient-halo p-[2.5px] transition-all hover:scale-105 active:scale-95 focus-soft"
              aria-label={story.isMe ? "Add to your story" : `View ${story.name}'s story`}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white overflow-hidden border-2 border-white">
                {story.avatarUrl ? (
                  <img
                    src={story.avatarUrl}
                    alt={story.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-lg font-semibold text-slate-600 bg-slate-100 w-full h-full flex items-center justify-center">
                    {story.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </span>
              {story.isMe && (
                <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-blue-500 text-base leading-none text-white font-bold shadow-sm">
                  +
                </span>
              )}
            </button>
            <p className="max-w-[70px] text-center text-xs font-medium text-slate-700 truncate w-full px-1">
              {story.isMe && user?.name ? "Your Story" : story.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StoriesBar;


