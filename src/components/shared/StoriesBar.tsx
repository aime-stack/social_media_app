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
    ],
    [user?.imageUrl]
  );

  return (
    <div className="w-full overflow-x-auto custom-scrollbar pb-2">
      <ul className="flex items-stretch gap-3 min-w-max">
        {stories.map((story) => (
          <li
            key={story.id}
            className="flex flex-col items-center gap-2 bg-dark-2 border border-dark-4 rounded-2xl px-3 py-3 min-w-[88px]"
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-500 to-orange-500 p-[2px]">
                <div className="w-full h-full rounded-full bg-dark-1 flex-center overflow-hidden">
                  {story.avatarUrl ? (
                    <img
                      src={story.avatarUrl}
                      alt={story.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="small-semibold text-light-2">
                      {story.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
              {story.isMe && (
                <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-primary-500 flex-center border-2 border-dark-2">
                  <span className="text-xs font-bold leading-none">+</span>
                </div>
              )}
            </div>
            <p className="tiny-medium text-light-2 max-w-[72px] text-center truncate">
              {story.isMe && user?.name ? "Your Story" : story.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StoriesBar;


